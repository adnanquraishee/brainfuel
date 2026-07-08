import "./globals.css";
import "katex/dist/katex.min.css";
import Providers from "./providers";

export const metadata = {
  title: "BrainFuel Assignment Solver",
  description: "A structured educational intelligence platform for deterministic assignment solving.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
