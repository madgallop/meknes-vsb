# Meknes VSB: source archive

Primary and secondary material for the investigation, kept in the original language
with English alongside, and linked by `id` to the sites in `../data/sites_attributes.csv`.

```
archive/
  sources.csv   every source: who, when, language, type, link or file, sites, reliability
  quotes.csv    quotes: original language + English, speaker, speaker type, page, use
  media.csv     maps, imagery, video, photos: credit, rights, georeferenceable?, status
  media/        files we already have (maps rendered from the PDFs, screenshots)
```

## How the tables connect

- `quotes.source_id` and `media.source_id` → `sources.id`
- `sites` columns (semicolon-separated) → `id` in `../data/sites_attributes.csv`
- On the website, filter quotes and media by site to fill each slide.

## Conventions

- **Original first.** `original` holds the quote exactly as published (French, Arabic or
  Darija). `english` is a translation. Rows marked "TO ADD from original" contain your
  machine translation only: paste the original text before quoting it anywhere.
- **Speaker type** lets you balance voices on each slide: `official`, `scholar`,
  `journalist`, `resident`, `opinion`, `other`.
- **Status** says what still needs doing: `verified`, `to verify`, `link only`, `to capture`.
- **Dates marked TBC**: most Aujourd'hui le Maroc pages don't show a date in search results.
  Open the page and record the publication date before citing it.
- **Crime and security framing** in the press (MeknesPress, Assahraa, Fes News) is useful as
  evidence of how the state and media talk about these neighborhoods, not as evidence of crime.

## Rights

- Maps rendered from Mechkouri et al. (2011) and Agudal (2025) are for research use: cite them,
  and ask the authors before publishing them on the website, or redraw them.
- Press quotes from websites are kept short (one short quote per article). Read the full
  article at the link.
- Videos and press photos: link or embed only. Don't rehost without permission.
- Google Earth screenshots: credit the imagery provider shown for each date.
- CORONA imagery: public domain.

## Still to find

- Source report for the Mazila 2005/2006 image pair (M005).
- Publication dates for the Aujourd'hui le Maroc articles (S011-S018).
- Hanbali's thesis on Marjane (S040) and the Agence Urbaine note (S035).
- Resettlement sites added by the post-2011 contract amendment (S020 mentions them, unnamed).
- Ground-level photos of Nzala Raddaya with permission to reuse.
