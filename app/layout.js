import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-background text-foreground antialiased">
        {/* Navbar */}
        <header>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          {/* Navbar will be rendered from components */}
        </header>
        <main className="relative">{children}</main>
        {/* Footer */}
        <footer></footer>
      </body>
    </html>
  );
}