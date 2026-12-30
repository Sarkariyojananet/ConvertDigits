const page = {
  slug: 'base-converter',
  name: 'Number Base Converter',
  title: 'Number Base Converter (Base 2 to 36) | ConvertDigits',
  description: 'Convert numbers between any bases from 2 to 36, including binary, decimal, hexadecimal, ternary and base 36. Convert fractions and negative numbers too.',
  intro: 'Choose any source and destination base from 2 to 36. This number base converter works with ordinary whole numbers, negative values and fractions, so you can check a base-3 homework exercise or read a base-36 number without writing your own conversion routine.',
  from: 10,
  to: 3,
  allowedBases: Array.from({ length: 35 }, (_, i) => i + 2),
  placeholder: '42',
  sections: [
    {
      heading: 'How a number base conversion works',
      paragraphs: [
        'The base, or radix, determines what each position in a number is worth. In base 10, the positions represent units, tens, hundreds and so on. Base 3 uses units, threes, nines and twenty-sevens instead. That is why 1120 in base 3 and 42 in decimal represent the same quantity.',
        'Select the base in which your original number is written, then select the base in which you want the answer. Enter up to 128 characters and click Convert. Check the source selector rather than assuming every number containing only digits is decimal: 120 is valid in several bases and has a different value in each.'
      ]
    },
    {
      heading: 'Convert between unfamiliar bases by hand',
      paragraphs: [
        'Start by interpreting the original digits as powers of their source base. For 2101 in base 3, the calculation is 2 × 27 + 1 × 9 + 0 × 3 + 1 = 64 in decimal. Next, repeatedly divide 64 by the destination base. When the destination is base 5, the remainders are 4, 2 and 2, giving 224 when read from the last remainder to the first.',
        'The decimal step is a useful way to explain a calculation, even when neither the source nor the target is base 10. For instance, octal 17 is 15 decimal, which becomes 30 in base 5. A reverse conversion gives another way to check the result.'
      ]
    },
    {
      heading: 'Digits, letters and common number systems',
      paragraphs: [
        'Every digit must be smaller than its base. In base 5, only 0 through 4 are valid. Base 12 uses 0 through 9 and the letters A and B for ten and eleven. Base 36 extends this alphabet all the way to Z, representing 35. For example, decimal 35 is Z in base 36, and the next number, decimal 36, is written as 10.',
        'Binary, octal and hexadecimal inputs can use their familiar 0b, 0o or 0x prefix when the selected source base matches. Do not enter a binary prefix with a decimal source base. A leading minus sign is treated as a negative numeric value, not a fixed-width, two’s-complement bit pattern.'
      ]
    },
    {
      heading: 'Fractions, precision and checking the result',
      paragraphs: [
        'Digits after the radix point represent negative powers of the base. The number 1.5 in decimal therefore becomes 1.1 in binary, since the first binary fractional place is worth one half. The decimal number 0.4 is 0.2 in base 5, because two fifths equal four tenths.',
        'A fraction that ends neatly in one base may repeat forever in another. For example, decimal 0.1 has an endless binary expansion. The converter shows up to 32 fractional digits, labels a non-terminating or otherwise limited expansion as approximate, and does not claim the displayed digits are a complete exact result. Whole numbers and fractions that fit within the displayed precision retain their exact values. If converting back from an approximate answer, a small difference is expected.'
      ]
    }
  ],
  examples: [
    { input: '42', from: '10', output: '1120', to: '3' },
    { input: '2101', from: '3', output: '224', to: '5' },
    { input: '17', from: '8', output: '30', to: '5' },
    { input: '35', from: '10', output: 'Z', to: '36' },
    { input: '10', from: '36', output: '36', to: '10' },
    { input: '1.5', from: '10', output: '1.1', to: '2' },
    { input: '0.2', from: '5', output: '0.4', to: '10' },
    { input: '-2A', from: '16', output: '-42', to: '10' }
  ],
  faqs: [
    { q: 'What is a radix converter?', a: 'A radix converter writes the same numeric value in another positional number system. It changes how the value is represented, not the quantity itself.' },
    { q: 'What is the highest base supported?', a: 'You can choose any integer base from 2 through 36. The digit alphabet is 0–9 and A–Z, with letters representing values from 10 through 35.' },
    { q: 'Can I convert directly from base 3 to base 5?', a: 'Yes. Set the source to 3 and the destination to 5. For example, 2101 in ternary converts to 224 in base 5; both have the decimal value 64.' },
    { q: 'Can a number base converter handle decimal fractions?', a: 'Yes. The tool accepts fractional values from the selected source base, and outputs up to 32 fractional digits. A result that cannot be represented completely within that limit is marked approximate.' },
    { q: 'Does this convert negative numbers into two’s complement?', a: 'No. Negative input uses ordinary signed magnitude: the minus sign remains a minus sign. Two’s complement requires specifying a fixed bit width and a separate representation.' }
  ],
  keywords: {
    primary: 'number base converter',
    secondary: ['base converter', 'radix converter', 'base 2 to 36 converter', 'convert between number bases', 'base 3 converter', 'base 36 converter', 'number system conversion'],
    evidence: 'Public search results reviewed 30 December 2026: https://www.rapidtables.com/convert/number/base-converter.html and https://www.exploringbinary.com/base-converter/ consistently describe arbitrary base 2–36 conversions as base converter, number base converter or radix converter. Educational calculation reference: https://www3.yildiz.edu.tr/~naydin/LojiK_pdf/bu_logic_01.pdf. Searches did not yield reliable comparable monthly volumes for these phrases; primary intent is selected for relevance, not a fabricated volume ranking.'
  }
};
export default page;
