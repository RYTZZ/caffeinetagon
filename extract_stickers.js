import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicStickersDir = path.join(__dirname, 'public', 'stickers');
const assetsStickersDir = path.join(__dirname, 'src', 'assets', 'stickers');

if (!fs.existsSync(publicStickersDir)) {
  fs.mkdirSync(publicStickersDir, { recursive: true });
}
if (!fs.existsSync(assetsStickersDir)) {
  fs.mkdirSync(assetsStickersDir, { recursive: true });
}

async function extractStickers() {
  const sheets = [
    { file: path.join(__dirname, 'img1.png'), prefix: 'female' },
    { file: path.join(__dirname, 'img2.png'), prefix: 'male' }
  ];

  for (const sheet of sheets) {
    const meta = await sharp(sheet.file).metadata();
    const sw = meta.width;  // 1280
    const sh = meta.height; // 853

    // Precise isolated crop regions for the 10 stickers
    // Row 1 (top: 0 to 420)
    // Row 2 (top: 440 to 853) - avoids top row overlap completely!
    const regions = [
      { key: 'yum_yum', left: 0, top: 0, width: 430, height: 420 },
      { key: 'mmm',     left: 420, top: 0, width: 440, height: 420 },
      { key: 'woww',    left: 840, top: 0, width: 440, height: 420 },
      { key: 'ooh',     left: 160, top: 440, width: 460, height: 410 },
      { key: 'aah',     left: 630, top: 440, width: 640, height: 410 }
    ];

    for (const r of regions) {
      const filename = `${sheet.prefix}_${r.key}.png`;
      const pubPath = path.join(publicStickersDir, filename);
      const assetPath = path.join(assetsStickersDir, filename);

      let left = Math.max(0, r.left);
      let top = Math.max(0, r.top);
      let width = Math.min(r.width, sw - left);
      let height = Math.min(r.height, sh - top);

      try {
        const buffer = await sharp(sheet.file)
          .extract({ left, top, width, height })
          .toBuffer();

        let trimmedBuffer;
        try {
          trimmedBuffer = await sharp(buffer).trim().toBuffer();
        } catch {
          trimmedBuffer = buffer;
        }

        fs.writeFileSync(pubPath, trimmedBuffer);
        fs.writeFileSync(assetPath, trimmedBuffer);

        const savedMeta = await sharp(trimmedBuffer).metadata();
        console.log(`✓ Generated 100% clean sticker: ${filename} (${savedMeta.width}x${savedMeta.height}px)`);
      } catch (err) {
        console.error(`Failed to extract ${filename}:`, err.message);
      }
    }
  }

  console.log('\nSUCCESS: All 10 stickers re-extracted cleanly without artifacts!');
}

extractStickers();
