export default {
  slug: 'decimal-to-hexadecimal-converter',
  name: 'Decimal to Hexadecimal Converter',
  title: 'Decimal to Hexadecimal Converter | Convert Decimal to Hex',
  description: 'Convert decimal to hexadecimal (base 10 to base 16) or hex to decimal. Check whole numbers, negative values and fractions with clear conversion examples.',
  intro: 'Convert a decimal number into hexadecimal or choose the reverse direction to read a hex value in base 10. This hex converter is useful for number-system exercises, programming and checking the numerical values behind hexadecimal notation.',
  from: 10,
  to: 16,
  allowedBases: [10, 16],
  placeholder: '255',
  sections: [
    {
      heading: 'How to convert decimal to hexadecimal',
      paragraphs: [
        'Decimal uses ten digits, from 0 through 9. Hexadecimal uses those same digits followed by A, B, C, D, E and F, which represent decimal values 10 through 15. One place in hexadecimal represents a power of 16 rather than a power of 10.',
        'For a whole decimal number, divide by 16, write down the remainder and continue with the quotient until it reaches zero. Read the remainders from last to first. For example, 419 divided by 16 gives quotient 26 and remainder 3; 26 divided by 16 gives quotient 1 and remainder 10 (A); 1 divided by 16 gives quotient 0 and remainder 1. The answer is 1A3.',
        'For a quicker check, select decimal as the input base and hexadecimal as the output base, enter your value and click Convert. Use the reverse direction if you already have a hexadecimal value rather than a decimal one.'
      ]
    },
    {
      heading: 'Hexadecimal to decimal conversion in reverse',
      paragraphs: [
        'To read a hex number without a calculator, multiply each digit by the appropriate power of 16, starting at the right with 16⁰. The number 2F7 has three digits, so its decimal value is (2 × 256) + (15 × 16) + 7 = 759. A small calculation like this helps verify that a long hexadecimal string was entered correctly.',
        'Lowercase letters such as a and f have the same values as uppercase A and F. The conventional 0x prefix identifies hexadecimal in many programming languages; 0x2F7 and 2F7 represent the same value when base 16 is selected. Do not include a decimal comma, unit label or other notation that is not part of the number.'
      ]
    },
    {
      heading: 'Converting decimal fractions and negative numbers to hex',
      paragraphs: [
        'The digits after the radix point represent fractions of the base. For a decimal fraction, multiply its fractional part by 16. Use the whole-number part of the product as the next hexadecimal digit, then continue with the fractional remainder. For example, 0.625 × 16 = 10, which gives A with no remainder. Therefore, decimal 12.625 is hexadecimal C.A.',
        'Not every decimal fraction has a short hexadecimal expansion. Decimal 0.1 starts as 0.199999… in hexadecimal and continues repeating. For a finite result within the display limit, the conversion is exact; when additional digits remain after 32 fractional digits, the displayed result is explicitly marked approximate. Enter up to 128 characters, including the sign, radix point and optional matching prefix.',
        'Negative values retain their minus sign. For example, decimal -255 converts to -FF. That is signed-magnitude notation, not a fixed-width two’s-complement encoding. To interpret a stored byte or integer as signed, you need to know the bit width and encoding used by the original system.'
      ]
    },
    {
      heading: 'When a hexadecimal converter is useful',
      paragraphs: [
        'Hex is convenient for byte values because the decimal range 0 to 255 fits into two hexadecimal digits, 00 through FF. Decimal 128 becomes 80, while decimal 240 becomes F0. This makes it easier to compare memory addresses, byte values and other numeric fields without manually reading long strings of bits.',
        'A byte displayed as 0A and one displayed as A have the same numeric value, 10, but the first notation preserves the expected two-digit field width. A number-base converter may remove unnecessary leading zeros, so add padding separately if a file format or protocol requires a specific width.',
        'A web color such as #1A3F80 contains three separate two-digit hexadecimal channels in a common RGB format. Converting the entire string as one integer is not the same as reading its red, green and blue values. For numerical checks, convert each channel separately: 1A = 26, 3F = 63 and 80 = 128.'
      ]
    }
  ],
  examples: [
    {input: '10', from: 'Decimal (base 10)', output: 'A', to: 'Hexadecimal (base 16)'},
    {input: '16', from: 'Decimal (base 10)', output: '10', to: 'Hexadecimal (base 16)'},
    {input: '255', from: 'Decimal (base 10)', output: 'FF', to: 'Hexadecimal (base 16)'},
    {input: '419', from: 'Decimal (base 10)', output: '1A3', to: 'Hexadecimal (base 16)'},
    {input: '1024', from: 'Decimal (base 10)', output: '400', to: 'Hexadecimal (base 16)'},
    {input: '12.625', from: 'Decimal (base 10)', output: 'C.A', to: 'Hexadecimal (base 16)'},
    {input: '0x2F7', from: 'Hexadecimal (base 16)', output: '759', to: 'Decimal (base 10)'},
    {input: 'FF.8', from: 'Hexadecimal (base 16)', output: '255.5', to: 'Decimal (base 10)'}
  ],
  faqs: [
    {q: 'What is 255 in hexadecimal?', a: 'The decimal number 255 is FF in hexadecimal. Both F digits represent 15, so (15 × 16) + 15 = 255.'},
    {q: 'How do I convert hexadecimal back to decimal?', a: 'Choose hexadecimal as the source base and decimal as the destination base, type your hex number and click Convert. For example, 1A3 in hexadecimal equals 419 in decimal.'},
    {q: 'Are A, B, C, D, E and F valid hexadecimal digits?', a: 'Yes. They represent the decimal values 10, 11, 12, 13, 14 and 15 respectively. Hexadecimal accepts these letters in upper or lowercase. The optional 0x prefix identifies base 16.'},
    {q: 'Can I convert a decimal fraction to hexadecimal?', a: 'Yes. Decimal 0.5 is 0.8 in hexadecimal. Some fractions repeat indefinitely in the destination base. Results needing more than 32 fractional digits are marked approximate instead of being presented as exact.'},
    {q: 'Does a negative hexadecimal number use two’s complement?', a: 'Not in this converter. A negative value retains its minus sign, such as -FF for decimal -255. Two’s-complement interpretation requires a separate bit-width convention.'}
  ],
  keywords: {
    primary: 'decimal to hexadecimal converter',
    secondary: ['hex converter','how to convert decimal to hexadecimal','decimal to hex', 'decimal to hex converter', 'hexadecimal to decimal converter', 'hex to decimal', 'base 10 to base 16', 'decimal to hexadecimal conversion', 'decimal fraction to hexadecimal'],
    evidence: 'Public search-result titles and page headings reviewed 30 December 2026 show decimal to hexadecimal converter and decimal to hex converter as prominent matching tool intents, with hex to decimal the reverse intent. Example: https://www.rapidtables.com/convert/number/decimal-to-hex.html . Primary mathematical references: https://www.cbse.gov.in/cbsenew/skill-education/books/Digital_Electronics_820.pdf and https://uou.ac.in/sites/default/files/slm/CGIS-501.pdf . Semrush public US report estimates hex converter at 673,000 monthly searches, hex to decimal at 18,100 and decimal to hex at 9,900 (August 2026); decimal to hexadecimal at 6,600 (September 2026). Use the directional terms for precise query-to-tool fit and the broader phrase naturally. Estimates, not actual Google counts.'
  }
};
