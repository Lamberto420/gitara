// Piosenki wbudowane – ścieżka od najłatwiejszej. WYŁĄCZNIE domena publiczna (ADR 0001):
// piosenki ludowe i utwory, których autorzy zmarli ponad 70 lat temu. Tekst dodajemy tylko tam,
// gdzie on też jest ludowy – polskie przekłady bywają chronione, więc wtedy sama melodia.
// Zapis nut: patrz `SongSource` w song.ts (wysokość zapisu, nie brzmienia).
// Id piosenek są stałe – zapisują się z nimi korony.
import { parseSong, type Song, type SongSource } from './song'

const SOURCES: readonly SongSource[] = [
  {
    id: 'mary-lamb',
    title: 'Mary Had a Little Lamb',
    origin: 'amerykańska piosenka dziecięca, 1830',
    meter: [4, 4],
    bpm: 100,
    phrases: [
      { notes: 'E5 D5 C5 D5 | E5 E5 E5/2 |' },
      { notes: 'D5 D5 D5/2 | E5 G5 G5/2 |' },
      { notes: 'E5 D5 C5 D5 | E5 E5 E5 E5 |' },
      { notes: 'D5 D5 E5 D5 | C5/1' },
    ],
  },
  {
    id: 'alle-meine-entchen',
    title: 'Alle meine Entchen',
    origin: 'niemiecka piosenka ludowa, XIX w.',
    meter: [4, 4],
    bpm: 100,
    phrases: [
      { notes: 'C4 D4 E4 F4 | G4/2 G4/2 |' },
      { notes: 'A4 A4 A4 A4 | G4/1 |' },
      { notes: 'A4 A4 A4 A4 | G4/1 |' },
      { notes: 'F4 F4 F4 F4 | E4/2 E4/2 |' },
      { notes: 'D4 D4 D4 D4 | C4/1' },
    ],
  },
  {
    id: 'twinkle',
    title: 'Twinkle, Twinkle, Little Star',
    origin: 'francuska melodia ludowa „Ah, vous dirai-je, maman”, XVIII w.',
    meter: [4, 4],
    bpm: 100,
    phrases: [
      { notes: 'G4 G4 D5 D5 | E5 E5 D5/2 |' },
      { notes: 'C5 C5 H4 H4 | A4 A4 G4/2 |' },
      { notes: 'D5 D5 C5 C5 | H4 H4 A4/2 |' },
      { notes: 'D5 D5 C5 C5 | H4 H4 A4/2 |' },
      { notes: 'G4 G4 D5 D5 | E5 E5 D5/2 |' },
      { notes: 'C5 C5 H4 H4 | A4 A4 G4/2' },
    ],
  },
  {
    id: 'ode-to-joy',
    title: 'Oda do radości',
    origin: 'L. van Beethoven (zm. 1827), IX Symfonia – temat',
    meter: [4, 4],
    bpm: 90,
    phrases: [
      { notes: 'E5 E5 F5 G5 | G5 F5 E5 D5 |' },
      { notes: 'C5 C5 D5 E5 | E5/4. D5/8 D5/2 |' },
      { notes: 'E5 E5 F5 G5 | G5 F5 E5 D5 |' },
      { notes: 'C5 C5 D5 E5 | D5/4. C5/8 C5/2' },
    ],
  },
  {
    id: 'panie-janie',
    title: 'Panie Janie',
    origin: 'francuska piosenka ludowa „Frère Jacques”, polski tekst ludowy',
    meter: [4, 4],
    bpm: 100,
    phrases: [
      { notes: 'G4 A4 H4 G4 | G4 A4 H4 G4 |', lyrics: 'Pa-nie Ja-nie, pa-nie Ja-nie,' },
      { notes: 'H4 C5 D5/2 | H4 C5 D5/2 |', lyrics: 'ra-no wstań, ra-no wstań,' },
      {
        notes: 'D5/8 E5/8 D5/8 C5/8 H4 G4 | D5/8 E5/8 D5/8 C5/8 H4 G4 |',
        lyrics: 'wszyst-kie dzwo-ny bi-ją, wszyst-kie dzwo-ny bi-ją,',
      },
      { notes: 'G4 D4 G4/2 | G4 D4 G4/2', lyrics: 'bim, bam, bom, bim, bam, bom.' },
    ],
  },
  {
    id: 'jingle-bells',
    title: 'Jingle Bells',
    origin: 'J. L. Pierpont (zm. 1893) – refren',
    meter: [4, 4],
    bpm: 110,
    phrases: [
      { notes: 'E5 E5 E5/2 | E5 E5 E5/2 | E5 G5 C5/4. D5/8 | E5/1 |' },
      { notes: 'F5 F5 F5/4. F5/8 | F5 E5 E5 E5/8 E5/8 | E5 D5 D5 E5 | D5/2 G5/2 |' },
      { notes: 'E5 E5 E5/2 | E5 E5 E5/2 | E5 G5 C5/4. D5/8 | E5/1 |' },
      { notes: 'F5 F5 F5 F5 | F5 E5 E5 E5/8 E5/8 | G5 G5 F5 D5 | C5/1' },
    ],
  },
  {
    id: 'happy-birthday',
    title: 'Happy Birthday',
    origin: 'M. i P. Hill (zm. 1916 i 1946) – „Good Morning to All”',
    meter: [3, 4],
    bpm: 100,
    phrases: [
      // Każda fraza zaczyna się przedtaktem („Hap-py”).
      { notes: 'G4/8. G4/16 | A4 G4 C5 | H4/2' },
      { notes: 'G4/8. G4/16 | A4 G4 D5 | C5/2' },
      { notes: 'G4/8. G4/16 | G5 E5 C5 | H4 A4' },
      { notes: 'F5/8. F5/16 | E5 C5 D5 | C5/2.' },
    ],
  },
  {
    id: 'silent-night',
    title: 'Cicha noc',
    origin: 'F. X. Gruber (zm. 1863), kolęda',
    meter: [6, 8],
    bpm: 100,
    phrases: [
      { notes: 'G4/4. A4/8 G4 | E4/2. | G4/4. A4/8 G4 | E4/2. |' },
      { notes: 'D5/2 D5 | H4/2. | C5/2 C5 | G4/2. |' },
      { notes: 'A4/2 A4 | C5/4. H4/8 A4 | G4/4. A4/8 G4 | E4/2. |' },
      { notes: 'A4/2 A4 | C5/4. H4/8 A4 | G4/4. A4/8 G4 | E4/2. |' },
      { notes: 'D5/2 D5 | F5/4. D5/8 H4 | C5/2. | E5/2. |' },
      { notes: 'C5/4. G4/8 E4 | G4/4. F4/8 D4 | C4/2.' },
    ],
  },
]

