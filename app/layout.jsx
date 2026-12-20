export const metadata = {
  metadataBase: new URL("https://beans.setty.in"),
  title: "Setty's Bean Journal",
  description: "A personal coffee bean database",
  // The card shown when a link to the site is shared (WhatsApp, Slack, LinkedIn…).
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Setty's Bean Journal",
    title: "Setty's Bean Journal",
    description: "The coffees I'm drinking, one cup at a time, at home and in cafés.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Setty's Bean Journal: Ready, Setty, Brew" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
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
