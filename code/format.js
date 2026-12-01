// JSON yazarken her ROM'u kendi değerleriyle tek satırda tutar
function format(value, indent = '') {
  const inner = `${indent}  `;
  if (Array.isArray(value) && value.length) {
    return `[\n${value.map(item => inner + format(item, inner)).join(',\n')}\n${indent}]`;
  }
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    const fields = Object.entries(value);
    if (fields.some(([, field]) => Array.isArray(field))) {
      const lines = fields.map(([key, field]) => `${inner}${JSON.stringify(key)}: ${format(field, inner)}`);
      return `{\n${lines.join(',\n')}\n${indent}}`;
    }
    return `{ ${fields.map(([key, field]) => `${JSON.stringify(key)}: ${JSON.stringify(field)}`).join(', ')} }`;
  }
  return JSON.stringify(value);
}

module.exports = format;
