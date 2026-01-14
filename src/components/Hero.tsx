import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import ResumeDownloadModal from "./ResumeDownloadModal";

const Hero = () => {
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-hero relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6">
              Venkata Teja Y
            </h1>
            <h2 className="text-2xl lg:text-3xl text-primary-glow mb-8 font-medium">
              Data Scientist & Full Stack Developer
            </h2>
            <p className="text-lg lg:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed">
              Adaptable professional with expertise in data analysis, software development, and problem-solving. 
              Skilled in Python, SQL, and Java, focused on delivering innovative solutions through continuous learning and technical expertise.
            </p>
            
            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button 
                size="lg" 
                variant="hero"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View My Work
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
                onClick={() => setShowDownloadModal(true)}
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
              <Button 
                variant="ghost" 
                size="lg" 
                className="text-white hover:text-primary-glow"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Mail className="mr-2 h-4 w-4" />
                Let's Connect
              </Button>
            </div>
            
            {/* Social links */}
            <div className="flex gap-4 justify-center lg:justify-start">
              <Button 
                size="icon" 
                variant="hero"
                onClick={() => window.open('https://linkedin.com/in/vanamala-venkata-teja-21b910262', '_blank')}
              >
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button 
                size="icon" 
                variant="hero"
                onClick={() => window.open('https://github.com/YVenkatateja', '_blank')}
              >
                <Github className="h-5 w-5" />
              </Button>
              <Button 
                size="icon" 
                variant="hero"
                onClick={() => window.open('mailto:venkatateja310@gmail.com', '_blank')}
              >
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>
          
          {/* Profile image */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden shadow-glow border-4 border-white/20">
                <img 
                  src="./images/hero.jpg"
                  alt="Venkata Teja Y - Professional headshot"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -inset-4 bg-gradient-primary rounded-full blur-xl opacity-30 animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      <ResumeDownloadModal open={showDownloadModal} onOpenChange={setShowDownloadModal} />
    </section>
  );
};

export default Hero;
