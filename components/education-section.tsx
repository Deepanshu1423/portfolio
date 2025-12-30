import { Card } from "@/components/ui/card"
import { GraduationCap } from "lucide-react"

export function EducationSection() {
  const education = [
    {
      degree: "B.Tech. - Computer Science & Engineering",
      institution: "Tula's Institute, Dehradun",
      period: "2021 - 2025",
      type: "Bachelor's Degree",
    },
    {
      degree: "12th | UP Board",
      institution: "Balram Kunwar Saraswati Vidya Mandir, Bijnor",
      period: "2019",
      grade: "Percentage: 71%",
      type: "Higher Secondary",
    },
  ]

  return (
    <section id="education" className="container py-24">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-bold">Education</h2>
          <div className="h-1 w-20 bg-primary rounded" />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {education.map((edu, index) => (
            <Card key={index} className="p-8">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  <h3 className="text-xl font-semibold">{edu.degree}</h3>
                  <p className="text-lg text-muted-foreground">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground">{edu.period}</p>
                  {edu.grade && <p className="text-sm text-muted-foreground">{edu.grade}</p>}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
