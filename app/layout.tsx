import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Albary | Developer & Creator",
  description: "Portfolio of Albary - Developer and creator building innovative digital experiences",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="grain" />
        {children}
      </body>
    </html>
  );
}