export const SONGS: readonly Song[] = SOURCES.map(parseSong)

// Kolędy – osobna półka bez kłódek (okazjonalnie, więc nie blokujemy ich ścieżką). Polskie kolędy
// ludowe: melodia i tekst anonimowe, nuty wg „Najstarszych polskich kolęd z nutami” (1940).
// Przeniesione do C-dur/G-dur – w I pozycji zapisujemy tylko krzyżyki, a oryginały bywają w F/B/Es.
const CAROL_BOOK = 'nuty: „Najstarsze polskie kolędy z nutami”, 1940'

const CAROL_SOURCES: readonly SongSource[] = [
  {
    id: 'lulajze-jezuniu',
    title: 'Lulajże, Jezuniu',
    origin: `polska kolęda ludowa, tekst z 1705 r.; ${CAROL_BOOK}`,
    meter: [3, 4],
    bpm: 80,
    phrases: [
      { notes: 'E4 E4 E4 | F4 F4/4. E4/8 | D4 D4 D4 | F4 E4 R |', lyrics: 'Lu-laj-że, Je-zu-niu, mo-ja pe-reł-ko,' },
      { notes: 'C4 C4 C4 | D4 D4/4. C4/8 | H3 A3 H3 | D4 C4 R |', lyrics: 'lu-laj, u-lu-bio-ne me pie-ści-deł-ko.' },
      { notes: 'G4 G4 G4 | A4 A4/4. G4/8 | F4 F4 A4 | A4 G4 R |', lyrics: 'Lu-laj-że, Je-zu-niu, lu-laj-że, lu-laj,' },
      { notes: 'E4 E4 E4 | F4 F4/4. E4/8 | D4 G4/4. F4/8 | F4 E4', lyrics: 'a ty go, Ma-tu-lu, w~pła-czu u-tu-laj.' },
    ],
  },
  {
    id: 'gdy-sie-chrystus-rodzi',
    title: 'Gdy się Chrystus rodzi',
    origin: `polska kolęda ludowa, tekst z 1843 r. (Mioduszewski); ${CAROL_BOOK}`,
    meter: [4, 4],
    bpm: 90,
    phrases: [
      {
        notes: 'G4 E4 C5/4. A4/8 | A4/2 G4 R | E4 E4 F4/4. D4/8 | D4/2 C4 R |',
        lyrics: 'Gdy się Chry-stus ro-dzi i na świat przy-cho-dzi,',
      },
      {
        notes: 'G4 E4 C5/4. A4/8 | A4/2 G4 R | E4 E4 F4/4. D4/8 | D4/2 C4 R |',
        lyrics: 'ciem-na noc w~ja-sno-ści pro-mie-ni-stej bro-dzi.',
      },
      {
        notes: 'D4 D4 F4 D4 | E4 E4 G4 E4 | D4 D4 F4 D4 | E4 E4 G4 E4 |',
        lyrics: 'A-nio-ło-wie się ra-du-ją, pod nie-bio-sa wy-śpie-wu-ją:',
      },
      {
        notes: 'G4/4. G4/8 G4/2 | A4/4. A4/8 A4/2 | H4/4. H4/8 H4/2 | A4 G4 A4 F4 | E4/2 D4/2 | C4/2.',
        lyrics: 'Glo-ri-a, glo-ri-a, glo-ri-a in ex-cel-sis De- _ o!',
      },
    ],
  },
  {
    id: 'przybiezeli-do-betlejem',
    title: 'Przybieżeli do Betlejem',
    origin: `polska kolęda ludowa, tekst z 1631 r. (Żabczyc); ${CAROL_BOOK}`,
    meter: [2, 4],
    bpm: 90,
    phrases: [
      { notes: 'C4/8 H3/8 C4/8 D4/8 | E4/8 D4/8 E4/8 F4/8 | G4 A4 | G4/2 |', lyrics: 'Przy-bie-że-li do Bet-le-jem pa-ste-rze,' },
      { notes: 'C4/8 H3/8 C4/8 D4/8 | E4/8 D4/8 E4/8 F4/8 | G4 A4 | G4/2 |', lyrics: 'gra-jąc skocz-no Dzie-cią-tecz-ku na li-rze.' },
      {
        notes: 'C5 G4/8 G4/8 | A4/8 G4/8 F4/8 E4/8 | F4 F4/8 F4/8 | G4/8 F4/8 E4/8 D4/8 |',
        lyrics: 'Chwa-ła na wy-so-ko-ści, chwa-ła na wy-so-ko-ści,',
      },
      { notes: 'E4 F4 | G4/2 | E4 D4 | C4/2', lyrics: 'a po-kój na zie-mi.' },
    ],
  },
  {
    id: 'dzisiaj-w-betlejem',
    title: 'Dzisiaj w Betlejem',
    origin: `polska kolęda ludowa, tekst z 1878 r. (Siedlecki); ${CAROL_BOOK}`,
    meter: [3, 4],
    bpm: 100,
    phrases: [
      {
        notes: 'G4 G4/8 D4/8 G4/8 A4/8 | H4 H4/8 A4/8 H4/8 C5/8 | D5/8 E5/8 D5 C5 | H4 A4 R |',
        lyrics: 'Dzi-siaj w~Bet-le-jem, dzi-siaj w~Bet-le-jem we-so-ła no-wi-na,',
      },
      {
        notes: 'G4 G4/8 D4/8 G4/8 A4/8 | H4 H4/8 A4/8 H4/8 C5/8 | D5/8 E5/8 D5 C5 | H4 A4 R |',
        lyrics: 'że Pan-na czy-sta, że Pan-na czy-sta po-ro-dzi-ła Sy-na.',
      },
      {
        notes: 'D5 D5/8 C5/8 H4/8 A4/8 | G4 G4/8 D4/8 G4/8 H4/8 | D5 D5/8 C5/8 H4/8 A4/8 | G4 G4/8 D4/8 G4/8 H4/8 |',
        lyrics: 'Chry-stus się ro-dzi, nas o-swo-bo-dzi, A-nie-li gra-ją, kró-le wi-ta-ją,',
      },
      {
        notes: 'C5/8 E5/8 D5/8 C5/8 H4/8 C5/8 | C5/8 E5/8 D5/8 C5/8 H4/8 C5/8 | D5/8 D5/8 E5 D5 | C5 H4 A4 | G4/2',
        lyrics: 'pa-ste-rze śpie-wa-ją, by-dlę-ta klę-ka-ją, cu-da, cu-da o-gła-sza-ją.',
      },
    ],
  },
  {
    id: 'wsrod-nocnej-ciszy',
    title: 'Wśród nocnej ciszy',
    origin: `polska kolęda ludowa, tekst z 1853 r. (Mioduszewski); ${CAROL_BOOK}`,
    meter: [2, 4],
    bpm: 80,
    phrases: [
      { notes: 'C5 D5/8 H4/8 | C5 G4 | E5/8 E5/8 F5/8 D5/8 | E5 R |', lyrics: 'Wśród noc-nej ci-szy głos się roz-cho-dzi:' },
      { notes: 'C5 D5/8 H4/8 | C5 G4 | E5/8 E5/8 F5/8 D5/8 | E5 R |', lyrics: 'wstań-cie, pa-ste-rze, Bóg się wam ro-dzi!' },
      {
        notes: 'C5/8 E5/8 C5/8 E5/8 | F5/8. D5/16 H4/8 G4/8 | C5/8 E5/8 C5/8 E5/8 | F5/8. D5/16 H4/8 G4/8 |',
        lyrics: 'Czym prę-dzej się wy-bie-raj-cie, do Bet-le-jem po-spie-szaj-cie',
      },
      { notes: 'C5/8 C5/8 D5/8 D5/8 | C5', lyrics: 'przy-wi-tać Pa-na.' },
    ],
  },
]

const NEW_CAROLS: readonly Song[] = CAROL_SOURCES.map(parseSong)

/**
 * Półka „🎄 Kolędy” od najłatwiejszej. „Cicha noc” jest też na ścieżce – to ta sama piosenka
 * (to samo id), więc korona zdobyta na jednej półce widać na obu.
 */
export const CAROLS: readonly Song[] = [...NEW_CAROLS, SONGS.find((s) => s.id === 'silent-night')!]

/** Wszystkie wbudowane piosenki (każda raz) – do wyszukania po id, np. w świętowaniu korony. */
export const ALL_SONGS: readonly Song[] = [...SONGS, ...NEW_CAROLS]

export const findSong = (id: string): Song | undefined => ALL_SONGS.find((s) => s.id === id)

/** Grudzień i styczeń – wtedy półka kolęd stoi nad ścieżką (`day` = „RRRR-MM-DD”). */
export function isCarolSeason(day: string): boolean {
  const month = day.slice(5, 7)
  return month === '12' || month === '01'
}
