// Del 3: Samma kontroll med Zod
// Zod är redan installerat (npm install zod).
import { z } from 'zod'
import { showMenu, showStatus } from "./1-dom";


const fetchJson = async (url: string): Promise<unknown> => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Kunde inte hämta ${url} (${response.status})`);
    }
    // Data utifrån kan vi inte lite på så den är unknown
    const data: unknown = await response.json();
    return data;
};


// 1. Ett schema
// TODO: import { z } from 'zod' och skriv ProductSchema med z.object, z.string, z.number och z.enum.
const ProductSchema = z.object({
    id: z.string(),
    name: z.string(),
    price: z.number(),
    category: z.enum(['dryck', 'bröd', 'mat'])
})

// 2. Typen ur schemat
// TODO: skriv type ZodProduct = z.infer<typeof ProductSchema>. Hovra över den.
type ZodProduct = z.infer<typeof ProductSchema>;

// 3. safeParse
// TODO: hämta ./products-trasig.json och kör z.array(ProductSchema).safeParse(data).
//       Logga z.prettifyError(result.error). Vad säger felmeddelandet?
// TODO: diskutera. Vad är bättre med Zod, och vad kostar det? (Titta på storleken i npm run build.)

const check = async (url: string): Promise<void> => {
    const data: unknown = await fetchJson(url);
    showStatus("Laddar menyn");
    // Kontrollera gränsen
    const result = z.array(ProductSchema).safeParse(data);
    if (result.success) {
        const products: ZodProduct[] = result.data;
        showMenu(products);
        showStatus(`${products.length} produkter på menyn`)
        console.log("Zod:", url, 'ok', products.length);
    } else {
        console.log('Zod: ', url, z.prettifyError(result.error));

    }

}

//await check("./products.json");
await check("./products-trasig.json");

export { };
