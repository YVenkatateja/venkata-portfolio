import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Linkedin, Github, MapPin, Send } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9059860460",
      href: "tel:+919059860460"
    },
    {
      icon: Mail,
      label: "Email", 
      value: "venkatateja310@gmail.com",
      href: "mailto:venkatateja310@gmail.com"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Venkata Teja Y",
      href: "https://linkedin.com/in/vanamala-venkata-teja-21b910262"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "YVenkataTeja",
      href: "https://github.com/YVenkataTeja"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
            Let's Work Together
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Ready to collaborate on innovative projects? Let's connect and create something amazing together.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="text-white">
              <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
              <p className="text-white/90 mb-8 leading-relaxed">
                I'm always excited to discuss new opportunities, innovative projects, or potential collaborations. 
                Whether you're looking for a data scientist, full-stack developer, or just want to connect, feel free to reach out!
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((contact, index) => (
                <a
                  key={index}
                  href={contact.href}
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="block"
                >
                  <Card className="bg-white/10 border-white/20 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="bg-gradient-primary p-3 rounded-lg shadow-glow">
                          <contact.icon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="text-white/70 text-sm">{contact.label}</p>
                          <p className="text-white font-semibold">{contact.value}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              ))}
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="h-5 w-5 text-primary-glow" />
                <h4 className="text-white font-semibold">Currently Based</h4>
              </div>
              <p className="text-white/90">
                Chennai, Tamil Nadu, India
              </p>
              <p className="text-white/70 text-sm mt-2">
                Open to remote opportunities and relocation
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm shadow-glow">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white/90 text-sm font-medium mb-2 block">
                      First Name
                    </label>
                    <Input 
                      placeholder="John"
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:border-primary-glow"
                    />
                  </div>
                  <div>
                    <label className="text-white/90 text-sm font-medium mb-2 block">
                      Last Name
                    </label>
                    <Input 
                      placeholder="Doe"
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:border-primary-glow"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="text-white/90 text-sm font-medium mb-2 block">
                    Email
                  </label>
                  <Input 
                    type="email"
                    placeholder="john.doe@example.com"
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:border-primary-glow"
                  />
                </div>
                
                <div>
                  <label className="text-white/90 text-sm font-medium mb-2 block">
                    Subject
                  </label>
                  <Input 
                    placeholder="Project collaboration opportunity"
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:border-primary-glow"
                  />
                </div>
                
                <div>
                  <label className="text-white/90 text-sm font-medium mb-2 block">
                    Message
                  </label>
                  <Textarea 
                    placeholder="Tell me about your project or how we can work together..."
                    rows={5}
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:border-primary-glow resize-none"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-gradient-primary shadow-glow hover:scale-105 transition-transform duration-200"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;