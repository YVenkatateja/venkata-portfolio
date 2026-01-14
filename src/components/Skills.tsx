import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Skills = () => {
  const skillCategories = [
    {
      category: "Programming Languages",
      skills: ["Python Core", "Java", "JavaScript", "SQL"],
      gradient: "from-primary to-primary-glow"
    },
    {
      category: "Data Science & Analytics", 
      skills: ["Machine Learning", "Data Analysis", "Statistical Analysis", "Data Interpretation", "MongoDB"],
      gradient: "from-accent to-primary"
    },
    {
      category: "Web Development",
      skills: ["Full Stack Development", "UI/UX Design", "Responsive Design", "Spring Boot"],
      gradient: "from-secondary to-accent"
    },
    {
      category: "Tools & Technologies",
      skills: ["Microsoft Excel", "Power BI", "Git/GitHub", "Database Management"],
      gradient: "from-primary-glow to-accent"
    },
    {
      category: "Emerging Technologies",
      skills: ["Cyber Security", "IoT Development", "AI/ML", "Azure Cloud Services"],
      gradient: "from-accent to-secondary"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit spanning data science, full-stack development, and emerging technologies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {skillCategories.map((category, index) => (
            <Card key={index} className="shadow-card hover:shadow-glow transition-all duration-300 border-0 overflow-hidden">
              <CardHeader className={`bg-gradient-to-r ${category.gradient} text-white`}>
                <CardTitle className="text-lg font-semibold text-center">
                  {category.category}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex}
                      variant="secondary" 
                      className="bg-gradient-to-r from-muted to-muted/50 text-foreground hover:shadow-card transition-all duration-200"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Certifications highlight */}
        <div className="mt-16">
          <Card className="bg-gradient-primary shadow-glow border-0 overflow-hidden">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">
                Professional Certifications
              </h3>
              <p className="text-white/90 mb-6 text-lg">
                Continuously expanding expertise through industry-recognized certifications
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  "HackerRank Python & Java",
                  "UX/UI Design - Nexes Tech", 
                  "Web Development - Intrainz Tech",
                  "Machine Learning - Prodigy Tech",
                  "Data Science & ML - Vcodez",
                  "AI Azure Agents (Ongoing)"
                ].map((cert, index) => (
                  <Badge key={index} variant="outline" className="border-white/30 text-white hover:bg-white/10">
                    {cert}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;