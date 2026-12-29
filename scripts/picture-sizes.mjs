// Writes the size of every picture on the project pages to src/_directions/img/p/sizes.json. Run it after changing one.
import { readFile, readdir, writeFile } from 'node:fs/promises';

const folder = 'src/_directions/img/p';
/** Width and height from a lossy webp's own header. */
const size = (file) => {
  if (file.toString('latin1', 12, 16) !== 'VP8 ') throw new Error('Not a lossy webp');
  return [file.readUInt16LE(26) & 0x3fff, file.readUInt16LE(28) & 0x3fff];
};
const names = (await readdir(folder)).filter((name) => name.endsWith('.webp')).sort();
const lines = await Promise.all(names.map(async (name) => `  ${JSON.stringify(`p/${name.slice(0, -5)}`)}: ${JSON.stringify(size(await readFile(`${folder}/${name}`)))}`));
await writeFile(`${folder}/sizes.json`, `{\n${lines.join(',\n')}\n}\n`);
