# Java XI – Katalogu i parë me React

## Çka është realizuar
Një katalog i vogël me tetë aktivitete, i ndërtuar me Vite dhe React.

- `App` mban tekstin e kërkimit me `useState` dhe e filtron listën gjatë render-it.
- `FilterBar` është inputi i kontrolluar; vlerën dhe funksionin i merr përmes props.
- `ActivityCard` shfaq një aktivitet të marrë përmes props.
- Kartat përdorin `key={activity.id}`.
- Shfaqet numri i rezultateve dhe një mesazh kur nuk gjendet asgjë.
- Nuk përdoret `querySelector`, `innerHTML` apo ndryshim manual i DOM-it në komponentë.

## Si hapet
Duhet Node 20.19+ ose 22.12+. Brenda folderit `JavaXI/`:

```sh
npm install
npm run dev
```

Pastaj hapet URL-ja që tregon Vite. Për build: `npm run build`.

## Testet

| Hyrja | Rezultati i pritur | Rezultati i marrë |
|---|---|---|
| Hapja e faqes | 8 karta | 8 karta, "Rezultate: 8" |
| Kërkimi `POSTER` | 1 kartë | 1 kartë, "Rezultate: 1" |
| Kërkimi `zzzz` | gjendja bosh | 0 karta, "Nuk u gjet asnjë aktivitet." |
| Fshirja e kërkimit | 8 karta | 8 karta |
| Ndryshimi i titullit të parë në `data.js` | ndryshon karta e parë | karta shfaqi titullin e ri |

## Reflektimi
_(Shkruaje këtu përgjigjen tënde për pyetjen e reflektimit.)_

## Deklarimi i AI / burimeve
Për këtë detyrë kam përdorur Claude (Anthropic): ka shkruar komponentët, README-në dhe ka ekzekutuar testet mbi bazën e projektit fillestar të dhënë për javën.
