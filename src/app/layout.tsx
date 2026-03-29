import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import LoadingScreen from "@/components/layout/LoadingScreen";
import { WalletProvider } from "@/context/WalletContext";

const inter = Inter({

  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Responza — Survey Reimagined",
  description: "Tinder-style survey platform for modern Web3 research.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <WalletProvider>
          <LoadingScreen>
            {children}
          </LoadingScreen>
        </WalletProvider>
      </body>
    </html>
  );
}

