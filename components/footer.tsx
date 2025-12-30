export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">{"© 2025 Deepanshu Pal. All rights reserved."}</p>
          <p className="text-sm text-muted-foreground">{"Built with Next.js & Tailwind CSS"}</p>
        </div>
      </div>
    </footer>
  )
}
