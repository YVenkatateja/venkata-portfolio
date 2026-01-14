import { Card, CardContent } from "@/components/ui/card";
import { Code, Database, Brain, Trophy } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Full Stack Development",
      description: "Proficient in Python, Java, and JavaScript with experience in building responsive web applications and robust backend systems."
    },
    {
      icon: Database,
      title: "Data Science & Analytics",
      description: "Skilled in data interpretation, statistical analysis, and machine learning with hands-on experience in real-world projects."
    },
    {
      icon: Brain,
      title: "Problem Solving",
      description: "Strong analytical mindset focused on delivering innovative solutions through continuous learning and technical expertise."
    },
    {
      icon: Trophy,
      title: "Academic Excellence",
      description: "Currently pursuing B.Tech in Computer Science with 93% at Hindustan University. Physics Olympiad Winner with strong foundation in STEM."
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A passionate computer science student and emerging professional with a strong foundation in data science, 
            full-stack development, and innovative problem-solving. Always eager to learn and apply new technologies 
            to create meaningful impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {highlights.map((item, index) => (
            <Card key={index} className="shadow-card hover:shadow-glow transition-all duration-300 border-0 bg-gradient-to-br from-card to-card/50">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-primary p-3 rounded-lg shadow-glow">
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-secondary p-8 rounded-2xl max-w-4xl mx-auto shadow-card">
            <h3 className="text-2xl font-bold text-white mb-4">
              Languages & Communication
            </h3>
            <p className="text-white/90 text-lg">
              Fluent in <span className="font-semibold text-primary-glow">English, Hindi, Telugu, and Tamil</span> - 
              enabling effective communication in diverse, multicultural environments and global tech teams.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;