import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Database, Cloud, Wrench } from "lucide-react"

export function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: ["C++", "Python", "Java", "JavaScript", "SQL"],
    },
    {
      title: "Frontend Development",
      icon: Code,
      skills: ["React", "HTML", "CSS", "JavaScript", "Responsive Design"],
    },
    {
      title: "Backend & Database",
      icon: Database,
      skills: ["Node.js", "REST APIs", "MongoDB", "DBMS", "Express.js"],
    },
    {
      title: "Tools & Technologies",
      icon: Wrench,
      skills: ["Git", "OpenCV", "Postman", "AWS EC2", "IoT (MQTT)"],
    },
  ]

  const coursework = [
    "Data Structures & Algorithms",
    "Operating Systems",
    "Object-Oriented Programming",
    "Computer Networks",
    "Cloud Computing",
    "Software Engineering",
  ]

  return (
    <section id="skills" className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-center mb-12 text-balance">Skills & Expertise</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2">
                    <IconComponent className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Cloud className="h-5 w-5 text-primary" />
              <CardTitle>Coursework & Fundamentals</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {coursework.map((course, index) => (
                <Badge key={index} variant="outline">
                  {course}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
