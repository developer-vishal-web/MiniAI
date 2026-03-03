import "./globals.css";
import ThemeProvider from "@/providers/ThemeProvider";

export const metadata = {
  title: "MiniAI",
  description: "AI Assistant built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-(--background) text-(--foreground) transition-colors duration-300">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

