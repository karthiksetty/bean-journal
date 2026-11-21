export const metadata = {
  title: "Setty's Bean Journal",
  description: "A personal coffee bean database",
};

// Browsers tint their toolbars to match the page.
export const viewport = {
  themeColor: "#E9E3D6",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" style={{ background: "#E9E3D6" }}>
      <body style={{ margin: 0, padding: 0, background: "#E9E3D6" }}>
        {children}
      </body>
    </html>
  );
}
