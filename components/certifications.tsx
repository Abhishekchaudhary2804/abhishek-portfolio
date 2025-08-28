import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Certifications() {
  const certifications = [
    {
      title: "SQL: A Practical Introduction for Querying Databases",
      issuer: "IBM",
      category: "Database",
    },
    {
      title: "Java - Learner Quest",
      issuer: "Oracle",
      category: "Programming",
    },
    {
      title: "Java FullStack Developer",
      issuer: "Various Platforms",
      category: "Full-Stack Development",
    },
    {
      title: "Cloud Computing",
      issuer: "NPTEL",
      category: "Cloud Technology",
    },
    {
      title: "Google Data Analytics",
      issuer: "Google",
      category: "Data Analytics",
    },
  ]

  const categoryColors = {
    Database: "default",
    Programming: "secondary",
    "Full-Stack Development": "outline",
    "Cloud Technology": "default",
    "Data Analytics": "secondary",
  } as const

  return (
    <section id="certifications" className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-center mb-12 text-balance">Certifications</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start space-x-3">
                  <Award className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <CardTitle className="text-lg text-balance">{cert.title}</CardTitle>
                    <p className="text-muted-foreground mt-1">{cert.issuer}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Badge variant={categoryColors[cert.category as keyof typeof categoryColors]}>{cert.category}</Badge>
                  <Button size="sm" variant="ghost">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
