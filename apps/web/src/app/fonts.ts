import { Exo_2, Inter } from "next/font/google";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const exo2 = Exo_2({ variable: "--font-exo-2", subsets: ["latin"] });

/** Variáveis das fontes, usadas no layout e no Storybook. */
export const fontVariables = `${inter.variable} ${exo2.variable}`;
