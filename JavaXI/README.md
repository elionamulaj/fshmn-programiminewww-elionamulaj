# Java XI — Katalogu i parë me React

## Realizimi
Projekti përdor Vite me React dhe JavaScript. App ruan kërkimin me useState dhe filtron aktivitetet gjatë renderimit. FilterBar merr vlerën dhe funksionin e ndryshimit përmes props. ActivityCard merr objektin activity dhe shfaq titullin, kategorinë, çmimin dhe vendet e lira. Lista përdor key={activity.id}. Shfaqet numri i rezultateve dhe mesazhi kur lista është bosh. Nuk përdoren querySelector, innerHTML ose manipulime manuale të DOM-it në komponentë.

## Hapja
Nevojitet Node.js 20.19+ (në serinë 20) ose 22.12+.
Nga folderi JavaXI:

```sh
npm ci
npm run dev
```

Hap adresën që shfaq Vite. Për build: `npm run build`.

## Testet
| Hyrja | Rezultati i pritur | Rezultati i marrë |
|---|---|---|
| Kërkim bosh | 8 karta | 8 objekte nga filtri |
| POSTER | 1 kartë | 1 objekt nga filtri |
| zzzz | 0 karta dhe mesazh bosh | 0 objekte nga filtri |
| POSTER me hapësira | 1 kartë | 1 objekt nga filtri |
| Ndrysho price të aktivitetit 1 në data.js | Çmimi i kartës ndryshon pas renderimit | Për t'u verifikuar në shfletues |

Logjika e filtrimit u kontrollua me Node.js. Instalimi i varësive nuk u realizua në mjedisin e testimit për shkak të mungesës së paketave në cache; build dhe testet vizuale mbeten për t'u kryer lokalisht.

## Reflektimi
Fleta nuk përmban pyetje të veçantë reflektimi. Reflektim mbi konceptet: useState ruan vlerën e kërkimit dhe shkakton renderim kur ajo ndryshon. Props mundësojnë ripërdorimin e komponentëve pa përsëritur kodin. key identifikon secilin aktivitet në listë. Lista e filtruar llogaritet nga të dhënat dhe kërkimi, prandaj nuk ka nevojë për state shtesë ose ndryshim manual të DOM-it.

## AI dhe burimet
Pikënisja dhe të dhënat: materiali i javës XI i ofruar në detyrë. ChatGPT u përdor për implementimin e komponentëve, dokumentimin dhe kontrollin e logjikës së filtrimit.
