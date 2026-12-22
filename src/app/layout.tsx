import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { RegattaTransitionProvider } from "@/components/regatta-transition";
import {
    MotionProvider,
    OarScrollProgress,
} from "@/components/forge-motion";

export const metadata: Metadata = {
    title: "COEP Boat Club • Forged In Legacy",
    description:
        "Official Site for COEP Technological University's Boat Club — Forged In Legacy Since 1928",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark" suppressHydrationWarning>
            <head>
                <script
                    defer
                    src="https://cloud.umami.is/script.js"
                    data-website-id="839ae4ee-a791-4a56-8a8c-80a3a0fff4e8"
                ></script>
            </head>
            <body className="min-h-screen flex flex-col bg-forge-parchment text-slate-900 dark:bg-forge-obsidian dark:text-slate-100 antialiased">
                <ThemeProvider>
                    <MotionProvider>
                        <RegattaTransitionProvider>
                            <OarScrollProgress />
                            <Navbar />
                            <main className="flex-1">{children}</main>
                            <Footer />
                        </RegattaTransitionProvider>
                    </MotionProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
