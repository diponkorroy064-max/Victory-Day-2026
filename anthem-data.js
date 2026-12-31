/**
 * Shared National Anthem data (Amar Shonar Bangla - Bangladesh).
 * Works in both Node.js (CommonJS) and Browser (<script> globalThis.ANTHEM_DATA).
 */
(function (root) {
  const BEAT_SECONDS = 0.36;

  // C Major / Bilawal note frequencies (Hz) for built-in instrumental fallback
  const N = {
    REST: 0,
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    F4: 349.23,
    G4: 392.0,
    A4: 440.0,
    B4: 493.88,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
  };

  const lines = [
    {
      id: 1,
      ratio: 0.03,
      bn: "আমার সোনার বাংলা, আমি তোমায় ভালোবাসি।",
      en: "Amar shonar Bangla, ami tomay bhalobashi.",
      notes: [
        [N.G4, 1], [N.E4, 1], [N.G4, 1], [N.A4, 1.5], [N.G4, 0.5], [N.E4, 1], [N.D4, 1], [N.C4, 1.5],
        [N.D4, 0.5], [N.E4, 1], [N.G4, 1], [N.A4, 1], [N.G4, 1], [N.E4, 1], [N.D4, 1], [N.C4, 2],
      ],
    },
    {
      id: 2,
      ratio: 0.18,
      bn: "চিরদিন তোমার আকাশ, তোমার বাতাস, আমার প্রাণে বাজায় বাঁশি॥",
      en: "Chirodin tomar akash, tomar batash, amar prane bajay bashi.",
      notes: [
        [N.C5, 1], [N.B4, 1], [N.A4, 1], [N.G4, 1], [N.A4, 1], [N.G4, 1.5],
        [N.E4, 0.5], [N.G4, 1], [N.A4, 1], [N.G4, 1], [N.E4, 1], [N.D4, 1.5],
        [N.D4, 0.5], [N.E4, 1], [N.G4, 1], [N.E4, 1], [N.D4, 1], [N.C4, 2],
      ],
    },
    {
      id: 3,
      ratio: 0.29,
      bn: "ও মা, ফাগুনে তোর আমের বনে ঘ্রাণে পাগল করে,",
      en: "O ma, phagune tor amer bone ghrane pagol kore,",
      notes: [
        [N.G4, 1], [N.A4, 1], [N.C5, 1.5], [N.C5, 0.5], [N.B4, 1], [N.A4, 1],
        [N.G4, 1], [N.A4, 1], [N.G4, 1], [N.E4, 1], [N.D4, 1], [N.C4, 1.5],
      ],
    },
    {
      id: 4,
      ratio: 0.38,
      bn: "মরি হায়, হায় রে—",
      en: "Mori hay, hay re—",
      notes: [
        [N.E4, 1], [N.G4, 1], [N.A4, 1.5], [N.G4, 0.5], [N.E4, 1], [N.D4, 2],
      ],
    },
    {
      id: 5,
      ratio: 0.44,
      bn: "ও মা, অঘ্রাণে তোর ভরা ক্ষেতে আমি কী দেখেছি মধুর হাসি॥",
      en: "O ma, oghrane tor bhora khete ami ki dekhechi modhur hashi.",
      notes: [
        [N.G4, 1], [N.A4, 1], [N.C5, 1.5], [N.B4, 0.5], [N.A4, 1], [N.G4, 1],
        [N.A4, 1], [N.G4, 1], [N.E4, 1], [N.D4, 1], [N.E4, 1], [N.G4, 1],
        [N.E4, 1], [N.D4, 1], [N.C4, 2],
      ],
    },
    {
      id: 6,
      ratio: 0.55,
      bn: "কী শোভা, কী ছায়া গো, কী স্নেহ, কী মায়া গো—",
      en: "Ki shobha, ki chhaya go, ki sneho, ki maya go—",
      notes: [
        [N.C5, 1], [N.C5, 1], [N.D5, 1.5], [N.C5, 0.5], [N.B4, 1], [N.A4, 1],
        [N.G4, 1], [N.A4, 1], [N.C5, 1], [N.B4, 1], [N.A4, 1], [N.G4, 2],
      ],
    },
    {
      id: 7,
      ratio: 0.65,
      bn: "কী আঁচল বিছায়েছ বটের মূলে, নদীর কূলে কূলে।",
      en: "Ki achol bichhayechho boter mule, nodir kule kule.",
      notes: [
        [N.G4, 1], [N.A4, 1], [N.G4, 1], [N.E4, 1], [N.G4, 1], [N.A4, 1],
        [N.G4, 1], [N.E4, 1], [N.D4, 1], [N.E4, 1], [N.G4, 1], [N.E4, 1], [N.D4, 1], [N.C4, 2],
      ],
    },
    {
      id: 8,
      ratio: 0.75,
      bn: "মা, তোর মুখের বাণী আমার কানে লাগে সুধার মতো,",
      en: "Ma, tor mukher bani amar kane lage shudhar moto,",
      notes: [
        [N.C5, 1], [N.B4, 1], [N.A4, 1], [N.G4, 1], [N.A4, 1], [N.G4, 1],
        [N.E4, 1], [N.G4, 1], [N.A4, 1], [N.G4, 1], [N.E4, 1], [N.D4, 1], [N.C4, 1.5],
      ],
    },
    {
      id: 9,
      ratio: 0.83,
      bn: "মরি হায়, হায় রে—",
      en: "Mori hay, hay re—",
      notes: [
        [N.E4, 1], [N.G4, 1], [N.A4, 1.5], [N.G4, 0.5], [N.E4, 1], [N.D4, 2],
      ],
    },
    {
      id: 10,
      ratio: 0.89,
      bn: "মা, তোর বদনখানি মলিন হলে, ও মা, আমি নয়নজলে ভাসি॥",
      en: "Ma, tor bodonkhani molin hole, o ma, ami noyonjole bhashi.",
      notes: [
        [N.G4, 1], [N.A4, 1], [N.C5, 1.5], [N.B4, 0.5], [N.A4, 1], [N.G4, 1],
        [N.A4, 1], [N.G4, 1], [N.E4, 1], [N.D4, 1], [N.E4, 1], [N.G4, 1],
        [N.E4, 1], [N.D4, 1], [N.C4, 2.5],
      ],
    },
  ];

  let cursor = 0.25;
  const synthLines = lines.map((line) => {
    const start = cursor;
    const duration = line.notes.reduce((sum, [, beats]) => sum + beats * BEAT_SECONDS, 0);
    cursor += duration;
    return {
      ...line,
      synthTime: Number(start.toFixed(3)),
      synthDuration: Number(duration.toFixed(3)),
    };
  });

  /**
   * Gemini Transcribe 1 word-level timings:
   * [{ text: string, start: number, end: number, breakAfter?: boolean }, ...]
   * Generated automatically when you run: npm run sync
   */
  const GEMINI_WORDS = [
    {
      "text": "আমার",
      "start": 5.56,
      "end": 6.04,
      "breakAfter": false
    },
    {
      "text": "সোনার",
      "start": 6.04,
      "end": 7.28,
      "breakAfter": false
    },
    {
      "text": "বাংলা",
      "start": 7.28,
      "end": 9.08,
      "breakAfter": false
    },
    {
      "text": "আমি",
      "start": 10.04,
      "end": 10.6,
      "breakAfter": false
    },
    {
      "text": "তোমায়",
      "start": 10.6,
      "end": 12.2,
      "breakAfter": false
    },
    {
      "text": "ভালোবাসি।",
      "start": 12.2,
      "end": 14,
      "breakAfter": true
    },
    {
      "text": "চিরদিন",
      "start": 16,
      "end": 17.6,
      "breakAfter": false
    },
    {
      "text": "তোমার",
      "start": 17.6,
      "end": 18.96,
      "breakAfter": false
    },
    {
      "text": "আকাশ,",
      "start": 18.96,
      "end": 20,
      "breakAfter": false
    },
    {
      "text": "চিরদিন",
      "start": 20.72,
      "end": 22.32,
      "breakAfter": false
    },
    {
      "text": "তোমার",
      "start": 22.32,
      "end": 23.64,
      "breakAfter": false
    },
    {
      "text": "আকাশ,",
      "start": 23.64,
      "end": 24.76,
      "breakAfter": false
    },
    {
      "text": "তোমার",
      "start": 24.76,
      "end": 25.88,
      "breakAfter": false
    },
    {
      "text": "বাতাস",
      "start": 25.88,
      "end": 27.24,
      "breakAfter": false
    },
    {
      "text": "আমার",
      "start": 27.24,
      "end": 28.24,
      "breakAfter": false
    },
    {
      "text": "প্রাণে",
      "start": 28.24,
      "end": 30.04,
      "breakAfter": false
    },
    {
      "text": "ও",
      "start": 30.84,
      "end": 31.28,
      "breakAfter": false
    },
    {
      "text": "মা",
      "start": 31.28,
      "end": 31.76,
      "breakAfter": false
    },
    {
      "text": "আমার",
      "start": 31.76,
      "end": 32.92,
      "breakAfter": false
    },
    {
      "text": "প্রাণে",
      "start": 32.92,
      "end": 34.12,
      "breakAfter": false
    },
    {
      "text": "বাজায়",
      "start": 34.12,
      "end": 35.28,
      "breakAfter": false
    },
    {
      "text": "বাঁশি।",
      "start": 35.28,
      "end": 36.08,
      "breakAfter": true
    },
    {
      "text": "সোনার",
      "start": 36.6,
      "end": 37.6,
      "breakAfter": false
    },
    {
      "text": "বাংলা",
      "start": 37.6,
      "end": 39.4,
      "breakAfter": false
    },
    {
      "text": "আমি",
      "start": 40.36,
      "end": 40.96,
      "breakAfter": false
    },
    {
      "text": "তোমায়",
      "start": 40.96,
      "end": 42.52,
      "breakAfter": false
    },
    {
      "text": "ভালোবাসি।",
      "start": 42.52,
      "end": 44.32,
      "breakAfter": true
    },
    {
      "text": "ও",
      "start": 47.2,
      "end": 47.6,
      "breakAfter": false
    },
    {
      "text": "মা",
      "start": 47.6,
      "end": 47.88,
      "breakAfter": false
    },
    {
      "text": "ফাগুনে",
      "start": 47.88,
      "end": 49.56,
      "breakAfter": false
    },
    {
      "text": "তোর",
      "start": 49.56,
      "end": 50.56,
      "breakAfter": false
    },
    {
      "text": "আমের",
      "start": 50.56,
      "end": 51.52,
      "breakAfter": false
    },
    {
      "text": "বনে",
      "start": 51.52,
      "end": 52.76,
      "breakAfter": false
    },
    {
      "text": "ঘ্রাণে",
      "start": 52.76,
      "end": 54.36,
      "breakAfter": false
    },
    {
      "text": "পাগল",
      "start": 54.36,
      "end": 55.04,
      "breakAfter": false
    },
    {
      "text": "করে,",
      "start": 55.04,
      "end": 55.26,
      "breakAfter": true
    },
    {
      "text": "মরি",
      "start": 59.08,
      "end": 59.8,
      "breakAfter": false
    },
    {
      "text": "হায়,",
      "start": 59.8,
      "end": 60.02,
      "breakAfter": true
    },
    {
      "text": "হায়",
      "start": 62.2,
      "end": 62.8,
      "breakAfter": false
    },
    {
      "text": "রে",
      "start": 62.8,
      "end": 63.24,
      "breakAfter": true
    },
    {
      "text": "ও",
      "start": 63.24,
      "end": 63.64,
      "breakAfter": false
    },
    {
      "text": "মা",
      "start": 63.64,
      "end": 64.28,
      "breakAfter": false
    },
    {
      "text": "ফাগুনে",
      "start": 64.28,
      "end": 65.84,
      "breakAfter": false
    },
    {
      "text": "তোর",
      "start": 65.84,
      "end": 66.92,
      "breakAfter": false
    },
    {
      "text": "আমের",
      "start": 66.92,
      "end": 68,
      "breakAfter": false
    },
    {
      "text": "বনে",
      "start": 68,
      "end": 68.96,
      "breakAfter": false
    },
    {
      "text": "ঘ্রাণে",
      "start": 68.96,
      "end": 70.68,
      "breakAfter": false
    },
    {
      "text": "পাগল",
      "start": 70.68,
      "end": 71.4,
      "breakAfter": false
    },
    {
      "text": "করে,",
      "start": 71.4,
      "end": 73.2,
      "breakAfter": false
    },
    {
      "text": "ও",
      "start": 75.24,
      "end": 75.68,
      "breakAfter": false
    },
    {
      "text": "মা",
      "start": 75.68,
      "end": 76.04,
      "breakAfter": false
    },
    {
      "text": "অঘ্রাণে",
      "start": 76.04,
      "end": 77.64,
      "breakAfter": false
    },
    {
      "text": "তোর",
      "start": 77.64,
      "end": 78.36,
      "breakAfter": false
    },
    {
      "text": "ভরা",
      "start": 78.36,
      "end": 79.6,
      "breakAfter": false
    },
    {
      "text": "ক্ষেতে",
      "start": 79.6,
      "end": 80.8,
      "breakAfter": false
    },
    {
      "text": "কী",
      "start": 80.8,
      "end": 81.56,
      "breakAfter": false
    },
    {
      "text": "দেখেছি,",
      "start": 81.56,
      "end": 82.6,
      "breakAfter": true
    },
    {
      "text": "আমি",
      "start": 84.92,
      "end": 85.48,
      "breakAfter": false
    },
    {
      "text": "কী",
      "start": 85.48,
      "end": 86.24,
      "breakAfter": false
    },
    {
      "text": "দেখেছি",
      "start": 86.24,
      "end": 87.96,
      "breakAfter": false
    },
    {
      "text": "মধুর",
      "start": 87.96,
      "end": 89,
      "breakAfter": false
    },
    {
      "text": "হাসি।",
      "start": 89,
      "end": 90.12,
      "breakAfter": true
    },
    {
      "text": "সোনার",
      "start": 90.12,
      "end": 91.4,
      "breakAfter": false
    },
    {
      "text": "বাংলা",
      "start": 91.4,
      "end": 93.2,
      "breakAfter": false
    },
    {
      "text": "আমি",
      "start": 93.96,
      "end": 94.76,
      "breakAfter": false
    },
    {
      "text": "তোমায়",
      "start": 94.76,
      "end": 96.36,
      "breakAfter": false
    },
    {
      "text": "ভালোবাসি।",
      "start": 96.36,
      "end": 97.56,
      "breakAfter": true
    },
    {
      "text": "কী",
      "start": 100.4,
      "end": 100.68,
      "breakAfter": false
    },
    {
      "text": "শোভা",
      "start": 100.68,
      "end": 101.92,
      "breakAfter": false
    },
    {
      "text": "কী",
      "start": 101.92,
      "end": 102.52,
      "breakAfter": false
    },
    {
      "text": "ছায়া",
      "start": 102.52,
      "end": 103.48,
      "breakAfter": false
    },
    {
      "text": "গো,",
      "start": 103.48,
      "end": 104.84,
      "breakAfter": false
    },
    {
      "text": "কী",
      "start": 104.84,
      "end": 105.24,
      "breakAfter": false
    },
    {
      "text": "স্নেহ",
      "start": 105.24,
      "end": 106.36,
      "breakAfter": false
    },
    {
      "text": "কী",
      "start": 106.36,
      "end": 107.2,
      "breakAfter": false
    },
    {
      "text": "মায়া",
      "start": 107.2,
      "end": 108.04,
      "breakAfter": false
    },
    {
      "text": "গো,",
      "start": 108.04,
      "end": 109.36,
      "breakAfter": false
    },
    {
      "text": "কী",
      "start": 109.36,
      "end": 110,
      "breakAfter": false
    },
    {
      "text": "আঁচল",
      "start": 110,
      "end": 111.32,
      "breakAfter": false
    },
    {
      "text": "বিছায়েছ",
      "start": 111.32,
      "end": 113.12,
      "breakAfter": false
    },
    {
      "text": "বটের",
      "start": 113.48,
      "end": 114.76,
      "breakAfter": false
    },
    {
      "text": "মূলে",
      "start": 114.76,
      "end": 115.68,
      "breakAfter": false
    },
    {
      "text": "নদীর",
      "start": 115.68,
      "end": 116.92,
      "breakAfter": false
    },
    {
      "text": "কূলে",
      "start": 116.92,
      "end": 118.08,
      "breakAfter": false
    },
    {
      "text": "কূলে।",
      "start": 118.08,
      "end": 118.56,
      "breakAfter": true
    },
    {
      "text": "মা",
      "start": 122.26,
      "end": 122.48,
      "breakAfter": false
    },
    {
      "text": "তোর",
      "start": 122.42,
      "end": 122.78,
      "breakAfter": false
    },
    {
      "text": "মুখের",
      "start": 122.78,
      "end": 124.06,
      "breakAfter": false
    },
    {
      "text": "বাণী",
      "start": 124.06,
      "end": 125.42,
      "breakAfter": false
    },
    {
      "text": "আমার",
      "start": 125.42,
      "end": 126.5,
      "breakAfter": false
    },
    {
      "text": "কানে",
      "start": 126.5,
      "end": 127.46,
      "breakAfter": false
    },
    {
      "text": "লাগে",
      "start": 127.46,
      "end": 128.98,
      "breakAfter": false
    },
    {
      "text": "সুধার",
      "start": 128.98,
      "end": 129.86,
      "breakAfter": false
    },
    {
      "text": "মতো,",
      "start": 129.86,
      "end": 131.66,
      "breakAfter": false
    },
    {
      "text": "মরি",
      "start": 133.9,
      "end": 134.54,
      "breakAfter": false
    },
    {
      "text": "হায়,",
      "start": 134.54,
      "end": 136.34,
      "breakAfter": false
    },
    {
      "text": "হায়",
      "start": 136.9,
      "end": 137.7,
      "breakAfter": false
    },
    {
      "text": "রে",
      "start": 137.7,
      "end": 138.06,
      "breakAfter": true
    },
    {
      "text": "মা",
      "start": 138.06,
      "end": 138.38,
      "breakAfter": false
    },
    {
      "text": "তোর",
      "start": 138.38,
      "end": 139.14,
      "breakAfter": false
    },
    {
      "text": "মুখের",
      "start": 139.14,
      "end": 140.46,
      "breakAfter": false
    },
    {
      "text": "বাণী",
      "start": 140.46,
      "end": 141.78,
      "breakAfter": false
    },
    {
      "text": "আমার",
      "start": 141.78,
      "end": 142.82,
      "breakAfter": false
    },
    {
      "text": "কানে",
      "start": 142.82,
      "end": 143.9,
      "breakAfter": false
    },
    {
      "text": "লাগে",
      "start": 143.9,
      "end": 145.38,
      "breakAfter": false
    },
    {
      "text": "সুধার",
      "start": 145.38,
      "end": 146.26,
      "breakAfter": false
    },
    {
      "text": "মতো,",
      "start": 146.26,
      "end": 148.06,
      "breakAfter": false
    },
    {
      "text": "মা",
      "start": 150.18,
      "end": 150.4,
      "breakAfter": false
    },
    {
      "text": "তোর",
      "start": 150.38,
      "end": 150.82,
      "breakAfter": false
    },
    {
      "text": "বদন",
      "start": 150.82,
      "end": 151.98,
      "breakAfter": false
    },
    {
      "text": "খানি",
      "start": 151.98,
      "end": 153.26,
      "breakAfter": false
    },
    {
      "text": "মলিন",
      "start": 153.26,
      "end": 154.5,
      "breakAfter": false
    },
    {
      "text": "হলে",
      "start": 154.5,
      "end": 155.66,
      "breakAfter": false
    },
    {
      "text": "আমি",
      "start": 155.66,
      "end": 156.74,
      "breakAfter": false
    },
    {
      "text": "নয়ন",
      "start": 156.74,
      "end": 157.46,
      "breakAfter": true
    },
    {
      "text": "ও",
      "start": 159.68,
      "end": 159.92,
      "breakAfter": false
    },
    {
      "text": "মা",
      "start": 159.92,
      "end": 160.36,
      "breakAfter": false
    },
    {
      "text": "আমি",
      "start": 160.36,
      "end": 161.4,
      "breakAfter": false
    },
    {
      "text": "নয়ন",
      "start": 161.4,
      "end": 162.52,
      "breakAfter": false
    },
    {
      "text": "জলে",
      "start": 162.52,
      "end": 163.88,
      "breakAfter": false
    },
    {
      "text": "ভাসি।",
      "start": 163.88,
      "end": 165.12,
      "breakAfter": true
    },
    {
      "text": "সোনার",
      "start": 165.12,
      "end": 166.24,
      "breakAfter": false
    },
    {
      "text": "বাংলা",
      "start": 166.24,
      "end": 168.04,
      "breakAfter": false
    },
    {
      "text": "আমি",
      "start": 168.96,
      "end": 169.52,
      "breakAfter": false
    },
    {
      "text": "তোমায়",
      "start": 169.52,
      "end": 171.08,
      "breakAfter": false
    },
    {
      "text": "ভালোবাসি।",
      "start": 171.08,
      "end": 172.68,
      "breakAfter": true
    }
  ];

  /**
   * Build word-level timings for either Gemini-transcribed MP3 audio
   * or fallback line-by-line synthesis.
   */
  function getWordTimings(durationSeconds, isSynth) {
    if (!isSynth && Array.isArray(GEMINI_WORDS) && GEMINI_WORDS.length > 0) {
      return GEMINI_WORDS;
    }

    const safeDuration = Number.isFinite(durationSeconds) && durationSeconds > 0
      ? durationSeconds
      : 60;

    const words = [];
    synthLines.forEach((line, idx) => {
      const start = isSynth
        ? line.synthTime
        : Number((line.ratio * safeDuration).toFixed(2));
      const end = isSynth
        ? Number((line.synthTime + line.synthDuration).toFixed(3))
        : Number(
            (
              (idx + 1 < synthLines.length ? synthLines[idx + 1].ratio : 0.96) *
              safeDuration
            ).toFixed(2)
          );

      const lineWords = line.bn.split(/\s+/);
      const span = Math.max(0.4, end - start);
      const step = span / lineWords.length;

      lineWords.forEach((w, wIdx) => {
        words.push({
          text: w,
          start: Number((start + wIdx * step).toFixed(3)),
          end: Number((start + (wIdx + 1) * step).toFixed(3)),
          breakAfter: wIdx === lineWords.length - 1,
        });
      });
    });

    return words;
  }

  const ANTHEM_DATA = {
    title: "Amar Shonar Bangla",
    titleBn: "আমার সোনার বাংলা",
    author: "Rabindranath Tagore",
    defaultBrowserAudio: "audio/national-anthem.mp3",
    geminiWords: GEMINI_WORDS,
    beatSeconds: BEAT_SECONDS,
    totalSynthDuration: Number(cursor.toFixed(3)),
    lines: synthLines,
    getWordTimings,
  };

  if (typeof module !== "undefined" && module.exports) {
