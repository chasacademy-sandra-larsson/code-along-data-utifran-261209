import type { Category, Product } from "./types";
import { showMenu, showStatus } from "./1-dom";
// Del 2: Data utifrån är unknown tills den är kontrollerad
// Gör del 1 först. Avkommentera sedan importen i main.ts.

// 1. Hämta
// TODO: skriv fetchJson(url: string): Promise<unknown> som kollar response.ok.
// TODO: hovra över response.json(). Vilken typ ger den? Varför skriver vi : unknown?
const fetchJson = async (url: string): Promise<unknown> => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Kunde inte hämta ${url} (${response.status})`);
    }
    // Data utifrån kan vi inte lite på så den är unknown
    const data: unknown = await response.json();
    return data;
};



// 2. Type guards
// En type guard är en funktion som returnerar true eller false, med returtypen value is X.
// Returnerar den true vet TypeScript att värdet är X. Vi bygger kontrollen i tre små steg.
//
// TODO: skriv isRecord(value: unknown): value is Record<string, unknown>.
//       Den svarar på frågan: är det här ett objekt som man kan läsa fält ur?
//       Det är en klassisk hjälpfunktion som finns i många TypeScript-projekt.
//       Tips: typeof null är också 'object', så null måste uteslutas.

const isRecord = (value: unknown): value is Record<string, unknown> => {
    return typeof value === "object" && value !== null;
}

// TODO: skriv const categories: readonly Category[] = ['dryck', 'bröd', 'mat'].
//       Det är listan över tillåtna värden. readonly gör att ingen kan lägga till något i den.
//       Prova categories.push('godis'). Vad säger TypeScript?

const categories: readonly Category[] = ['dryck', 'bröd', 'mat']

// TODO: skriv isCategory(value: unknown): value is Category med categories.some(...).
//       Prova först categories.includes(value). Varför går det inte?

const isCategory = (value: unknown): value is Category => {
    return categories.some((category) => category === value);
}
// TODO: skriv isProduct(value: unknown): value is Product som kontrollerar alla fyra fält:
//       isRecord först, sedan typeof för id, name och price, och isCategory för category.
//       Varför måste isRecord komma först?

// Typeguard
const isProduct = (value: unknown): value is Product =>
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.price === "number" &&
    isCategory(value.category)


// 3. Gränsen
// TODO: skriv parseProducts(data: unknown): Product[]. Kasta ett fel om data inte är en array.
//       Vilken typ får data.filter((item) => isProduct(item))?

// Gränsen: här blir unknown till roduct[]. Resten av appen litar på typerna.
const parseProducts = (data: unknown): Product[] => {
    if (!Array.isArray(data)) {
        throw new Error("Menun är en lista");
    }
    // filter med en typeguard ger Product[], inte unknown
    return data.filter((item) => isProduct(item));
}


// 4. Hämta, kontrollera, visa
// TODO: skriv load(url) som visar "Laddar menyn...", hämtar ./products.json,
//       kör parseProducts och visar menyn med showMenu från del 1. Visa felet om något går fel.

const load = async (url: string): Promise<void> => {
    showStatus("Laddar menyn");
    try {
        const products = parseProducts(await fetchJson(url));
        showMenu(products);
        showStatus(`${products.length} produkter på menyn`)
    } catch (error) {
        showStatus(error instanceof Error ? error.message : 'Något gick fel, är data trasigt?');
    }
}


// TODO: anropa den sist i filen: void load('./products.json').
//       load returnerar ett Promise. void betyder att vi inte väntar på det, med flit.
//       Varför går det bra här? Tips: var tar felen vägen?
// TODO: byt till ./products-trasig.json. Hur många produkter visas, och varför?

load("./products-trasig.json")

export { };
