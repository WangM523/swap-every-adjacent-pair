import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const [name] = readdirSync('/input');
writeFileSync('/output/' + name.slice(0, -3) + '.out', readFileSync('/input/' + name, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
