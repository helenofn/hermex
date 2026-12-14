import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ApolloProvider } from "@/lib/apollo/provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Hermex", template: "%s | Hermex" },
  description: "Locadora de veículos",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <ApolloProvider>{children}</ApolloProvider>
      </body>
    </html>
  );
}
