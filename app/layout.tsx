import "./globals.css";

export const metadata = {
  title: "Speak Practice — Staged Verbal Training",
  description: "Practice speaking with staged paragraphs, TTS model voice, and microphone recording.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
