# Nepali BS / AD converter: data and verification
- Implementation: src/lib/nepali-calendar.mjs, tests/nepali-calendar.test.mjs, /tools/calendars/nepali-date-converter/.
- Dataset: MIT-licensed [subeshb1/Nepali-Date, published package v3.4.2](https://www.npmjs.com/package/nepali-date-converter/v/3.4.2). Exact Git revision f14e039965ec50ebe0a5954b5eff006957238b9e; [month table](https://github.com/subeshb1/Nepali-Date/blob/f14e039965ec50ebe0a5954b5eff006957238b9e/src/date-config.ts), [Gregorian day-count anchor](https://github.com/subeshb1/Nepali-Date/blob/f14e039965ec50ebe0a5954b5eff006957238b9e/src/nepali-date-helper.ts), [MIT license](https://github.com/subeshb1/Nepali-Date/blob/f14e039965ec50ebe0a5954b5eff006957238b9e/LICENSE). Complete notice preserved in module and public/licenses/nepali-date-converter.txt.
- The source extends to BS 2090, but this tool deliberately bounds BS 2000-2083 inclusive (AD 1943-04-14 through 2027-04-13). 2083 is the last annual schedule confirmed in available Nepal government material; later projected dates are not presented. Earlier years are library data, not individually certified government records.
- The converter uses an independently implemented integer-day offset and year/month search against the year-specific month lengths. Month boundaries are irregular and there is no fixed 56/57-year arithmetic conversion. Gregorian validation uses UTC date roundtrip. No web requests at runtime.
- Cross-checked specific dates against dated government sources, without reproducing their holiday listings:
  - National Statistics Office https://microdata.nsonepal.gov.np/index.php/catalog/15 : 2009-02-15 BS -> 1952-05-28; 2011-02-15 -> 1954-05-28.
  - Law Commission https://giwmscdnone.gov.np/media/app/public/275/posts/1721032257_59.pdf : 2065-02-15 -> 2008-05-28.
  - Ministry of Foreign Affairs https://mofa.gov.np/content/211/post-earthquake-relief--rehabilitation-and-reconstruction-measures-government/ : 2072-01-12 -> 2015-04-25.
  - Nepal Law Commission, Constitution Article 307 https://giwmscdnone.gov.np/media/files/Constitution%20of%20Nepal%20(2nd%20amd.%20English)_xf33zb3.pdf#page=184 : 2072-06-03 -> 2015-09-20.
  - Embassy Tokyo https://jp.nepalembassy.gov.np/content/11/public-holidays-determined-by-nepal-embassy-tokyo/ : 2082 New Year, constitution day, 2082-09-17 and 2082-11-11.
  - Nepal Embassy Cairo https://eg.nepalembassy.gov.np/pages/holidays/ , Brasilia https://br.nepalembassy.gov.np/content/9/public-holidays-for-2083-b-s-/ , Canberra https://au.nepalembassy.gov.np/pages/19/ : 2083 annual range and anchor samples across year.
- These spot checks support date mapping but do not establish official certification for every historical date. For government documents, verify with relevant authorities or the applicable annual Nepali calendar.
- Tests: source endpoints, official cross-checks, strict invalid/out-of-range and irregular month validation, and exhaustive roundtrip of all supported civil dates.

