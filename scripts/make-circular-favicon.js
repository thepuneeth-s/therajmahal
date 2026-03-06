const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '..', 'public');
const sourceDir = path.join(publicDir, 'favicon_io-2');

async function makeCircular(inputPath, outputPath, size) {
  const circle = Buffer.from(
    `<svg width="${size}" height="${size}">
      <circle cx="${size/2}" cy="${size/2}" r="${size/2}" fill="white"/>
    </svg>`
  );

  await sharp(inputPath)
    .resize(size, size)
    .composite([{ input: circle, blend: 'dest-in' }])
    .png()
    .toFile(outputPath);

  console.log(`Created circular ${size}x${size}: ${path.basename(outputPath)}`);
}

async function main() {
  const src = path.join(sourceDir, 'android-chrome-512x512.png');

  // Create circular PNGs
  await makeCircular(src, path.join(publicDir, 'favicon-16x16.png'), 16);
  await makeCircular(src, path.join(publicDir, 'favicon-32x32.png'), 32);
  await makeCircular(src, path.join(publicDir, 'apple-touch-icon.png'), 180);
  await makeCircular(src, path.join(publicDir, 'android-chrome-192x192.png'), 192);
  await makeCircular(src, path.join(publicDir, 'android-chrome-512x512.png'), 512);

  // Create ICO from circular 16 and 32
  const png16 = fs.readFileSync(path.join(publicDir, 'favicon-16x16.png'));
  const png32 = fs.readFileSync(path.join(publicDir, 'favicon-32x32.png'));

  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(2, 4);

  const dataOffset = 6 + (16 * 2);

  const entry1 = Buffer.alloc(16);
  entry1.writeUInt8(16, 0);
  entry1.writeUInt8(16, 1);
  entry1.writeUInt8(0, 2);
  entry1.writeUInt8(0, 3);
  entry1.writeUInt16LE(1, 4);
  entry1.writeUInt16LE(32, 6);
  entry1.writeUInt32LE(png16.length, 8);
  entry1.writeUInt32LE(dataOffset, 12);

  const entry2 = Buffer.alloc(16);
  entry2.writeUInt8(32, 0);
  entry2.writeUInt8(32, 1);
  entry2.writeUInt8(0, 2);
  entry2.writeUInt8(0, 3);
  entry2.writeUInt16LE(1, 4);
  entry2.writeUInt16LE(32, 6);
  entry2.writeUInt32LE(png32.length, 8);
  entry2.writeUInt32LE(dataOffset + png16.length, 12);

  const ico = Buffer.concat([header, entry1, entry2, png16, png32]);
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), ico);
  console.log('Created circular favicon.ico (' + ico.length + ' bytes)');

  console.log('\nAll circular favicons created!');
}

main().catch(console.error);
