export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>My Simple Project</h1>
        </header>
        <main>{children}</main>
        <footer>© 2025 My Simple Project</footer>
      </body>
    </html>
  )
}