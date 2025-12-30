import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function ProjectsSection() {
  const projects = [
    {
      title: "E-Commerce Website",
      description:
        "Developed a full-stack Django web application allowing users to browse and purchase 20+ dairy products, with features like add-to-cart, wishlist, and secure checkout. Designed a responsive UI using HTML, CSS, and JavaScript, improving user experience and navigation efficiency by 30%. Implemented MySQL-backed data models and user authentication for secure transactions, ensuring reliable performance and data integrity.",
      technologies: ["HTML", "CSS", "JavaScript", "Django", "MySQL"],
      highlights: ["20+ products catalog", "30% improved UX", "Secure authentication"],
    },
    {
      title: "Weather Web App",
      description:
        "Developed a responsive Weather Web App using HTML, CSS, and JavaScript, delivering a seamless experience across mobile and desktop devices. Integrated the OpenWeatherMap API to display real-time weather data, including temperature, humidity, and wind speed for 50+ global locations. Implemented 5-day weather forecasts with daily high/low temperatures, enhancing user convenience for trip and activity planning.",
      technologies: ["HTML", "CSS", "JavaScript", "OpenWeatherMap API"],
      highlights: ["50+ global locations", "Real-time weather data", "5-day forecasts"],
    },
  ]

  return (
    <section id="projects" className="container py-24">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-bold">Projects</h2>
          <div className="h-1 w-20 bg-primary rounded" />
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <Card key={index} className="p-8 flex flex-col gap-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col gap-4">
                <h3 className="text-2xl font-semibold">{project.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{project.description}</p>
              </div>
              <div className="flex flex-col gap-4">
                <div>
                  <h4 className="text-sm font-semibold mb-2">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-2">Key Highlights</h4>
                  <ul className="space-y-1">
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                        <span className="text-primary">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
