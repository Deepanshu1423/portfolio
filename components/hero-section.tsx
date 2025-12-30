import { Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section id="hero" className="container flex min-h-[calc(100vh-4rem)] items-center py-12">
      <div className="flex flex-col gap-8 max-w-3xl">
        <div className="flex flex-col gap-4">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">Deepanshu Pal</h1>
          <p className="text-xl md:text-2xl text-muted-foreground">Software Developer</p>
        </div>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
          {
            "Building responsive web applications with modern technologies. Experienced in full-stack development using React.js, Django, and Node.js."
          }
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Button size="lg" asChild>
            <a href="#contact">Get in Touch</a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="https://github.com/deepanshupal" target="_blank" rel="noopener noreferrer">
              <Github className="h-5 w-5 mr-2" />
              GitHub
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="https://linkedin.com/in/deepanshupal" target="_blank" rel="noopener noreferrer">
              <Linkedin className="h-5 w-5 mr-2" />
              LinkedIn
            </a>
          </Button>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Mail className="h-4 w-4" />
          <a href="mailto:deepanshu1032001@gmail.com" className="hover:text-foreground transition-colors">
            deepanshu1032001@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}
