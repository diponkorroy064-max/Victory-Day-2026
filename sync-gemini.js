#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const { GoogleGenAI } = require("@google/genai");

const AUDIO_PATH = path.join(__dirname, "audio", "national-anthem.mp3");
const DATA_PATH = path.join(__dirname, "anthem-data.js");
const ENV_PATH = path.join(__dirname, ".env");

function resolveApiKey() {
  const cliKey = process.argv.slice(2).find((arg) => !arg.startsWith("--"));
  if (cliKey) return cliKey.trim();

  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY.trim();
  if (process.env.GOOGLE_API_KEY) return process.env.GOOGLE_API_KEY.trim();

  if (fs.existsSync(ENV_PATH)) {
    const raw = fs.readFileSync(ENV_PATH, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const match = line.match(
        /^\s*(?:GEMINI_API_KEY|GOOGLE_API_KEY)\s*=\s*["']?([^"'\r\n]+)["']?\s*$/
      );
      if (match) return match[1].trim();
    }
  }
  return "";
}

function parseOffsetSeconds(offsetStr) {
  if (typeof offsetStr === "number") return offsetStr;
  if (typeof offsetStr !== "string") return 0;
  return parseFloat(offsetStr.replace(/s$/i, "")) || 0;
}

/**
 * Fix known acoustic homophones from verbatim ASR on Amar Shonar Bangla
 * while preserving the exact millisecond timestamps returned by Gemini.
 */
function normalizeAnthemWord(text, prevText) {
  if (text === "ঘ্রাণে" && prevText === "মা") return "অঘ্রাণে";
  if (text === "খেতে" && prevText === "ভরা") return "ক্ষেতে";
  if (text === "কি") return "কী";
  return text;
}

function buildTimedWords(rawAnnotations) {
  const words = [];

  for (let i = 0; i < rawAnnotations.length; i++) {
    const curr = rawAnnotations[i];
    const prevText = i > 0 ? rawAnnotations[i - 1].text : "";
    const text = normalizeAnthemWord((curr.text || "").trim(), prevText);
    if (!text) continue;

    const start = Number(parseOffsetSeconds(curr.start_offset).toFixed(3));
    const rawEnd = Number(parseOffsetSeconds(curr.end_offset).toFixed(3));
    // Cap reveal duration so long post-phrase instrumental pauses wait smoothly between lines
    const end = Number(Math.min(start + 1.8, Math.max(start + 0.22, rawEnd)).toFixed(3));

    const nextStart =
      i + 1 < rawAnnotations.length
        ? parseOffsetSeconds(rawAnnotations[i + 1].start_offset)
        : rawEnd;
    const pauseAfter = nextStart - rawEnd;

    const endsSentence = /[।॥]$/.test(text);
    const endsPhraseBreak =
      /[—]$/.test(text) ||
      text === "রে" ||
      (/(?:করে,|গো,|মতো,)$/.test(text) && pauseAfter >= 0.35);

    words.push({
      text,
      start,
      end,
      breakAfter: endsSentence || endsPhraseBreak || pauseAfter >= 1.5,
    });
  }

  return words;
}

function updateAnthemDataFile(words) {
  const source = fs.readFileSync(DATA_PATH, "utf8");
  const formatted = JSON.stringify(words, null, 2)
    .split("\n")
    .map((line, i) => (i === 0 ? line : `  ${line}`))
    .join("\n");

  const updated = source.replace(
    /const GEMINI_WORDS = (?:null|\[[\s\S]*?\]);/,
    `const GEMINI_WORDS = ${formatted};`
  );

  if (updated === source) {
    throw new Error("Could not find GEMINI_WORDS placeholder in anthem-data.js.");
  }
  fs.writeFileSync(DATA_PATH, updated, "utf8");
}

async function createWithRetry(ai, params, maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await ai.interactions.create(params);
    } catch (err) {
      const status = err && (err.status || err.statusCode);
      const transient =
        status === 503 || status === 429 || /503|429|high demand/i.test(err.message || "");
      if (!transient || attempt === maxAttempts) throw err;
      const waitMs = attempt * 3000;
      console.warn(`gemini-transcribe-1 busy (attempt ${attempt}/${maxAttempts}), retrying in ${waitMs / 1000}s...`);
      await new Promise((r) => setTimeout(r, waitMs));
    }
  }
}

async function main() {
  const apiKey = resolveApiKey();
  if (!apiKey) {
    console.error("GEMINI_API_KEY missing.");
    console.error('PowerShell: $env:GEMINI_API_KEY="YOUR_KEY"; npm run sync');
    console.error("Or run: node sync-gemini.js YOUR_KEY");
    process.exit(1);
  }

  if (!fs.existsSync(AUDIO_PATH)) {
    throw new Error(`Audio file not found: ${AUDIO_PATH}`);
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { apiVersion: "v1beta" },
  });

  console.log("Uploading audio/national-anthem.mp3 to Gemini API...");
  const uploaded = await ai.files.upload({
    file: AUDIO_PATH,
    config: { mimeType: "audio/mp3" },
  });

  try {
    console.log("Transcribing word-by-word timestamps with gemini-transcribe-1...");
    const response = await createWithRetry(ai, {
      model: "gemini-transcribe-1",
      input: [
        {
          type: "audio",
          uri: uploaded.uri,
          mime_type: uploaded.mimeType || "audio/mp3",
        },
      ],
      generation_config: {
        transcription_config: {
          language_codes: ["bn"],
          mode: {
            type: "verbatim",
            timestamp_granularities: ["word"],
          },
        },
      },
      store: false,
    });

    const rawWords = [];
    for (const step of response.steps || []) {
      for (const content of step.content || []) {
        for (const annotation of content.annotations || []) {
          if (annotation.type === "word_info") {
            rawWords.push(annotation);
          }
        }
      }
    }

    if (rawWords.length === 0) {
      throw new Error("Gemini returned 0 word timestamps.");
    }

    const timedWords = buildTimedWords(rawWords);
    updateAnthemDataFile(timedWords);
    console.log(`Synced ${timedWords.length} words into anthem-data.js!`);
    console.log(`Range: ${timedWords[0].start}s -> ${timedWords[timedWords.length - 1].end}s`);
  } finally {
    if (uploaded && uploaded.name) {
      await ai.files.delete({ name: uploaded.name }).catch(() => {});
    }
  }
}

if (require.main === module) {
  main().catch((err) => {
    console.error("Gemini sync failed:", err.message);
    process.exit(1);
  });
}

module.exports = { buildTimedWords, updateAnthemDataFile };
