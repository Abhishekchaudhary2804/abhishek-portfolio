import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, GraduationCap } from "lucide-react"

export function Education() {
  const education = [
    {
      degree: "B.E - Computer Science and Engineering",
      institution: "Chandigarh University",
      location: "Gharuan, Punjab",
      duration: "June 2022 – June 2026",
      grade: "CGPA: 6.94",
      status: "In Progress",
    },
    {
      degree: "Intermediate (12th Grade)",
      institution: "Delhi Public School",
      location: "Dehradun, Uttarakhand",
      duration: "2020 - 2021",
      grade: "Percentage: 85.2%",
      status: "Completed",
    },
    {
      degree: "Matriculation (10th Grade)",
      institution: "Jaypee Vidya Mandir",
      location: "Anoopshahr, Uttar Pradesh",
      duration: "2018 - 2019",
      grade: "Percentage: 86%",
      status: "Completed",
    },
  ]

  return (
    <section id="education" className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-center mb-12 text-balance">Education</h2>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <CardTitle className="text-xl text-balance">{edu.degree}</CardTitle>
                    <div className="flex items-center space-x-4 text-muted-foreground mt-2">
                      <div className="flex items-center">
                        <GraduationCap className="h-4 w-4 mr-1" />
                        {edu.institution}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {edu.location}
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 md:mt-0 text-right">
                    <Badge variant={edu.status === "In Progress" ? "default" : "secondary"}>{edu.status}</Badge>
                    <div className="flex items-center text-sm text-muted-foreground mt-1 justify-end">
                      <Calendar className="h-4 w-4 mr-1" />
                      {edu.duration}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-lg font-semibold text-primary">{edu.grade}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
