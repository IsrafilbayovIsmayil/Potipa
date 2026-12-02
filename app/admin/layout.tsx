import "../globals.css";
export const metadata = { title: "PoTiPa · Pedidos", robots: { index: false, follow: false }, icons: { icon: "/img/logo.png" }, manifest: "/admin.webmanifest" };
export const viewport = { themeColor: "#171210" };
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="!bg-adm-bg !text-adm-ink">{children}</body>
    </html>
  );
}
