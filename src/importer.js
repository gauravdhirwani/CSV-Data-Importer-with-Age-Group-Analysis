const { parseCsvStream } = require('./parser');
const { insertUsersBatch } = require('./db');
const { CSV_PATH, BATCH_SIZE } = require('./config');

/**
 * Mapping rules:
 * - name = firstName + ' ' + lastName (from name.firstName and name.lastName)
 * - age -> age
 * - address.* -> address JSON
 * - everything else -> additional_info JSON
 */

async function importCsvToDb() {
  const buffer = [];
  await parseCsvStream(CSV_PATH, async (obj) => {
    // obj is nested object produced by parser
    const firstName = obj.name && obj.name.firstName ? String(obj.name.firstName) : '';
    const lastName = obj.name && obj.name.lastName ? String(obj.name.lastName) : '';
    const age = obj.age !== undefined ? Number(obj.age) : null;
    // build address if address exists
    const address = obj.address || null;

    // additional_info = all keys except name and age and address (we'll include contact, preferences, meta etc)
    const additional_info = {};
    for (const k of Object.keys(obj)) {
      if (k === 'name' || k === 'age' || k === 'address') continue;
      additional_info[k] = obj[k];
    }

    const row = {
      name: `${firstName}${lastName ? ' ' + lastName : ''}`.trim(),
      age: age,
      address: address,
      additional_info: Object.keys(additional_info).length ? additional_info : null
    };
    buffer.push(row);

    if (buffer.length >= BATCH_SIZE) {
      await insertUsersBatch(buffer.splice(0, buffer.length));
    }
  }, async () => {
    if (buffer.length) await insertUsersBatch(buffer.splice(0, buffer.length));
  });
}

module.exports = { importCsvToDb };
