// Del 2: Data utifrån är unknown tills den är kontrollerad
// Gör del 1 först. Avkommentera sedan importen i main.ts.

// 1. Hämta
// TODO: skriv fetchJson(url: string): Promise<unknown> som kollar response.ok.
// TODO: hovra över response.json(). Vilken typ ger den? Varför skriver vi : unknown?

// 2. Type guards
// En type guard är en funktion som returnerar true eller false, med returtypen value is X.
// Returnerar den true vet TypeScript att värdet är X. Vi bygger kontrollen i tre små steg.
//
// TODO: skriv isRecord(value: unknown): value is Record<string, unknown>.
//       Den svarar på frågan: är det här ett objekt som man kan läsa fält ur?
//       Det är en klassisk hjälpfunktion som finns i många TypeScript-projekt.
//       Tips: typeof null är också 'object', så null måste uteslutas.
// TODO: skriv const categories: readonly Category[] = ['dryck', 'bröd', 'mat'].
//       Det är listan över tillåtna värden. readonly gör att ingen kan lägga till något i den.
//       Prova categories.push('godis'). Vad säger TypeScript?
// TODO: skriv isCategory(value: unknown): value is Category med categories.some(...).
//       Prova först categories.includes(value). Varför går det inte?
// TODO: skriv isProduct(value: unknown): value is Product som kontrollerar alla fyra fält:
//       isRecord först, sedan typeof för id, name och price, och isCategory för category.
//       Varför måste isRecord komma först?

// 3. Gränsen
// TODO: skriv parseProducts(data: unknown): Product[]. Kasta ett fel om data inte är en array.
//       Vilken typ får data.filter((item) => isProduct(item))?

// 4. Hämta, kontrollera, visa
// TODO: skriv load(url) som visar "Laddar menyn...", hämtar ./products.json,
//       kör parseProducts och visar menyn med showMenu från del 1. Visa felet om något går fel.
// TODO: anropa den sist i filen: void load('./products.json').
//       load returnerar ett Promise. void betyder att vi inte väntar på det, med flit.
//       Varför går det bra här? Tips: var tar felen vägen?
// TODO: byt till ./products-trasig.json. Hur många produkter visas, och varför?

export {};
