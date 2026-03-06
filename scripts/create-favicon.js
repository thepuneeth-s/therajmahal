const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '..', 'public');
const png16 = fs.readFileSync(path.join(publicDir, 'favicon-16.png'));
const png32 = fs.readFileSync(path.join(publicDir, 'favicon-32.png'));

// ICO format with 2 images (16x16 and 32x32)
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2); // ICO type
header.writeUInt16LE(2, 4); // 2 images

const dataOffset = 6 + (16 * 2); // header + 2 directory entries

// Entry 1: 16x16
const entry1 = Buffer.alloc(16);
entry1.writeUInt8(16, 0);
entry1.writeUInt8(16, 1);
entry1.writeUInt8(0, 2);
entry1.writeUInt8(0, 3);
entry1.writeUInt16LE(1, 4);
entry1.writeUInt16LE(32, 6);
entry1.writeUInt32LE(png16.length, 8);
entry1.writeUInt32LE(dataOffset, 12);

// Entry 2: 32x32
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
console.log('ICO created: ' + ico.length + ' bytes, 2 sizes (16x16 + 32x32)');
