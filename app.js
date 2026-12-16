(function () {
  "use strict";

  const data = window.ANTHEM_DATA;
  const playBtn = document.getElementById("play-btn");
  const stopBtn = document.getElementById("stop-btn");
  const consoleOutput = document.getElementById("console-output");

  let audioCtx = null;
  let customAudio = null;
  let rafId = null;
  let isPlaying = false;
  let startPerfTime = 0;
  let activeNodes = [];

  let timedWords = [];
  let wordIndex = 0;
  let charIndex = 0;
  let currentLineEl = null;
  let currentLineText = "";

  const graphemeSegmenter =
    typeof Intl !== "undefined" && Intl.Segmenter
      ? new Intl.Segmenter("bn", { granularity: "grapheme" })
      : null;

  function splitGraphemes(text) {
    if (!graphemeSegmenter) return Array.from(text);
    return Array.from(graphemeSegmenter.segment(text), (item) => item.segment);
  }

  function clearConsoleMirror() {
    consoleOutput.innerHTML = "";
  }

  function appendStatusLine(message) {
    console.log(message);
    const row = document.createElement("div");
    row.className = "console-line muted";
    row.textContent = message;
    consoleOutput.appendChild(row);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
  }

  function ensureActiveLineElement() {
    if (currentLineEl) return currentLineEl;
    const row = document.createElement("div");
    row.className = "console-line";
    const bnEl = document.createElement("span");
    bnEl.className = "bn";
    row.append(bnEl);
    consoleOutput.appendChild(row);
    currentLineEl = bnEl;
    currentLineText = "";
    return currentLineEl;
  }

  /**
   * so each character stays locked to the exact sung word boundaries.
   */
  function syncCharactersToTime(elapsed) {
    let appendedAny = false;

    while (wordIndex < timedWords.length) {
      const w = timedWords[wordIndex];
      if (elapsed < w.start) break;

      const lineEl = ensureActiveLineElement();
      if (charIndex === 0 && lineEl.textContent.length > 0) {
        lineEl.textContent += " ";
        currentLineText += " ";
      }

      const span = Math.max(0.15, w.end - w.start);
      const progress = Math.min(1, Math.max(0.01, (elapsed - w.start) / span));
      const targetChars =
        elapsed >= w.end
          ? w.chars.length
          : Math.max(1, Math.ceil(progress * w.chars.length));

      if (targetChars > charIndex) {
        const chunk = w.chars.slice(charIndex, targetChars).join("");
        lineEl.textContent += chunk;
        currentLineText += chunk;
        charIndex = targetChars;
        appendedAny = true;
      }

      if (charIndex >= w.chars.length) {
        wordIndex++;
        charIndex = 0;
        if (w.breakAfter) {
          console.log(
            `%c${currentLineText}`,
            "color: #ffffff; font-size: 14px; font-weight: bold;"
          );
          currentLineEl = null;
          currentLineText = "";
        }
      } else {
        break;
      }
    }

    if (appendedAny) {
      consoleOutput.scrollTop = consoleOutput.scrollHeight;
    }
  }

  function bindAudioElement(audio) {
    audio.volume = 1.0;
    customAudio = audio;
    audio.addEventListener("ended", () => {
      if (isPlaying) stopPlayback(true);
    });
  }

  /**
  * Apply safe gain boost + limiter over HTTP(S).
   */
  function attachWebAudioBoost(audio) {
    if (window.location.protocol === "file:" || audio._boostAttached) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      const source = audioCtx.createMediaElementSource(audio);
      const gainNode = audioCtx.createGain();
      gainNode.gain.value = 1.8;

      const limiter = audioCtx.createDynamicsCompressor();
      limiter.threshold.value = -2;
      limiter.ratio.value = 12;

      source.connect(gainNode);
      gainNode.connect(limiter);
      limiter.connect(audioCtx.destination);
      audio._boostAttached = true;
    } catch {
      // Fallback to native HTMLAudioElement volume = 1.0
    }
  }

  function initDefaultAudio() {
    if (!data.defaultBrowserAudio) return;
    const probe = new Audio(data.defaultBrowserAudio);
    probe.preload = "metadata";
    probe.addEventListener("loadedmetadata", () => {
      bindAudioElement(probe);
    });
    probe.addEventListener("error", () => {
      // Keep built-in Web Audio instrumental fallback if default file is missing
    });
  }

  function startSynthMelody() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.7;
    masterGain.connect(audioCtx.destination);
    activeNodes.push(masterGain);

    let noteTime = audioCtx.currentTime + 0.25;
    for (const line of data.lines) {
      for (const [freq, beats] of line.notes) {
        const dur = beats * data.beatSeconds;
        if (freq > 0) {
          scheduleTone(audioCtx, masterGain, freq, noteTime, dur);
        }
        noteTime += dur;
      }
    }
  }

  function scheduleTone(ctx, destination, freq, startTime, duration) {
    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    harm.type = "triangle";
    harm.frequency.setValueAtTime(freq * 2, startTime);

    const harmGain = ctx.createGain();
    harmGain.gain.value = 0.18;

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(1.0, startTime + 0.03);
    env.gain.exponentialRampToValueAtTime(0.001, startTime + Math.max(0.06, duration - 0.02));

    osc.connect(env);
    harm.connect(harmGain);
    harmGain.connect(env);
    env.connect(destination);

    osc.start(startTime);
    harm.start(startTime);
    osc.stop(startTime + duration);
    harm.stop(startTime + duration);

    activeNodes.push(osc, harm, env, harmGain);
  }

  function stopPlayback(finishedNaturally) {
    if (finishedNaturally) {
      syncCharactersToTime(Infinity);
    }

    isPlaying = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    for (const node of activeNodes) {
      try {
        if (typeof node.stop === "function") node.stop();
        node.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    }
    activeNodes = [];

    if (customAudio) {
      customAudio.pause();
      customAudio.currentTime = 0;
    }

    playBtn.disabled = false;
    stopBtn.disabled = true;

    if (finishedNaturally) {
      appendStatusLine("জাতীয় সংগীত পরিবেশন সম্পন্ন হয়েছে।");
    } else {
      appendStatusLine("প্লেব্যাক বন্ধ করা হয়েছে।");
    }
  }

  function tick() {
    if (!isPlaying) return;

    const usingCustom = Boolean(customAudio);
    const elapsed = usingCustom
      ? customAudio.currentTime
      : (performance.now() - startPerfTime) / 1000;

    const totalDuration =
      usingCustom && Number.isFinite(customAudio.duration)
        ? customAudio.duration
        : data.totalSynthDuration;

    if (timedWords.length === 0) {
      timedWords = data.getWordTimings(totalDuration, !usingCustom).map((w) => ({
        ...w,
        chars: splitGraphemes(w.text),
      }));
    }

    syncCharactersToTime(elapsed);

    const synthDone = !usingCustom && elapsed >= data.totalSynthDuration + 0.5;
    if (synthDone) {
      stopPlayback(true);
      return;
    }

    rafId = requestAnimationFrame(tick);
  }

  function startPlayback() {
    if (isPlaying) return;

    isPlaying = true;
    timedWords = [];
    wordIndex = 0;
    charIndex = 0;
    currentLineEl = null;
    currentLineText = "";

    playBtn.disabled = true;
    stopBtn.disabled = false;

    clearConsoleMirror();
    console.clear();
    appendStatusLine(data.titleBn);

    if (customAudio) {
      customAudio.volume = 1.0;
      attachWebAudioBoost(customAudio);
      customAudio.currentTime = 0;
      customAudio.play().catch((err) => {
        appendStatusLine(`Audio error: ${err.message}`);
        stopPlayback(false);
      });
    } else {
      startSynthMelody();
    }

    startPerfTime = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  playBtn.addEventListener("click", startPlayback);
  stopBtn.addEventListener("click", () => stopPlayback(false));

  initDefaultAudio();
})();
