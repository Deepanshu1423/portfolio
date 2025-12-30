import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react"

export function ContactSection() {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "deepanshu1032001@gmail.com",
      href: "mailto:deepanshu1032001@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "(+91) 8650331200",
      href: "tel:+918650331200",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Noida Sec-62, India",
      href: null,
    },
  ]

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/deepanshupal",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/in/deepanshupal",
    },
  ]

  return (
    <section id="contact" className="container py-24">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-bold">Get in Touch</h2>
          <div className="h-1 w-20 bg-primary rounded" />
          <p className="text-lg text-muted-foreground max-w-2xl">
            {
              "I'm always open to discussing new opportunities, collaborations, or just having a chat about technology. Feel free to reach out!"
            }
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {contactInfo.map((contact, index) => {
            const Icon = contact.icon
            const content = (
              <Card key={index} className="p-6 flex items-start gap-4 h-full hover:shadow-lg transition-shadow">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-semibold text-muted-foreground">{contact.label}</p>
                  <p className="text-base font-medium">{contact.value}</p>
                </div>
              </Card>
            )

            return contact.href ? (
              <a key={index} href={contact.href} className="block">
                {content}
              </a>
            ) : (
              <div key={index}>{content}</div>
            )
          })}
        </div>
        <Card className="p-8">
          <div className="flex flex-col gap-6">
            <h3 className="text-xl font-semibold">Connect on Social Media</h3>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <Button key={social.label} variant="outline" size="lg" asChild>
                    <a href={social.href} target="_blank" rel="noopener noreferrer">
                      <Icon className="h-5 w-5 mr-2" />
                      {social.label}
                    </a>
                  </Button>
                )
              })}
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
