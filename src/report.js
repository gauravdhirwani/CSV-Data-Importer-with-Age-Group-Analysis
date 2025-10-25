const { Pool } = require('pg');
const { DB } = require('./config');

async function printAgeDistribution() {
  const pool = new Pool(DB);
  const res = await pool.query('SELECT age FROM public.users');
  const ages = res.rows.map(r => r.age).filter(a => typeof a === 'number');
  const total = ages.length || 1;

  const bucket = { '<20': 0, '20-40': 0, '40-60': 0, '>60': 0 };

  for (const a of ages) {
    if (a < 20) bucket['<20']++;
    else if (a <= 40) bucket['20-40']++;
    else if (a <= 60) bucket['40-60']++;
    else bucket['>60']++;
  }

  // Print table header
  console.log('\n┌──────────┬───────┬───────────┐');
  console.log('│ Age Range│ Count │ Percentage│');
  console.log('├──────────┼───────┼───────────┤');

  // Print each row
  for (const [range, count] of Object.entries(bucket)) {
    const percent = ((count / total) * 100).toFixed(2) + '%';
    console.log(
      `│ ${range.padEnd(8)}│ ${count.toString().padEnd(6)}│ ${percent.padEnd(9)}│`
    );
  }

  console.log('└──────────┴───────┴───────────┘\n');

  await pool.end();
}

module.exports = { printAgeDistribution };
