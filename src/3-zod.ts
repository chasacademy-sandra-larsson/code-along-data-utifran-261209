// Del 3: Samma kontroll med Zod
// Zod är redan installerat (npm install zod).

// 1. Ett schema
// TODO: import { z } from 'zod' och skriv ProductSchema med z.object, z.string, z.number och z.enum.

// 2. Typen ur schemat
// TODO: skriv type ZodProduct = z.infer<typeof ProductSchema>. Hovra över den.

// 3. safeParse
// TODO: hämta ./products-trasig.json och kör z.array(ProductSchema).safeParse(data).
//       Logga z.prettifyError(result.error). Vad säger felmeddelandet?
// TODO: diskutera. Vad är bättre med Zod, och vad kostar det? (Titta på storleken i npm run build.)

export {};
