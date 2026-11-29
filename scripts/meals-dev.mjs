import { randomBytes } from 'node:crypto';
import { spawn } from 'node:child_process';
const port=process.env.MEALS_PORT??'3107';
console.log(`Kitchen preview: http://127.0.0.1:${port}/apps/meals`);
console.log('Synthetic local owner key: local-demo-kitchen-access-for-preview-only');
const built=process.argv.includes('--built');
const child=spawn(process.execPath,['node_modules/next/dist/bin/next',built?'start':'dev',...(built?[]:['--webpack']),'--hostname','127.0.0.1','--port',port],{stdio:'inherit',env:{...process.env,MEALS_DATA_DIR:process.env.MEALS_DATA_DIR??'.meal-data/kitchen',MEALS_SEND_ENABLED:'0',MEALS_SCHEDULER_KEY:'',MEALS_LOCAL_ONLY:'1',MEALS_ORIGIN:`http://127.0.0.1:${port}`,MEALS_OWNER_KEY:'local-demo-kitchen-access-for-preview-only',MEALS_SESSION_SECRET:randomBytes(48).toString('base64url')}});
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>child.kill(signal));
child.on('exit',code=>process.exit(code??0));
