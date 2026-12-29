// Checks data/*.json against data/schema/*.schema.json, plus unique ids and that every lgu used elsewhere exists.
import { readFileSync } from 'node:fs';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);
const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
const files = ['lgus', 'services', 'documents', 'hotlines', 'budgets'];
const data = {};
const errors = [];

for (const name of files) {
  data[name] = read(`data/${name}.json`);
  const validate = ajv.compile(read(`data/schema/${name}.schema.json`));
  if (!validate(data[name])) {
    for (const e of validate.errors)
      errors.push(
        `${name}.json${e.instancePath} ${e.message} ${JSON.stringify(e.params)}`,
      );
  }
  const seen = new Set();
  for (const { id } of data[name]) {
    if (seen.has(id)) errors.push(`${name}.json: duplicate id "${id}"`);
    seen.add(id);
  }
}

// "province" is reserved for entries of the Provincial Government, so no LGU can use it as an id.
const PROVINCE = 'province';
const lguIds = new Set(data.lgus.map((l) => l.id));
if (lguIds.has(PROVINCE))
  errors.push(`lgus.json: "${PROVINCE}" is a reserved id`);
lguIds.add(PROVINCE);
for (const name of ['documents', 'hotlines', 'budgets']) {
  for (const { id, lgu } of data[name]) {
    if (!lguIds.has(lgu))
      errors.push(`${name}.json: "${id}" has unknown lgu "${lgu}"`);
  }
}

// The lines are part of the total, so together they can't be more than it.
const amount = (s) => Number(s.replaceAll(',', ''));
for (const { id, total, lines } of data.budgets) {
  const sum = lines.reduce((n, l) => n + amount(l.amount), 0);
  if (sum > amount(total))
    errors.push(`budgets.json: "${id}" lines add up to more than its total`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('Data OK');
