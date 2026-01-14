import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, Calendar, MapPin } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      role: "UI/UX Designer",
      company: "NEXES INFO IT SOLUTIONS",
      period: "1st SEP 2024 – 1st OCT 2024",
      description: "Developed School Web Applications with focus on user experience and interface design. Created intuitive and responsive designs that enhanced user engagement and accessibility.",
      skills: ["UI/UX Design", "Web Applications", "User Research", "Prototyping"]
    },
    {
      role: "Web Developer", 
      company: "INTRAINZ",
      period: "1st JUL 2023 – 1st AUG 2023",
      description: "Developed responsive websites and enhanced user interfaces. Worked on full-stack development projects that improved user experience and functionality.",
      skills: ["Web Development", "Responsive Design", "Frontend", "Backend"]
    },
    {
      role: "Data Science Intern",
      company: "PRODIGY INFO TECH", 
      period: "1st OCT 2024 – 31st OCT 2024",
      description: "Applied machine learning to real-world data science projects. Worked on data analysis, model development, and insights generation for business applications.",
      skills: ["Machine Learning", "Data Analysis", "Python", "Statistical Analysis"]
    },
    {
      role: "Data Science Specialist",
      company: "VCODEZ",
      period: "JUNE 2025",
      description: "Analyzed datasets to uncover trends and insights. Developed data-driven solutions and visualization tools to support business decision-making processes.",
      skills: ["Data Analytics", "Trend Analysis", "Visualization", "Business Intelligence"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Professional Experience
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Hands-on experience across UI/UX design, web development, and data science domains
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-primary hidden md:block" />
            
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-gradient-primary rounded-full shadow-glow hidden md:block" />
                  
                  <Card className="md:ml-16 shadow-card hover:shadow-glow transition-all duration-300 border-0">
                    <CardHeader className="pb-4">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <div>
                          <CardTitle className="text-xl font-bold text-foreground mb-2">
                            {exp.role}
                          </CardTitle>
                          <div className="flex items-center gap-2 text-primary mb-2">
                            <Building className="h-4 w-4" />
                            <span className="font-semibold">{exp.company}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span className="text-sm font-medium">{exp.period}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill, skillIndex) => (
                          <Badge 
                            key={skillIndex}
                            variant="secondary"
                            className="bg-gradient-to-r from-primary/10 to-accent/10 text-foreground"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;