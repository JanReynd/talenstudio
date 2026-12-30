# Talenstudio

Werkplek voor de lessen Nederlands en Engels, Mariagaarde secundair.
Adres: https://janreynd.github.io/talenstudio/

**Deze repository is openbaar.** Zet er nooit klaslijsten, punten, back-ups of verbetersleutels in.

## Een tegel toevoegen of wijzigen

1. Open `public/apps.json` op GitHub en klik op het potlood.
2. Kopieer een bestaande tegel, bijvoorbeeld:

   ```json
   {
     "id": "engels-5da",
     "title": "English 5DA",
     "description": "Open the student portal for both semesters.",
     "category": "Lesmateriaal",
     "subject": "en",
     "year": "5DA",
     "target": { "kind": "link", "url": "https://janreynd.github.io/Engels5DA/", "newTab": true },
     "art": "grammar",
     "color": "#ffd9ed",
     "tags": []
   }
   ```

   Zet een komma tussen twee tegels, maar niet na de laatste.
3. Klik op **Commit changes**. Na enkele minuten staat de wijziging online.

| Veld | Mogelijke waarden |
| --- | --- |
| `id` | Uniek; kleine letters, cijfers en streepjes |
| `category` | Een naam uit `categories`, bovenaan het bestand |
| `subject` | `all`, `nl` of `en` |
| `year` | `all` of een jaar uit `years` |
| `art` | Een bestandsnaam uit `src/assets/art`, zonder `.svg` |
| `color` | Een kleurcode zoals `#d9d4ff` |

## Als er iets misgaat

Elke wijziging wordt eerst getest. Bij een fout blijft de vorige versie online. Open het tabblad **Actions** en klik op de regel met het rode kruis om te zien wat er misliep.

## Voor wie aan de code werkt

Node.js 22 of nieuwer.

```
npm ci
npm run dev          # lokaal bekijken
npm run lint && npm run typecheck && npm test
npm run build && npx playwright install chromium && npm run test:e2e
```
