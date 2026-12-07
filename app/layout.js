import "./globals.css";

export const metadata = {
  title: "Harmatiuk",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
