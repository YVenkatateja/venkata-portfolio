import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Download, MessageCircle, Github, ExternalLink } from "lucide-react";
import ResumeDownloadModal from "./ResumeDownloadModal";

const CallToAction = () => {
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  return (
    <section className="py-20 bg-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
            Ready to Build Something Amazing?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            Let's collaborate on your next project. Whether you need data insights, 
            web development, or innovative solutions, I'm here to help bring your vision to life.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="bg-gradient-primary p-3 rounded-full w-fit mx-auto mb-4 shadow-glow">
                  <Download className="h-6 w-6 text-white" />
                </div>
                <Button 
                  variant="ghost" 
                  className="text-white hover:text-primary-glow w-full"
                  onClick={() => setShowDownloadModal(true)}
                >
                  Download Resume
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="bg-gradient-primary p-3 rounded-full w-fit mx-auto mb-4 shadow-glow">
                  <MessageCircle className="h-6 w-6 text-white" />
                </div>
                <Button 
                  variant="ghost" 
                  className="text-white hover:text-primary-glow w-full"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Let's Chat
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="bg-gradient-primary p-3 rounded-full w-fit mx-auto mb-4 shadow-glow">
                  <Github className="h-6 w-6 text-white" />
                </div>
                <Button 
                  variant="ghost" 
                  className="text-white hover:text-primary-glow w-full"
                  onClick={() => window.open('https://github.com/YVenkataTeja', '_blank')}
                >
                  View GitHub
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="bg-gradient-primary p-3 rounded-full w-fit mx-auto mb-4 shadow-glow">
                  <ExternalLink className="h-6 w-6 text-white" />
                </div>
                <Button 
                  variant="ghost" 
                  className="text-white hover:text-primary-glow w-full"
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Live Projects
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 shadow-glow hover:scale-105 transition-transform duration-200"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <MessageCircle className="h-5 w-5 mr-2" />
              Start a Conversation
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm hover:scale-105 transition-transform duration-200"
              onClick={() => setShowDownloadModal(true)}
            >
              <Download className="h-5 w-5 mr-2" />
              Get My Resume
            </Button>
          </div>
        </div>
      </div>

      <ResumeDownloadModal open={showDownloadModal} onOpenChange={setShowDownloadModal} />
    </section>
  );
};

export default CallToAction;
