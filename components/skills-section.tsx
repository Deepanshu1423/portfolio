import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function SkillsSection() {
  const skillCategories = [
    {
      category: "Programming Languages",
      skills: ["Java", "Python", "SQL", "HTML", "CSS", "JavaScript"],
    },
    {
      category: "Web Technologies",
      skills: ["React.js", "Node.js", "RESTful APIs", "WordPress"],
    },
    {
      category: "Database Management",
      skills: ["MySQL", "MongoDB", "DBMS concepts"],
    },
    {
      category: "Core Computer Science",
      skills: ["Data Structures & Algorithms", "Object-Oriented Programming", "Operating Systems", "Computer Networks"],
    },
    {
      category: "Tools & Platforms",
      skills: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Postman", "Excel", "ChatGPT"],
    },
    {
      category: "Soft Skills",
      skills: ["Problem Solving", "Analytical Thinking", "Team Collaboration", "Communication"],
    },
  ]

  return (
    <section id="skills" className="container py-24 bg-muted/30">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-bold">Skills</h2>
          <div className="h-1 w-20 bg-primary rounded" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <Card key={index} className="p-6 flex flex-col gap-4">
              <h3 className="text-lg font-semibold">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge key={skill} variant="outline" className="text-sm">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
