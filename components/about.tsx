import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold text-center mb-12 text-balance">About Me</h2>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-lg text-muted-foreground mb-6 text-pretty">
              I'm a passionate Computer Science Engineering student at Chandigarh University with a strong foundation in
              full-stack development, artificial intelligence, and cloud computing. I love creating innovative solutions
              that solve real-world problems.
            </p>
            <p className="text-lg text-muted-foreground mb-6 text-pretty">
              My experience includes developing voice assistants, building full-stack web applications, and working with
              modern technologies like React, Node.js, Python, and cloud platforms. I'm always eager to learn new
              technologies and take on challenging projects.
            </p>
            <p className="text-lg text-muted-foreground text-pretty">
              When I'm not coding, I enjoy participating in community events, contributing to open-source projects, and
              helping fellow developers grow their skills.
            </p>
          </div>

          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>Kharar, Punjab, India</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <span>+91-6396673614</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <span>ac761762@gmail.com</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
