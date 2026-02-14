import type { Metadata } from "next";
import Applayout from "@/components/appLayout/Applayout";

export const metadata: Metadata = {
  title: "Unify",
  description: "Unify the universal app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Applayout>{children}</Applayout>
      </body>
    </html>
  );
}
