import "./globals.css";

export const metadata = {
  title: "TrampoCerto 3.0",
  description: "Serviços + classificados tipo OLX com IA e pagamentos integrados."
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="bg-slate-950 text-slate-50 min-h-screen">
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-violet-950 to-slate-900">
          <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.35),_transparent_60%)] opacity-70" />
          <div className="relative z-10">{children}</div>
        </div>
      </body>
    </html>
  );
}
