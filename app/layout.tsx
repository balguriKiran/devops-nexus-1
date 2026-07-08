import type { Metadata } from "next";
import { Sidebar } from "@/components/sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevOps Nexus",
  description: "Personal DevOps learning dashboard — events, resources, news, jobs and video in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-bg text-text antialiased">
        <Sidebar />
        <div className="md:pl-60">
          <main className="mx-auto max-w-6xl px-6 py-8 md:px-10 md:py-10">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
