# BRIEF: Rifa Bangkit Permana, folio

**Self-authored under explicit creative delegation.** The user asked for the site to be built with scroll-craft and did not answer an interview, so the decisions below are authored against the evidence in this repository (`src/data/*`, `public/*`) and labelled where they are assumptions.

## 1. Vibe in three to five words

**Tenang, jujur, teratur, muda.** A printed folio from a student who is already shipping, not a dark startup landing page.

References named for the mood, not for the layout: a school annual report, a risograph zine, a well-set CV, the quiet pages of a design annual.

Evidence: the existing portfolio is a dark violet/framer-motion template with picsum placeholders and an "Available for work" pill. Assumption: the person wants to be taken seriously as a builder, not to look like a SaaS product.

## 2. The scroll journey, section by section

1. **Judul.** The name at poster scale, a single line about building web from nothing, and one way to write.
2. **Orangnya.** Who this is: Depok, SMK TI Dwiguna, PKL, a small real photograph, plain facts.
3. **Karya.** Four built things, travelling sideways like sheets pulled across a table.
4. **Jejak.** Dated places and three real certificates. Claims become evidence.
5. **Alat.** The tools, listed honestly, with no invented skill percentages.
6. **Tutup.** The index of everything just read, one contact line, a full stop.

## 3. The energy curve

Calm open, a quiet second chapter, a long and louder third, a measured fourth, a short quiet fifth, a resolved close. The page is a folio: the loudest moment is the work moving, not a full-bleed video.

## 4. Feeling curve (one line per act)

| # | Act | Feeling | What on screen causes it |
|---|---|---|---|
| 1 | Judul | Curiosity | A name set like a book cover, planes of grid and ghost date moving at different rates behind it |
| 2 | Orangnya | Recognition | A small grayscale portrait, plain facts, and a sentence in the first person that admits he is still learning |
| 3 | Karya | Awe, controlled | A hard cut to ink, then four project sheets sliding past under the hand while the edge files each chapter |
| 4 | Jejak | Trust | Dated rows, a real PKL, three photographed certificates revealed by a wipe |
| 5 | Alat | Relief | A short list, no bars, no percentages, one heading assembling itself |
| 6 | Tutup | Resolve | The index of the visit, typeset like a colophon, with one underlined way to make contact |

**The peak.** Act 3. The sentence a visitor says to a friend: *"The work slides past like sheets on a table, and the page keeps filing each chapter into a tab on the edge."*

Act 2 is deliberately quieter than act 3. Its ending (portrait, facts) is authored silence before the hard cut, not dead scroll.

## 5. The one thing no site they have seen does

**The page files itself as you read.** Every chapter that is passed slides a labelled ink tab out of the right edge of the page. The tabs accumulate into a physical index, stay clickable, and the colophon prints the same index in full. On a phone the tabs become a five-segment edge strip because a 40px tab would eat the text column.

This is the signature move and the navigation: the page's chrome is a record of what has been read, not a menu that was there before the visit.

## 6. How far from premium-minimal

**Editorial**, not premium-minimal. Paper ground, ink, one burnt-orange accent, a serif display face and a sans text face, hard chapter cuts, no cards, no pills, no glow. Not brutalist and not maximalist: the person is young, but the work should read as considered.

## 7. One unbroken world, or distinct scenes?

**Distinct scenes.** The folio is four printed chapters with hard cuts between paper and ink grounds. No continuous camera, no drift interpolation.

## 8. What assets exist

Real: `public/profile.jpeg` (portrait), `public/cert-java.jpg`, `public/sertif5.png.jpeg`, `public/sertif4.png.jpeg` (certificates), the text in `src/data/*`. No usable project screenshots (`picsum.photos` placeholders), no footage, no brand kit, no generation key. So: no video, no invented product imagery, no fake dashboards. Project plates are typographic and carry only the real titles, descriptions and technologies.

## Grammar

**Chaptered editorial.** Why the other seven lost:

- **Filmic one-shot:** needs a full-bleed scrub film; there is no footage and no generation key, and the page needs a real index.
- **Live surface:** would require a working product surface; the work is not a live tool and painting one is banned.
- **Continuous world:** requires worldflight clips and a brief about travel; neither exists.
- **Typographic poster:** close, but it forbids media and cards, and this person has real documents worth showing.
- **Gallery / catalog:** the collection has no object imagery; labels without objects would be thin.
- **Split stage:** there is no two-sided argument to resolve.
- **Rhythmic cutlist:** bans pin and dwell and suits energy brands, not a reflective personal folio.
- **Chaptered editorial:** printed feature, folio chrome, hard grounds, media in its own column, type-led. Fits the evidence.

## Score

| # | Beat | Device family | Why this one |
|---|---|---|---|
| 1 | Judul | `parallax` (layered planes) | Depth before words: grid, ghost date, name, slab at different rates |
| 2 | Orangnya | `flow` + `in` | A document chapter; recognition, not spectacle |
| 3 | Karya | `pan` | Lateral travel reads as breadth; the four works are a range, not a hierarchy |
| 4 | Jejak | `reveal` | A wipe is a change of state: from claim to evidence |
| 5 | Alat | `kinetic` (in a flow act) | One heading assembles; the list itself stays still |
| 6 | Tutup | `flow` + `in` | A colophon resolves by stopping, not by fading |

Families: parallax, flow, pan, reveal, kinetic. Five, no repeat in a row. Two device families that require photography/video are absent because the assets are absent.

Length: six acts, approx. 10.5 viewport-heights. Not the 13.6-13.8 band. The peak (act 3) has the largest span by a visible margin.

## Tell-someone sentence

> It's the site where you scroll through a young developer's folio, the work slides past like sheets on a table, and every chapter files itself into a tab on the edge until the last page is a complete index.

## Fingerprint gate

Registry was empty at the start of this build (`scrollcraft/FINGERPRINTS.md` had no rows). Nothing to clear. The row is appended after verification.
