import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Datanexs | Analytics & Business Intelligence",
  description:
    "Turn your business data into better decisions with Power BI, Tableau, SQL and analytics consulting.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
