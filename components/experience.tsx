import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Building } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      title: "Web Programming Intern (ReactJs)",
      company: "Chandigarh University",
      location: "Chandigarh, Punjab",
      duration: "20 May - 29 June 2024",
      type: "Internship",
      description:
        "Completed 6-week intensive training mastering React, Node.js, HTML/CSS, and full-stack development principles.",
      achievements: [
        "Developed Agro Unity Network - A farmer-NGO marketplace",
        "Implemented real-time inventory tracking system",
        "Achieved 25% reduction in crop waste through platform optimization",
        "Gained hands-on experience with full-stack development",
      ],
      technologies: ["React", "Node.js", "HTML/CSS", "JavaScript", "MongoDB"],
    },
  ]

  const extracurricular = [
    {
      role: "Event Coordinator",
      organization: "Event Crew Society",
      institution: "Chandigarh University",
      description: "Organized and coordinated various university events and activities",
    },
    {
      role: "Volunteer",
      organization: "Blood Donation Camp",
      institution: "Community Service",
      description: "Actively participated in blood donation drives and community health initiatives",
    },
  ]

  return (
    <section id="experience" className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-center mb-12 text-balance">Experience</h2>

        <div className="space-y-8">
          {/* Professional Experience */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">Professional Experience</h3>
            {experiences.map((exp, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <CardTitle className="text-xl text-balance">{exp.title}</CardTitle>
                      <div className="flex items-center space-x-4 text-muted-foreground mt-2">
                        <div className="flex items-center">
                          <Building className="h-4 w-4 mr-1" />
                          {exp.company}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {exp.location}
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 md:mt-0">
                      <Badge variant="secondary">{exp.type}</Badge>
                      <div className="flex items-center text-sm text-muted-foreground mt-1">
                        <Calendar className="h-4 w-4 mr-1" />
                        {exp.duration}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 text-pretty">{exp.description}</p>

                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Key Achievements:</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      {exp.achievements.map((achievement, achievementIndex) => (
                        <li key={achievementIndex}>{achievement}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Extracurricular Activities */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">Extracurricular Activities</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {extracurricular.map((activity, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg text-balance">{activity.role}</CardTitle>
                    <div className="text-muted-foreground">
                      <div className="flex items-center">
                        <Building className="h-4 w-4 mr-1" />
                        {activity.organization}
                      </div>
                      <div className="text-sm mt-1">{activity.institution}</div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-pretty">{activity.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
