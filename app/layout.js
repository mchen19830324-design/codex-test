import "./globals.css";

export const metadata = {
  title: "ArchMaster Singapore",
  description: "ArchMaster Singapore single page registration site"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
