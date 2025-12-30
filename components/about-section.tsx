import { Card } from "@/components/ui/card"

export function AboutSection() {
  return (
    <section id="about" className="container py-24">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-bold">About</h2>
          <div className="h-1 w-20 bg-primary rounded" />
        </div>
        <Card className="p-8">
          <p className="text-lg leading-relaxed text-muted-foreground">
            {
              "Motivated and detail-oriented Software Developer Fresher with hands-on experience in web development, front-end design, and full-stack application development using HTML, CSS, JavaScript, React.js, and Django. Completed an internship at Codesoft, contributing to the development of 10+ responsive web pages and optimizing performance by 20%. Skilled in Java, Python, SQL, and MySQL, with a strong foundation in DSA, OOPs, and DBMS. Developed practical projects, including an E-commerce Website and a Weather Web App, integrating real-time APIs and secure data handling. Strong problem solver with excellent team collaboration and analytical thinking abilities, eager to contribute to dynamic software development teams."
            }
          </p>
        </Card>
      </div>
    </section>
  )
}
