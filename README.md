# exact-kb-image-compressor-js

Zero-dependency, 100% client-side JavaScript helper to compress an `HTMLCanvasElement` (or `File` / `Blob`) to an **exact target file size in KB** (e.g., `20KB`, `50KB`, `100KB`, `240KB`) using binary search over JPEG/WebP quality — **no server uploads required**.

> **Live Web Tool (with 300 DPI Passport, US Visa DS-160, Exam & LinkedIn Presets):** **[resize.0ub.com](https://resize.0ub.com/)**

---

## Why Use Client-Side Exact-KB Compression?

Government portals, visa applications (US DS-160, UK ETA, Schengen ETIAS, India UPSC/SSC), and online exam registration forms enforce strict file-size caps such as **20KB**, **50KB**, or **240KB**. Uploading personal ID photos to third-party servers creates unnecessary privacy risk.

With `HTMLCanvasElement.toBlob()` + an 8-step binary search:
- Hits within ~1–3% below your exact KB ceiling in milliseconds.
- Falls back to gentle dimension downscaling if `quality = 0.08` is still above the target size.
- Runs 100% inside browser memory with zero network calls.

---

## Quick Usage

```js
import { compressImageFileToKB } from './compressToTargetKB.js';

const input = document.querySelector('input[type="file"]');
input.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  const blob = await compressImageFileToKB(file, {
    targetKB: 50,
    maxWidth: 600,
    maxHeight: 600,
    mimeType: 'image/jpeg',
  });
  console.log(`Compressed: ${(blob.size / 1024).toFixed(1)} KB`);
});
```

---

## Common Portal Presets (2027 Reference)

| Portal / Use Case | Dimensions | Max Size | Ready-to-Use Preset |
| --- | --- | --- | --- |
| US Visa DS-160 / DV Lottery | `600×600 px` (2×2 in) | Under `240 KB` | [DS-160 Photo Resizer](https://resize.0ub.com/us-visa-ds-160-photo-240kb-600x600/) |
| Exam / Government Photo | `200×230 px` – `35×45 mm` | `20 KB` – `50 KB` | [Exam Photo 20KB–50KB](https://resize.0ub.com/exam-photo-20kb-50kb/) |
| UK ETA & Schengen ETIAS | `600×750 px` / `35×45 mm` | `50 KB` – `200 KB` | [UK ETA & ETIAS Resizer](https://resize.0ub.com/uk-eta-schengen-etias-photo-resizer-2027/) |
| YouTube Thumbnail | `1280×720 px` | Under `2 MB` | [YouTube Thumbnail Compressor](https://resize.0ub.com/youtube-thumbnail-compressor-2mb/) |
| Signature Scan | `140×60 px` – `300×100 px` | `10 KB` – `20 KB` | [Compress Signature to 10KB](https://resize.0ub.com/compress-signature-to-10kb/) |

---

## Companion Free 0ub.com Web Utilities

- **[resize.0ub.com](https://resize.0ub.com/)** — Free local Exact-KB & 300 DPI image compressor (zero uploads).
- **[exam.0ub.com](https://exam.0ub.com/)** — Free interactive CompTIA Security+ (SY0-701) & AWS Cloud Practitioner (CLF-C02) practice quizzes and searchable cheat sheets.
- **[tools.0ub.com](https://tools.0ub.com/)** — Lightweight Chrome workflow extensions for exporting ChatGPT, Claude, Gemini & DeepSeek chats to PDF/Word locally.

## License

MIT
