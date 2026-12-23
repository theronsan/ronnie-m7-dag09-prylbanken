// Dag 9 · Validering som ren funktion: formuläret in, felmeddelanden ut. Lätt att testa utan React.
import type { Fel, Pryl, PrylFormular } from '../types.ts'
import { kategoriEmoji, kategorier } from '../data/kategorier.ts'

export const tomtFormular: PrylFormular = {
    namn: '',
    kategori: '',
    pris: '',
    agare: ''
}

export const MAX_PRIS = 1000

// UPPGIFT: lägg ett meddelande i fel-objektet för varje fält som är fel. Använd texterna exakt så här:
//   namn (efter trim):  tomt → "Skriv vad prylen heter."  | under 2 tecken → "Namnet måste vara minst 2 tecken."  | över 40 → "Namnet får vara högst 40 tecken."
//   kategori:           "" → "Välj en kategori."
//   pris (text):        tomt → "Ange ett pris per dag." | inte ett tal (Number.isFinite) → "Priset måste vara ett tal."
//                       inte heltal → "Använd hela kronor." | under 1 → "Priset måste vara minst 1 kr." | över MAX_PRIS → `Priset får vara högst ${MAX_PRIS} kr.`
//   agare (efter trim): tomt → "Skriv ditt namn." | under 2 tecken → "Namnet måste vara minst 2 tecken."
export function validera(f: PrylFormular): Fel {
    //void f
    const fel: Fel = {}

    const namn = f.namn.trim()

    if (namn === '') fel.namn = 'Skriv vad prylen heter.'
    else if (namn.length < 2) fel.namn = 'Namnet måste vara minst 2 tecken.'
    else if (namn.length > 40) fel.namn = 'Namnet får vara högst 40 tecken.'

    if (f.kategori === '') fel.kategori = 'Välj en kategori.'

    const pris = Number(f.pris)

    if (f.pris.trim() === '') fel.pris = 'Ange ett pris per dag.'
    else if (!Number.isFinite(pris)) fel.pris = 'Priset måste vara ett tal.'
    else if (!Number.isInteger(pris)) fel.pris = 'Använd hela kronor.'
    else if (pris < 1) fel.pris = 'Priset måste vara minst 1 kr.'
    else if (pris > MAX_PRIS) fel.pris = `Priset får vara högst ${MAX_PRIS} kr.`

    const agare = f.agare.trim()
    if (agare === '') fel.agare = 'Skriv ditt namn.'
    else if (agare.length < 2) fel.agare = 'Namnet måste vara minst 2 tecken.'

    return fel
}

// UPPGIFT: true om fel-objektet inte har några nycklar (Object.keys(fel).length === 0).
export function arGiltigt(fel: Fel): boolean {
    //void fel
    return Object.keys(fel).length === 0
}

// Gör om ett GILTIGT formulär till en riktig Pryl. Vi tar id utifrån, och nya prylar är alltid lediga.
export function tillPryl(f: PrylFormular, id: number): Pryl {
    if (f.kategori === '' || !kategorier.includes(f.kategori)) {
        throw new Error('tillPryl kräver en giltig kategori')
    }
    return {
        id,
        namn: f.namn.trim(),
        kategori: f.kategori,
        prisPerDag: Number(f.pris),
        emoji: kategoriEmoji[f.kategori],
        ledig: true,
        agare: f.agare.trim()
    }
}

// UPPGIFT: högsta id + 1, eller 1 om listan är tom (tips: reduce med Math.max, startvärde 0).
export function nastaId(prylar: Pryl[]): number {
    //void prylar
    return prylar.reduce((max, pryl) => Math.max(max, pryl.id), 0) + 1
}
