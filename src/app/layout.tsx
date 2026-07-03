import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileGetInvolved from "@/components/MobileGetInvolved";

export const metadata: Metadata = {
  title: "Hospitality for Venezuela",
  description: "US restaurants uniting to send earthquake relief to Venezuela through Sun.Risas Inc.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-cream text-charcoal font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileGetInvolved />
      </body>
    </html>
  );
}
