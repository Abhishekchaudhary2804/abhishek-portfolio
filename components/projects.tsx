import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Calendar } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: 'Python Voice Assistant ("Buddy")',
      date: "February 2025",
      description:
        "Developed a voice-controlled assistant to play YouTube videos, tell time, fetch Wikipedia summaries, and tell jokes. Integrated Speech Recognition and Text-to-Speech for real-time interaction.",
      technologies: ["Python", "Speech Recognition", "APIs", "pyttsx3", "pywhatkit", "wikipedia"],
      highlights: [
        "Real-time voice interaction",
        "YouTube video control",
        "Wikipedia integration",
        "Error handling & automation",
      ],
    },
    {
      title: "Agro Unity Network",
      date: "June 2024",
      description:
        "Built a full-stack platform connecting farmers with NGOs/restaurants, reducing crop waste by 25% through real-time inventory management. Deployed on AWS EC2 with automated scaling.",
      technologies: ["React", "Node.js", "MongoDB", "AWS EC2", "Python", "MQTT", "IoT"],
      highlights: [
        "Reduced crop waste by 25%",
        "Real-time inventory tracking",
        "AWS deployment with auto-scaling",
        "IoT sensor integration",
        "Farmer onboarding optimization",
      ],
    },
  ]

  return (
    <section id="projects" className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-center mb-12 text-balance">Featured Projects</h2>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl mb-2 text-balance">{project.title}</CardTitle>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-1" />
                      {project.date}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-pretty">{project.description}</p>

                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Key Highlights:</h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    {project.highlights.map((highlight, highlightIndex) => (
                      <li key={highlightIndex}>{highlight}</li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Github className="h-4 w-4 mr-2" />
                    Code
                  </Button>
                  <Button size="sm" variant="outline">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Demo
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
