import { Github, Linkedin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Abhishek Chaudhary</h3>
          <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto text-pretty">
            Computer Science Engineering student passionate about creating innovative solutions with modern
            technologies. Always ready for new challenges and opportunities.
          </p>

          <div className="flex justify-center space-x-6 mb-8">
            <a
              href="https://linkedin.com/in/abhishek-chaudhary"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="https://github.com/abhishek-chaudhary"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href="mailto:ac761762@gmail.com"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              aria-label="Email"
            >
              <Mail className="h-6 w-6" />
            </a>
          </div>

          <div className="border-t border-primary-foreground/20 pt-6">
            <p className="text-primary-foreground/60 text-sm">© 2025 Abhishek Chaudhary. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
