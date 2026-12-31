export const MAX_ENCODING_BYTES = 4096;
export const MAX_ENCODING_INPUT = 65536;
const encodings = new Set(['ascii', 'utf-8', 'utf-16le', 'utf-16be']);

function requireScalarText(text) {
  if (typeof text !== 'string' || !text.length) throw Error('Enter text or character codes first.');
  for (const char of text) {
    const cp = char.codePointAt(0);
    if (cp >= 0xd800 && cp <= 0xdfff) throw Error('An incomplete Unicode surrogate is not valid text.');
  }
}

function encode(text, encoding) {
  requireScalarText(text);
  if (text.length > MAX_ENCODING_BYTES) throw Error('Use at most 4,096 encoded bytes.');
  if (encoding === 'ascii') {
    const bytes = Array.from(text, char => char.codePointAt(0));
    if (bytes.some(byte => byte > 127)) throw Error('ASCII supports only U+0000 through U+007F. Choose UTF-8 or UTF-16 for other characters.');
    return Uint8Array.from(bytes);
  }
  if (encoding === 'utf-8') return new TextEncoder().encode(text);
  const bytes = new Uint8Array(text.length * 2);
  const view = new DataView(bytes.buffer);
  for (let i = 0; i < text.length; i++) view.setUint16(i * 2, text.charCodeAt(i), encoding === 'utf-16le');
  return bytes;
}

function parseBytes(input, base) {
  const pattern = base === 2 ? /^[01 \t\r\n]+$/ : /^[0-9a-fA-F \t\r\n]+$/;
  const width = base === 2 ? 8 : 2;
  if (!pattern.test(input) || !input.trim()) throw Error(base === 2 ? 'Enter only binary digits and whitespace.' : 'Enter hexadecimal digits and whitespace, without 0x prefixes.');
  const groups = input.trim().split(/[ \t\r\n]+/);
  if (groups.some(group => group.length % width)) throw Error(base === 2 ? 'Each group needs complete 8-bit bytes.' : 'Each group needs complete two-digit hexadecimal bytes.');
  const digits = groups.join('');
  if (digits.length / width > MAX_ENCODING_BYTES) throw Error('Use at most 4,096 encoded bytes.');
  const bytes = new Uint8Array(digits.length / width);
  for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(digits.slice(i * width, (i + 1) * width), base);
  return bytes;
}

function decode(bytes, encoding) {
  if (encoding === 'ascii') {
    // The browser's ASCII label aliases Windows-1252. Enforce real 7-bit ASCII instead.
    if (bytes.some(byte => byte > 127)) throw Error('These bytes are outside the ASCII range 00 to 7F.');
    return String.fromCharCode(...bytes);
  }
  try {
    return new TextDecoder(encoding, { fatal: true, ignoreBOM: true }).decode(bytes);
  } catch {
    throw Error('These bytes are not valid ' + encoding.toUpperCase() + ' text. Check the encoding, byte order and complete byte groups.');
  }
}

function parseCodePoints(input) {
  if (!/^U\+[0-9a-f]{1,6}(?:[ \t\r\n]+U\+[0-9a-f]{1,6})*$/i.test(input.trim())) throw Error('Enter Unicode code points with U+ prefixes, separated by whitespace (for example U+0041 U+1F600).');
  const values = input.trim().split(/[ \t\r\n]+/).map(token => parseInt(token.slice(2), 16));
  if (values.length > MAX_ENCODING_BYTES) throw Error('Use at most 4,096 code points.');
  if (values.some(cp => cp > 0x10ffff || (cp >= 0xd800 && cp <= 0xdfff))) throw Error('Use Unicode scalar values up to U+10FFFF, excluding surrogates U+D800 through U+DFFF.');
  return String.fromCodePoint(...values);
}

/** @param {{input?: unknown, encoding?: string, mode?: string}} [options] */
export function convertCharacterEncoding({ input, encoding = 'utf-8', mode = 'text' } = {}) {
  if (!encodings.has(encoding)) throw Error('Choose a supported character encoding.');
  if (typeof input !== 'string' || !input.length) throw Error('Enter text or character codes first.');
  if (input.length > MAX_ENCODING_INPUT) throw Error('Input exceeds 65,536 characters.');
  let text, bytes;
  if (mode === 'text' || mode === 'codepoints') {
    text = mode === 'text' ? input : parseCodePoints(input);
    bytes = encode(text, encoding);
  } else if (mode === 'binary' || mode === 'hex') {
    bytes = parseBytes(input, mode === 'binary' ? 2 : 16);
    text = decode(bytes, encoding);
  } else throw Error('Choose a supported input format.');
  if (bytes.length > MAX_ENCODING_BYTES) throw Error('Use at most 4,096 encoded bytes.');
  const points = Array.from(text, char => 'U+' + char.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'));
  return {
    text, encoding, bytes: bytes.length, bits: bytes.length * 8, pointCount: points.length,
    binary: Array.from(bytes, byte => byte.toString(2).padStart(8, '0')).join(' '),
    hex: Array.from(bytes, byte => byte.toString(16).toUpperCase().padStart(2, '0')).join(' '),
    codepoints: points.join(' '),
  };
}
