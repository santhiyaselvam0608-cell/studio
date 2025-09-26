export function Footer() {
  return (
    <footer className="w-full border-t border-border/40">
      <div className="container flex h-14 items-center">
        <p className="text-xs text-muted-foreground md:text-sm">
          &copy; {new Date().getFullYear()} Commerceable. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
