export const categories = [
  {
    "id": "roman-numerals",
    "title": "Roman numerals",
    "icon": "XIV",
    "tag": "5 working tools",
    "summary": "Convert Roman numbers to decimal notation and learn the rules behind I, V, X, L, C, D and M.",
    "example": "49 = XLIX",
    "intro": "Roman numerals appear on clocks, chapter headings, buildings and dates. The familiar seven letters represent values rather than place positions. Use the two-way converter for a single value, the calculator for arithmetic, the date converter for dates and the chart for reference. Preview number and date inscriptions with the tattoo and font tool.",
    "examples": [
      [
        "44",
        "XLIV",
        "40 + 4"
      ],
      [
        "99",
        "XCIX",
        "90 + 9"
      ],
      [
        "2026",
        "MMXXVI",
        "2,000 + 20 + 6"
      ]
    ],
    "tip": "On a tattoo or engraving, check the order of day, month and year before converting each part. Roman notation does not remove the ambiguity of a numeric date.",
    "tools": [
      {
        "name": "Roman Numeral Converter",
        "desc": "Convert integers 1–3,999 to Roman numerals and back.",
        "href": "/tools/roman-numerals/roman-numeral-converter/"
      },
      {
        "name": "Roman Numeral Calculator",
        "desc": "Add, subtract, multiply and divide Roman or decimal values.",
        "href": "/tools/roman-numerals/roman-numeral-calculator/"
      },
      {
        "name": "Roman Numeral Date Converter",
        "desc": "Convert a Gregorian calendar date into Roman numerals with explicit date order.",
        "href": "/tools/roman-numerals/roman-numeral-date-converter/"
      },
      {
        "name": "Roman Numeral Chart",
        "desc": "Browse standard and extended Roman values or generate ranges up to 1,000,000.",
        "href": "/tools/roman-numerals/roman-numeral-chart/"
      },
      {
        "name": "Roman Numeral Tattoo & Font Preview",
        "desc": "Preview number or date inscriptions in system typefaces and extended Roman notation.",
        "href": "/tools/roman-numerals/roman-numeral-tattoo-font-preview/"
      }
    ]
  },
  {
    "id": "calendars",
    "title": "Date & calendar converters",
    "icon": "06/12",
    "tag": "Guide · tools planned",
    "summary": "Distinguish calendar dates, day counts and regional calendars before converting.",
    "example": "2026-12-30",
    "intro": "A date converter needs to know two things: the calendar you started with and the calendar you want to use. Changing 30/12/2026 to 2026-12-30 is a formatting change, not a calendar conversion. The Gregorian, Julian, Hebrew, Hijri and Nepali Bikram Sambat calendars use different rules.",
    "examples": [
      [
        "30 December 2026",
        "2026-12-30",
        "ISO-style Gregorian date"
      ],
      [
        "01/02/2027",
        "Ambiguous",
        "Day/month order matters"
      ],
      [
        "Gregorian / Julian",
        "Calendar conversion",
        "Different calendar rules"
      ]
    ],
    "tip": "The term Julian date can mean the Julian calendar, Julian day number, or an ordinal day in the year. A useful Julian date converter must identify which convention it uses. Hijri calendars can vary by calculation method or local moon sighting; Nepali BS conversions require reliable dated lookup data.",
    "tools": [
      {
        "name": "Gregorian / Julian Date Converter",
        "desc": "Distinguish calendar conversion from Julian day numbers."
      },
      {
        "name": "Hebrew Date Converter",
        "desc": "Convert with stated assumptions about the calendar date."
      },
      {
        "name": "Hijri to Gregorian Converter",
        "desc": "State the calculation method and date-range limits."
      },
      {
        "name": "Nepali Date Converter (BS / AD)",
        "desc": "Use verified Bikram Sambat date tables."
      }
    ]
  },
  {
    "id": "number-words",
    "title": "Numbers in words",
    "icon": "123",
    "tag": "Guide · tools planned",
    "summary": "Write digits and monetary amounts in words, including lakh, crore, million and billion.",
    "example": "100,000 = one lakh",
    "intro": "Writing a number in words can prevent mistakes on cheques, invoices and forms. The grouping system matters: 100,000 is one hundred thousand in international English and one lakh in South Asian numbering. Both describe the same amount.",
    "examples": [
      [
        "100,000",
        "One lakh",
        "South Asian system"
      ],
      [
        "1,000,000",
        "One million",
        "International system"
      ],
      [
        "10,000,000",
        "One crore",
        "Equivalent to ten million"
      ]
    ],
    "tip": "When writing currency amounts, specify the currency and its minor unit instead of treating every decimal as cents. Check the form's requirements for wording, capitalisation and the word 'only'.",
    "tools": [
      {
        "name": "Number to Words Converter",
        "desc": "Spell out a whole number in a selected counting system."
      },
      {
        "name": "Words to Number Converter",
        "desc": "Read written numbers back into digits."
      },
      {
        "name": "Amount in Words",
        "desc": "Format numeric currency amounts for documents."
      },
      {
        "name": "Million to Lakh / Crore Converter",
        "desc": "Convert Indian and international number scales."
      }
    ]
  },
  {
    "id": "number-systems",
    "title": "Number system converters",
    "icon": "1010",
    "tag": "Guide · tools planned",
    "summary": "Understand binary, decimal, hexadecimal and octal notation with place-value examples.",
    "example": "1010₂ = 10₁₀",
    "intro": "A written number depends on its base. In base two, the digits are 0 and 1. In base sixteen, the letters A through F represent values 10 through 15. Converting changes the representation, not the numeric value.",
    "examples": [
      [
        "Binary 1010",
        "Decimal 10",
        "8 + 2"
      ],
      [
        "Hexadecimal FF",
        "Decimal 255",
        "15 × 16 + 15"
      ],
      [
        "Octal 17",
        "Decimal 15",
        "1 × 8 + 7"
      ]
    ],
    "tip": "Leading zeroes may matter when a value represents a byte, identifier or bit field. Keep the requested output width and decide whether a number is signed before using binary results in software.",
    "tools": [
      {
        "name": "Binary to Decimal Converter",
        "desc": "Convert base-two and base-ten representations."
      },
      {
        "name": "Decimal to Hexadecimal Converter",
        "desc": "Work with hexadecimal values and decimal numbers."
      },
      {
        "name": "Octal Converter",
        "desc": "Convert base-eight representations."
      },
      {
        "name": "Base Converter",
        "desc": "Select a source and destination base."
      }
    ]
  },
  {
    "id": "date-time",
    "title": "Date & time tools",
    "icon": "12:00",
    "tag": "Guide · tools planned",
    "summary": "Understand date duration, business days, Unix timestamps and time zone conversions.",
    "example": "12:00 UTC = 17:30 IST",
    "intro": "A date and time can describe a local clock reading or an exact instant. A time zone converter needs a date as well as a place, because daylight saving rules can change the offset between cities. A date difference calculator also needs a clear choice about whether to include start and end days.",
    "examples": [
      [
        "12:00 UTC",
        "17:30 India",
        "UTC+05:30"
      ],
      [
        "Unix timestamp 0",
        "1970-01-01 00:00 UTC",
        "Epoch reference"
      ],
      [
        "1 Jan → 2 Jan",
        "1 elapsed day",
        "2 days if both endpoints count"
      ]
    ],
    "tip": "Business-day calculations depend on a workweek and any relevant holidays. For deadlines, check the applicable calendar instead of assuming every Saturday and Sunday is excluded.",
    "tools": [
      {
        "name": "Date Difference Calculator",
        "desc": "Count elapsed or inclusive calendar days."
      },
      {
        "name": "Business Days Calculator",
        "desc": "Count workdays with explicit exclusions."
      },
      {
        "name": "Time Zone Converter",
        "desc": "Use a date, location and daylight saving rules."
      },
      {
        "name": "Unix Timestamp Converter",
        "desc": "Convert between epoch values and date-time text."
      },
      {
        "name": "Week Number Calculator",
        "desc": "State the week-numbering convention."
      }
    ]
  }
] as const;
