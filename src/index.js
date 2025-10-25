const { importCsvToDb } = require('./importer');
const { printAgeDistribution } = require('./report');
(async () => {
  try {
    console.log('Starting import...');
    await importCsvToDb();
    console.log('Import complete. Generating report...');
    await printAgeDistribution();
    console.log('Done.');
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
})();
