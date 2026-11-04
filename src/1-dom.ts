// Del 1: Typa DOM:en
import type { Product } from './types';

// 1. querySelector kan inte veta om elementet finns
const status = document.querySelector('#status');
console.log(status);
// TODO: hovra över status. Vilken typ har den?
// TODO: skriv status.textContent = 'Sidan är laddad.' Vad säger TypeScript?

// 2. Kolla null en gång
// TODO: kasta ett tydligt fel om status saknas. Fungerar raden ovan nu?

// 3. Med en tagg vet TypeScript vilken typ av element det blir
// TODO: hämta menyn med document.querySelector('ul'). Vilken typ fick den?

// 4. Med ett id vet den inte
// TODO: hämta #product-form, #name och #price. Vilken typ får de?
// TODO: kontrollera dem med instanceof HTMLFormElement och HTMLInputElement, och kasta ett fel annars.
// TODO: jämför med querySelector<HTMLInputElement>('#name'). Vad är skillnaden mot instanceof?

// 5. Rendera en produkt
// TODO: skriv och exportera renderProduct(product: Product): HTMLLIElement,
//       showMenu(products: readonly Product[]): void och showStatus(text: string): void.

// 6. Events
// TODO: lyssna på submit på formuläret. Vilken typ har event?
// TODO: skapa en Product av fälten och lägg till den i menyn. Tips: value är alltid en string.
//       Prova valueAsNumber för priset.

export type { Product };
