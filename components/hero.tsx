import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Download } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl text-center">
        <div className="mb-8 flex flex-col items-center">
          <div className="mb-6">
            <Image
              src="/images/abhishek-profile.jpg"
              alt="Abhishek Chaudhary - Professional Photo"
              width={200}
              height={200}
              className="rounded-full border-4 border-primary/20 shadow-lg"
              priority
            />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">
            Hi, I'm <span className="text-primary">Abhishek Chaudhary</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-6 text-balance">
            Computer Science Engineering Student & Full-Stack Developer
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Passionate about building innovative solutions with modern technologies. Experienced in full-stack
            development, AI applications, and cloud computing.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Button size="lg" className="w-full sm:w-auto">
            <Mail className="mr-2 h-4 w-4" />
            Get In Touch
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
            <Download className="mr-2 h-4 w-4" />
            Download Resume
          </Button>
        </div>

        <div className="flex justify-center space-x-6">
          <a
            href="https://linkedin.com/in/abhishek-chaudhary"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a
            href="https://github.com/abhishek-chaudhary"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="GitHub"
          >
            <Github className="h-6 w-6" />
          </a>
          <a
            href="mailto:ac761762@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Email"
          >
            <Mail className="h-6 w-6" />
          </a>
        </div>
      </div>
    </section>
  )
}
