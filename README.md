# Data utifrån: DOM, unknown och type guards

Code-along i tre delar. Allt som kommer utifrån, från HTML-sidan eller från ett API, kan se annorlunda ut än koden tror. Vi låter TypeScript tvinga oss att kontrollera det, och gör kontrollen på **ett** ställe: gränsen mellan omvärlden och resten av appen.

## Kom igång

```bash
npm install
npm run dev
```

Öppna adressen som Vite skriver ut och ha DevTools (F12) öppet. Datan ligger i `public/products.json`, och `public/products-trasig.json` är samma meny med fel i.

Varje fil i `src` har numrerade steg och `TODO`. Gör dem i ordning, och **gissa innan du kör**. Avkommentera delarna en i taget i `src/main.ts`.

`npm run check` kör `tsc`, ESLint och Prettier.

## Del 1: Typa DOM:en

`src/1-dom.ts`

1. `querySelector` ger `Element | null`.
2. Kolla `null` en gång och kasta ett tydligt fel.
3. Med en tagg vet TypeScript elementtypen.
4. Med ett id vet den inte. `instanceof` mot `querySelector<T>()`.
5. Rendera en produkt.
6. Events: `submit`, `value` och `valueAsNumber`.

## Del 2: unknown och type guards

`src/2-data.ts`

1. `fetchJson` som returnerar `Promise<unknown>`.
2. Type guards: `isRecord` och `isProduct`.
3. Gränsen: `parseProducts(data: unknown): Product[]`.
4. Hämta, kontrollera och visa. Vad händer med den trasiga filen?

## Del 3: Zod

`src/3-zod.ts`

Samma kontroll med ett schema, `z.infer` och `safeParse`. Vad vinner du, och vad kostar det?

## Begrepp

| Begrepp      | Betyder                                                                                          |
| ------------ | ------------------------------------------------------------------------------------------------ |
| `unknown`    | Vad som helst. Du måste kontrollera värdet innan du får använda det                              |
| `any`        | Vad som helst, och TypeScript slutar kontrollera                                                 |
| Type guard   | En funktion med returtypen `value is T`. Returnerar den `true` vet TypeScript att värdet är `T`  |
| `instanceof` | Kontrollerar medan koden körs om ett objekt är av en viss klass, till exempel `HTMLInputElement` |
| Gränslager   | Det enda stället där data utifrån kontrolleras och blir typad                                    |
| Schema       | Zods beskrivning av hur datan ska se ut, som också kan bli en typ                                |

## Uppsättning

Projektet skapades med `npm create vite@latest -- --template vanilla-ts`. TypeScript är nedgraderat till `~6.0.3`, eftersom `typescript-eslint` ännu inte stöder TypeScript 7. Zod är installerat med `npm install zod`.
