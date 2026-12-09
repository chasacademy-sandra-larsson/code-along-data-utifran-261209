// Del 1: Typa DOM:en
import type { Product } from './types';

// 1. querySelector kan inte veta om elementet finns
const status = document.querySelector('#status');
console.log(status);
// TODO: hovra över status. Vilken typ har den?
// TODO: skriv status.textContent = 'Sidan är laddad.' Vad säger TypeScript?

// 2. Kolla null en gång
// TODO: kasta ett tydligt fel om status saknas. Fungerar raden ovan nu?
if (!status) {
    throw new Error("Elementet hittades inte");
}
status.textContent = "Sidan är laddad";

// 3. Med en tagg vet TypeScript vilken typ av element det blir
// TODO: hämta menyn med document.querySelector('ul'). Vilken typ fick den?
const menu = document.querySelector('ul');

// 4. Med ett id vet den inte
// TODO: hämta #product-form, #name och #price. Vilken typ får de?
// TODO: kontrollera dem med instanceof HTMLFormElement och HTMLInputElement, och kasta ett fel annars.
// TODO: jämför med querySelector<HTMLInputElement>('#name'). Vad är skillnaden mot instanceof?
const form = document.querySelector("#product-form");
const nameInput = document.querySelector("#name");
const priceInput = document.querySelector("#price");

if (
    !(menu instanceof HTMLUListElement) ||
    !(form instanceof HTMLFormElement) ||
    !(nameInput instanceof HTMLInputElement) ||
    !(priceInput instanceof HTMLInputElement)
) {
    throw new Error('Sidan saknar formulret eller meny');
}

// 5. Rendera en produkt
// TODO: skriv och exportera renderProduct(product: Product): HTMLLIElement,
//       showMenu(products: readonly Product[]): void och showStatus(text: string): void.

export const renderProduct = (product: Product): HTMLLIElement => {
    const li = document.createElement('li');
    li.textContent = `${product.name} ${product.price} kr, `;
    return li;
}

export const showMenu = (products: Product[]): void => {
    menu.replaceChildren(...products.map(renderProduct));
}

export const showStatus = (text: string): void => {
    status.textContent = text;
}

// 6. Events
// TODO: lyssna på submit på formuläret. Vilken typ har event?
// TODO: skapa en Product av fälten och lägg till den i menyn. Tips: value är alltid en string.
//       Prova valueAsNumber för priset.

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const product: Product = {
        id: nameInput.value.toLowerCase(),
        name: nameInput.value,
        price: priceInput.valueAsNumber,
        category: 'mat',
    }
    menu.append(renderProduct(product));
    form.reset();


});


export type { Product };
