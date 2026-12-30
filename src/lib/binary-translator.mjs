export const MAX_BINARY_BYTES = 4096;
export const MAX_BINARY_INPUT_LENGTH = 65536;

function requireText(input) {
  if (typeof input !== 'string' || input.length === 0) throw Error('Enter text or binary bytes to translate.');
}
function rejectUnpairedSurrogates(input) {
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = input.charCodeAt(i + 1);
      if (!(next >= 0xdc00 && next <= 0xdfff)) throw Error('The text contains an incomplete Unicode character.');
      i++;
    } else if (code >= 0xdc00 && code <= 0xdfff) {
      throw Error('The text contains an incomplete Unicode character.');
    }
  }
}
export function textToBinary(input) {
  requireText(input);
  if (input.length > MAX_BINARY_BYTES) throw Error('Text may use up to 4,096 UTF-8 bytes.');
  rejectUnpairedSurrogates(input);
  const encoded = new TextEncoder().encode(input);
  if (encoded.length > MAX_BINARY_BYTES) throw Error('Text may use up to 4,096 UTF-8 bytes.');
  return { text: input, binary: Array.from(encoded, byte => byte.toString(2).padStart(8, '0')).join(' '), bytes: encoded.length, bits: encoded.length * 8 };
}
export function binaryToText(input) {
  requireText(input);
  if (input.length > MAX_BINARY_INPUT_LENGTH) throw Error('Binary input is too long, including whitespace.');
  // Accept plain bits plus ordinary whitespace, never numeric prefixes or punctuation.
  if (/[^01 \t\r\n]/.test(input)) throw Error('Use only 0 and 1 with spaces, tabs or line breaks between complete bytes.');
  const trimmed = input.trim();
  if (!trimmed) throw Error('Enter binary bytes to translate.');
  const groups = trimmed.split(/[ \t\r\n]+/);
  if (groups.some(group => group.length % 8 !== 0)) throw Error('Each binary group must contain complete 8-bit bytes.');
  const bits = groups.join('');
  const bytes = bits.length / 8;
  if (bytes > MAX_BINARY_BYTES) throw Error('Binary input may contain up to 4,096 complete bytes.');
  const encoded = new Uint8Array(bytes);
  for (let i = 0; i < bytes; i++) encoded[i] = Number.parseInt(bits.slice(i * 8, i * 8 + 8), 2);
  let text;
  try {
    // ignoreBOM:true retains the U+FEFF code point instead of dropping a leading BOM.
    text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(encoded);
  } catch {
    throw Error('These bytes are not valid UTF-8 text. Check that no bytes are missing or malformed.');
  }
  return { text, binary: Array.from(encoded, byte => byte.toString(2).padStart(8, '0')).join(' '), bytes, bits: bytes * 8 };
}
export function translateBinary({ direction, input } = {}) {
  if (direction === 'text-to-binary') return { ...textToBinary(input), direction };
  if (direction === 'binary-to-text') return { ...binaryToText(input), direction };
  throw Error('Choose text to binary or binary to text.');
}
