import { writeFile } from 'node:fs/promises';
import { buildMetadata } from '../lib/meals/hosted.ts';
const metadata=buildMetadata(process.env);
await writeFile(new URL('../lib/meals/hosted-config.json',import.meta.url),JSON.stringify(metadata,null,2)+'\n');
console.log('Meal runtime metadata prepared; secret values are excluded.');
