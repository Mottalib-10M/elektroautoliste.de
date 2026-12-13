/** Bauformen der Liste : [Deutsch, Englisch]. */
import type { Modell, Segment } from './engine/params';
export const SEGMENTE: Record<Segment, [string, string]> = { klein: ['Kleinwagen', 'Small car'], kompakt: ['Kompakt', 'Compact'], limousine: ['Limousine, Kombi', 'Saloon, estate'], suv: ['SUV', 'SUV'], van: ['Van, Bus', 'Van'], sport: ['Sportwagen', 'Sports car'] };
/** Bauform der gezeigten Version auf einer Karte (der Filter fasst Limousine und Kombi, Van und Bus zusammen). */
export const bauform = (m: Modell): [string, string] => (m.kombi ? ['Kombi', 'Estate'] : m.segment === 'limousine' ? ['Limousine', 'Saloon'] : m.segment === 'van' ? ['Van', 'Van'] : SEGMENTE[m.segment]);
