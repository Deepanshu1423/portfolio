import { Card } from "@/components/ui/card"
import { Briefcase } from "lucide-react"

export function ExperienceSection() {
  return (
    <section id="experience" className="container py-24 bg-muted/30">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-bold">Experience</h2>
          <div className="h-1 w-20 bg-primary rounded" />
        </div>
        <Card className="p-8">
          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1 flex flex-col gap-3">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-semibold">Web Development Intern</h3>
                    <p className="text-lg text-muted-foreground">Codesoft</p>
                  </div>
                  <p className="text-sm text-muted-foreground">Aug 2023 - Sep 2023</p>
                </div>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary mt-1.5">•</span>
                    <span>
                      {
                        "Assisted in developing and maintaining 10+ responsive web pages using HTML, CSS, JavaScript, and React.js, enhancing overall site responsiveness and visual consistency."
                      }
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary mt-1.5">•</span>
                    <span>
                      {
                        "Supported the design and implementation of front-end features that improved page load speed by 20% and enhanced user engagement."
                      }
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary mt-1.5">•</span>
                    <span>
                      {
                        "Collaborated with a team of 5 developers to debug issues, optimize performance, and ensure 100% cross-browser compatibility."
                      }
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary mt-1.5">•</span>
                    <span>
                      {
                        "Gained hands-on experience in Git version control, integrating RESTful APIs, and performing basic backend operations using Node.js."
                      }
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary mt-1.5">•</span>
                    <span>
                      {
                        "Participated in weekly code reviews, contributing to UI/UX improvements that boosted client satisfaction on multiple live projects."
                      }
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
