// helpers to set nested object from dot-key
function setNested(obj, path, value) {
  const keys = path.split('.');
  let cur = obj;
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    if (i === keys.length - 1) {
      // try to convert numbers/booleans
      if (value === 'true') cur[k] = true;
      else if (value === 'false') cur[k] = false;
      else if (!Number.isNaN(Number(value)) && value !== '') cur[k] = Number(value);
      else cur[k] = value;
    } else {
      if (!Object.prototype.hasOwnProperty.call(cur, k) || typeof cur[k] !== 'object') cur[k] = {};
      cur = cur[k];
    }
  }
}
module.exports = { setNested };
