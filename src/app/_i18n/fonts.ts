import { Montserrat } from "next/font/google";

// next/font lädt die Schrift beim Build und liefert sie selbst aus -
// keine Verbindung zu Google beim Seitenaufruf (DSGVO).
export const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });
