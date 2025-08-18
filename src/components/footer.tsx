export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto py-6 px-4 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} Webdraw. All rights reserved.</p>
        <p>Powered by the draw.io core editor.</p>
      </div>
    </footer>
  );
}
