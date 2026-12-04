import type { Metadata, Viewport } from "next";
import "./globals.css";
import VisitorTracker from "@/components/VisitorTracker";

export const metadata: Metadata = {
  title: "hexrut OS — Your Personal Digital Space",
  description: "A colorful personal digital workspace by hexrut."
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#080b12" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}<VisitorTracker /></body></html>;
}
