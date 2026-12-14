import type { Metadata } from "next";
import { ApolloProvider } from "@/lib/apollo/provider";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Hermex", template: "%s | Hermex" },
  description: "Locadora de veículos",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <ApolloProvider>{children}</ApolloProvider>
      </body>
    </html>
  );
}
