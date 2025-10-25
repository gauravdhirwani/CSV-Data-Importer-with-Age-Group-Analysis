const fs = require('fs');
const readline = require('readline');
const { setNested } = require('./utils');

/**
 * parseCsvStream(filePath, onRow, onComplete)
 * - Reads file line-by-line to handle large files
 * - Expects first line to be headers (comma-separated)
 * - Trims spaces; does not support escaped commas in fields for simplicity,
 *   but below I show how to handle quoted fields if needed.
 */
async function parseCsvStream(filePath, onRow, onComplete) {
  const stream = fs.createReadStream(filePath, { encoding: 'utf8' });
  const rl = readline.createInterface({ input: stream, crlfDelay: Infinity });

  let headers = null;
  let lineNo = 0;

  for await (const rawLine of rl) {
    lineNo++;
    if (rawLine.trim() === '') continue;
    // Basic CSV split supporting quoted values with commas
    const parts = splitCsvLine(rawLine);
    if (!headers) {
      headers = parts.map(h => h.trim());
      continue;
    }
    // map parts to object using headers
    const obj = {};
    for (let i = 0; i < headers.length; i++) {
      const hdr = headers[i];
      const val = i < parts.length ? parts[i].trim() : '';
      setNested(obj, hdr, val);
    }
    await onRow(obj, lineNo);
  }

  if (onComplete) await onComplete();
}

function splitCsvLine(line) {
  // handle quoted fields that may contain commas
  const res = [];
  let i = 0, cur = '', inQuotes = false;
  while (i < line.length) {
    const ch = line[i];
    if (ch === '"' ) {
      if (inQuotes && line[i+1] === '"') { cur += '"'; i += 2; continue; }
      inQuotes = !inQuotes;
      i++; continue;
    }
    if (ch === ',' && !inQuotes) {
      res.push(cur);
      cur = '';
      i++;
    } else {
      cur += ch;
      i++;
    }
  }
  res.push(cur);
  return res;
}

module.exports = { parseCsvStream };
