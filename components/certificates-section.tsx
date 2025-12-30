import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award } from "lucide-react"

export function CertificatesSection() {
  return (
    <section id="certificates" className="container py-24 bg-muted/30">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-bold">Certificates</h2>
          <div className="h-1 w-20 bg-primary rounded" />
        </div>
        <Card className="p-8">
          <div className="flex items-start gap-4">
            <div className="p-2 rounded-lg bg-primary/10">
              <Award className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1 flex flex-col gap-4">
              <div>
                <h3 className="text-xl font-semibold mb-2">Full Stack Web Development</h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="secondary">Certificate ID: RCPL-2024/6948</Badge>
                  <Badge variant="secondary">Issued: 30 March 2024</Badge>
                </div>
                <p className="text-muted-foreground">
                  {
                    "Comprehensive certification in full-stack web development covering front-end and back-end technologies, frameworks, and best practices."
                  }
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
