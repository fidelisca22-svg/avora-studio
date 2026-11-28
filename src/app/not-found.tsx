// Fallback for requests outside any locale (rare — middleware adds a locale).
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui", background: "#F9F8F2", color: "#171717", padding: "4rem" }}>
        <h1>Page not found</h1>
        <p><a href="/">Go to Avora home</a></p>
      </body>
    </html>
  );
}
