/**
 * Окремий кореневий layout адмінки Keystatic: без шапки, футера, фону й мови сайту.
 * Сайт має свій кореневий layout у теці (site).
 */
export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
