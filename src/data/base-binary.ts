export default {
  slug: 'binary-to-decimal-converter',
  name: 'Binary to Decimal Converter',
  title: 'Binary to Decimal Converter | Convert Base 2 to Base 10',
  description: 'Convert binary to decimal or decimal to binary, including negative numbers and fractions. See how powers of two work, with conversion examples.',
  intro: 'This binary converter turns numeric binary digits into an ordinary decimal number, or reverses the conversion to express a decimal value in base 2. Use the examples below to check your work with powers of two.',
  from: 2,
  to: 10,
  allowedBases: [2, 10],
  placeholder: '101101',
  sections: [
    {
      heading: 'How to convert binary to decimal',
      paragraphs: [
        'Binary uses just two digits, 0 and 1. Starting at the right-hand end of a whole number, the positions have values of 1, 2, 4, 8, 16, 32 and so on. Add the place values that correspond to a 1 and ignore the positions containing 0.',
        'Take the binary number 101101. Reading from left to right gives 32 + 0 + 8 + 4 + 0 + 1, or 45 in decimal. Another method is to start at zero and read the digits from left to right, doubling the running total before adding each new digit.',
        'To use the converter, select Binary as the source and Decimal as the destination, enter the number, and click Convert. If a textbook gives the same number with a base-2 subscript, enter only the digits. Programming notation such as 0b101101 is also accepted when Binary is selected.'
      ]
    },
    {
      heading: 'Decimal to binary: going the other way',
      paragraphs: [
        'To convert a decimal whole number to binary by hand, divide it by 2 and record the remainder. Divide the quotient again, continuing until it becomes zero. Read the remainders in reverse order to get the binary answer.',
        'For decimal 13, the divisions are 13 ÷ 2 = 6 remainder 1; 6 ÷ 2 = 3 remainder 0; 3 ÷ 2 = 1 remainder 1; and 1 ÷ 2 = 0 remainder 1. Reading the remainders from bottom to top gives 1101.',
        'Choose Decimal as the source and Binary as the destination to perform this reverse calculation in the tool. The result can be copied and checked by converting it back to decimal. For a whole number, the round-trip conversion preserves the numeric value exactly.'
      ]
    },
    {
      heading: 'Binary fractions and decimal places',
      paragraphs: [
        'Positions to the right of a binary point represent halves, quarters, eighths and smaller powers of two. For example, 101.101 represents 4 + 1 + 1/2 + 1/8, which equals 5.625 in base 10.',
        'Not every decimal fraction has a finite binary spelling. Decimal 0.5 is 0.1 in base 2, while decimal 0.1 requires an endlessly repeating binary expansion. That is a property of the number system, not a conversion error.',
        'This converter accepts whole numbers and fractions within an input limit of 128 characters. Whole-number results are exact. Fractional results are displayed with up to 32 fractional digits; if the expansion continues beyond that display limit, the result is explicitly identified as approximate.'
      ]
    },
    {
      heading: 'Reading binary values in programming and coursework',
      paragraphs: [
        'An eight-bit unsigned value can range from 00000000 to 11111111, or 0 to 255 in decimal. Leading zeros preserve a bit width without changing an ordinary numeric value: 000101 and 101 both represent decimal 5.',
        'However, raw bit patterns can have different meanings depending on how a program stores them. The same eight ones can mean 255 as an unsigned byte or −1 in eight-bit two’s complement. This tool interprets the digits as an ordinary number; a negative sign before the number indicates its sign. It does not infer a fixed bit width or translate signed two’s complement representations.',
        'Only enter valid digits for the selected source base. Binary accepts 0 and 1, whereas decimal accepts 0 through 9; a binary number containing a 2 is invalid. Use a point for a fraction and keep any conventional base prefix consistent with the source selection.'
      ]
    }
  ],
  examples: [
    {input:'101',from:'Binary',output:'5',to:'Decimal'},
    {input:'101101',from:'Binary',output:'45',to:'Decimal'},
    {input:'11111111',from:'Binary',output:'255',to:'Decimal'},
    {input:'101.101',from:'Binary',output:'5.625',to:'Decimal'},
    {input:'-1101',from:'Binary',output:'-13',to:'Decimal'},
    {input:'13',from:'Decimal',output:'1101',to:'Binary'},
    {input:'0.625',from:'Decimal',output:'0.101',to:'Binary'},
    {input:'256',from:'Decimal',output:'100000000',to:'Binary'}
  ],
  faqs: [
    {q:'What is 101101 in decimal?',a:'It is 45. Add the place values 32, 8, 4 and 1 corresponding to the four ones in the binary number.'},
    {q:'Can I use this tool as a decimal to binary converter?',a:'Yes. Select Decimal as the source and Binary as the destination. For example, decimal 25 converts to binary 11001.'},
    {q:'Why does 0.1 in decimal repeat in binary?',a:'A fraction has a finite binary representation only when its reduced denominator is a power of two. Decimal 0.1 is 1/10, whose denominator contains a factor of five, so its binary expansion repeats.'},
    {q:'Can I convert negative binary numbers?',a:'Yes. A leading minus sign represents a negative value, so binary -101 converts to decimal -5. The converter does not interpret a fixed-width bit pattern as two’s complement.'},
    {q:'Does a long binary result lose accuracy?',a:'Whole numbers convert exactly within the input limit. Recurring patterns detected within 32 fractional digits are displayed in parentheses. If no complete pattern is found within that limit, the expansion is explicitly marked as truncated.'}
  ],
  keywords: {
    primary: 'binary to decimal converter',
    secondary: ['binary converter','how to convert binary to decimal','decimal to binary converter','binary to decimal calculator','base 2 to base 10','binary fraction to decimal','binary to decimal conversion'],
    evidence: 'Public search result review on 30 December 2026 confirmed separate conversion and educational intent in the exact-match headings and worked examples on RapidTables, ConvertBinary, Inch Calculator and GigaCalculator. Stanford’s public Binary / Decimal Converter also supports the two-direction numeric intent. Semrush public competitor report for US September 2026 estimates 1,220,000 monthly searches for binary converter and 14,800 for binary to decimal; retain the more precise primary intent because the broader phrase may also refer to text conversion. Estimates, not exact Google counts. Mathematical reference: https://web.stanford.edu/~cgregg/107-Reader/float/convert.html'
  }
};
