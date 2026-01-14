import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Achievements from "@/components/Achievements";
import Testimonials from "@/components/Testimonials";
import CallToAction from "@/components/CallToAction";
import Contact from "@/components/Contact";
import { AIChatbot } from "@/components/AIChatbot";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <AIChatbot />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Achievements />
      <Testimonials />
      <CallToAction />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-secondary/20 border-t border-border/50 py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold text-foreground mb-4">Venkata Teja Y</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Computer Science student passionate about data science, full-stack development, 
                and creating innovative solutions that make a difference.
              </p>
            </div>
            <div>
              <h4 className="text-md font-semibold text-foreground mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#about" className="block text-muted-foreground hover:text-primary text-sm transition-colors">About</a>
                <a href="#projects" className="block text-muted-foreground hover:text-primary text-sm transition-colors">Projects</a>
                <a href="#experience" className="block text-muted-foreground hover:text-primary text-sm transition-colors">Experience</a>
                <a href="#contact" className="block text-muted-foreground hover:text-primary text-sm transition-colors">Contact</a>
              </div>
            </div>
            <div>
              <h4 className="text-md font-semibold text-foreground mb-4">Connect</h4>
              <div className="space-y-2">
                <a href="https://github.com/YVenkataTeja" target="_blank" rel="noopener noreferrer" 
                   className="block text-muted-foreground hover:text-primary text-sm transition-colors">GitHub</a>
                <a href="https://linkedin.com/in/vanamala-venkata-teja-21b910262" target="_blank" rel="noopener noreferrer"
                   className="block text-muted-foreground hover:text-primary text-sm transition-colors">LinkedIn</a>
                <a href="mailto:venkatateja310@gmail.com" 
                   className="block text-muted-foreground hover:text-primary text-sm transition-colors">Email</a>
              </div>
            </div>
          </div>
          <div className="border-t border-border/30 pt-6 text-center">
            <p className="text-muted-foreground text-sm">
              © 2024 Venkata Teja Y. All rights reserved. Built with passion and precision.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
