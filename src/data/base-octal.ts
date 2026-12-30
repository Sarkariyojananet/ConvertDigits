export default {
  slug: 'octal-converter',
  name: 'Octal Converter',
  title: 'Octal Converter - Octal to Decimal, Binary & Hex',
  description: 'Convert octal to decimal, binary or hexadecimal and back. Enter a base-8 integer or fraction, get the result, and learn the conversion steps.',
  intro: 'Convert a base-8 number to decimal, binary or hexadecimal, or go in the opposite direction. Use the tool for number-system practice, programming literals and octal values such as Unix permission modes.',
  from: 8,
  to: 10,
  allowedBases: [2, 8, 10, 16],
  placeholder: '157',
  sections: [
    {
      heading: 'How to convert octal to decimal',
      paragraphs: [
        'Octal is a positional number system with eight digits, from 0 to 7. Starting with the rightmost whole-number digit, the place values are 1, 8, 64, 512 and so on. Multiply each digit by its place value and add the products.',
        'Take octal 157. Its decimal value is (1 × 64) + (5 × 8) + 7 = 111. Digits after the point have place values 1/8, 1/64 and smaller powers of eight. That is why octal 17.4 is decimal 15.5: the whole part is 15 and the fractional part is 4/8.'
      ]
    },
    {
      heading: 'How to convert decimal to octal',
      paragraphs: [
        'For a positive whole number, divide by 8 and keep both the quotient and remainder. Continue dividing the quotient by 8 until it reaches zero, then read the remainders in reverse order.',
        'For example, 83 ÷ 8 gives quotient 10 and remainder 3. Next, 10 ÷ 8 gives quotient 1 and remainder 2. Finally, 1 ÷ 8 gives quotient 0 and remainder 1. Reading those remainders from last to first gives octal 123. For fractions, multiply the remaining fractional part by 8 and collect the whole digit at each step. Some decimal fractions repeat in octal rather than terminating.'
      ]
    },
    {
      heading: 'Binary to octal and octal to hexadecimal',
      paragraphs: [
        'Every octal digit corresponds to exactly three binary bits because 8 = 2³. To convert a whole binary number, form groups of three starting at the right and add zeros to the left of the first group if needed. Binary 110101 splits into 110 and 101, which become octal 65.',
        'For octal to hexadecimal, first write each octal digit in binary. Then group the binary digits into sets of four, starting from the right of the whole part. For example, octal 57 is binary 101111, which can be grouped as 0010 1111 to produce hexadecimal 2F. For the fractional part, group outwards from the radix point and pad on the right if necessary.'
      ]
    },
    {
      heading: 'Reading octal values in practice',
      paragraphs: [
        'A familiar example is Unix mode 755. The three octal digits describe access for the owner, group and other users. Each digit is a three-bit combination of read, write and execute permissions. Octal 755 represents decimal 493, but 493 is not the same permission notation as 755.',
        'Enter up to 128 characters, choose source and destination bases with octal on one side, and convert. An optional matching prefix, such as 0o for octal, identifies the source base. A negative value is treated as an ordinary minus sign, not a fixed-width two’s complement bit pattern. Results with a fractional part show up to 32 digits after the radix point; if the exact result needs more digits, the tool marks the displayed result as approximate.'
      ]
    }
  ],
  examples: [
    { input: '157', from: 'Octal (8)', output: '111', to: 'Decimal (10)' },
    { input: '83', from: 'Decimal (10)', output: '123', to: 'Octal (8)' },
    { input: '110101', from: 'Binary (2)', output: '65', to: 'Octal (8)' },
    { input: '57', from: 'Octal (8)', output: '2F', to: 'Hexadecimal (16)' },
    { input: '2F', from: 'Hexadecimal (16)', output: '57', to: 'Octal (8)' },
    { input: '17.4', from: 'Octal (8)', output: '15.5', to: 'Decimal (10)' }
  ],
  faqs: [
    { q: 'What is an octal number?', a: 'An octal number uses base 8, with digits 0 through 7. The octal number 10 represents eight in decimal.' },
    { q: 'Can I enter 8 or 9 in an octal number?', a: 'No. Both digits are invalid in base 8. If the source number contains 8 or 9, make sure the intended source base is decimal or another suitable base.' },
    { q: 'What does 0o mean before an octal number?', a: '0o is a prefix used in several programming languages to identify an octal literal. For example, 0o17 represents octal 17, or decimal 15. A matching prefix is optional for conversion.' },
    { q: 'Does the octal converter handle fractions?', a: 'Yes. An octal fraction can be converted exactly to decimal when its terminating expansion fits within the output limit. Decimal to octal can produce repeating fractions. The result is limited to 32 fractional digits, and any incomplete result is marked approximate.' },
    { q: 'Can I convert a negative octal number?', a: 'Yes. The converter supports a leading minus sign and converts the magnitude. It does not interpret an input as a fixed-width two’s complement value.' }
  ],
  keywords: {
    primary: 'octal converter',
    secondary: ['octal to decimal', 'decimal to octal', 'binary to octal', 'octal to hexadecimal', 'hex to octal', 'base 8 converter'],
    evidence: 'Public search results reviewed 30 December 2026: broad octal converter intent (https://www.numberempire.com/octal-converter.php), octal to decimal (https://www.rapidtables.com/convert/number/octal-to-decimal.html), decimal to octal (https://www.inchcalculator.com/decimal-to-octal-converter/), and multiple octal directions (https://decoderdesk.com/octal-converter/). Base-8 methods cross-checked against https://bharatskills.gov.in/pdf/E_Books/ICTSM1sem_TT.pdf. Exact comparative search volume and CPC not verified; primary phrase chosen for scope, not claimed to be highest volume.'
  }
};
