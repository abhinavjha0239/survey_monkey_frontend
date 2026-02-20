import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Home Page - Projects",
  description: "SurveyMonkey dashboard — manage your surveys and projects.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
