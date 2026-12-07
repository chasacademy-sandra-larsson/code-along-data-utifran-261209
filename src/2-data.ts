// Del 2: Data utifrån är unknown tills den är kontrollerad
// Gör del 1 först. Avkommentera sedan importen i main.ts.

// 1. Hämta
// TODO: skriv fetchJson(url: string): Promise<unknown> som kollar response.ok.
// TODO: hovra över response.json(). Vilken typ ger den? Varför skriver vi : unknown?

// 2. Type guards
// TODO: skriv isRecord(value: unknown): value is Record<string, unknown>.
//       Den svarar på frågan: är det här ett objekt som man kan läsa fält ur?
// TODO: skriv isProduct(value: unknown): value is Product som kontrollerar alla fyra fält.
//       category måste vara 'dryck', 'bröd' eller 'mat'.

// 3. Gränsen
// TODO: skriv parseProducts(data: unknown): Product[]. Kasta ett fel om data inte är en array.
//       Vilken typ får data.filter(isProduct)?

// 4. Hämta, kontrollera, visa
// TODO: skriv load(url) som visar "Laddar menyn...", hämtar ./products.json,
//       kör parseProducts och visar menyn med showMenu från del 1. Visa felet om något går fel.
// TODO: byt till ./products-trasig.json. Hur många produkter visas, och varför?

export {};
