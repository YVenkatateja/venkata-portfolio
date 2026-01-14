import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, Users, Zap } from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Computer Science and Engineering",
      institution: "Hindustan University",
      period: "2022 - 2026",
      grade: "93%",
      status: "Pursuing",
      description: "Comprehensive computer science program with focus on software development, data structures, algorithms, and emerging technologies.",
      highlights: ["Academic Excellence", "Strong Technical Foundation", "Project-Based Learning"]
    },
    {
      degree: "Intermediate Education",
      institution: "Raju Junior College", 
      period: "2020 - 2022",
      grade: "92%",
      status: "Completed",
      description: "Science stream with Mathematics, Physics, and Chemistry. Built strong analytical and problem-solving foundation.",
      highlights: ["STEM Excellence", "Analytical Skills", "Mathematical Foundation"]
    },
    {
      degree: "Secondary Education",
      institution: "Raju High School",
      period: "2020",
      grade: "100%",
      status: "Completed", 
      description: "Outstanding academic performance with perfect score. Demonstrated exceptional dedication and learning ability.",
      highlights: ["Perfect Score", "Academic Leadership", "Consistent Excellence"]
    }
  ];

  const achievements = [
    {
      icon: Award,
      title: "Physics Olympiad Winner",
      description: "1st Prize in Physics Olympiad competition",
      category: "Academic Excellence"
    },
    {
      icon: Users,
      title: "NCC Certification",
      description: "A&B Certificate in National Cadet Corps",
      category: "Leadership & Service"
    },
    {
      icon: Zap,
      title: "NSS Volunteer",
      description: "Active participation in National Service Scheme",
      category: "Community Service"
    },
    {
      icon: Users,
      title: "Sports Club Member",
      description: "Annual Sports Club participation as Sport Player",
      category: "Athletics"
    }
  ];

  return (
    <section id="education" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Education & Achievements
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Strong academic foundation with consistent excellence and diverse extracurricular involvement
          </p>
        </div>

        {/* Education Timeline */}
        <div className="max-w-4xl mx-auto mb-16">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">Academic Journey</h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-primary hidden md:block" />
            
            <div className="space-y-8">
              {education.map((edu, index) => (
                <div key={index} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-gradient-primary rounded-full shadow-glow hidden md:block" />
                  
                  <Card className="md:ml-16 shadow-card hover:shadow-glow transition-all duration-300 border-0">
                    <CardHeader className="pb-4">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <div className="bg-gradient-primary p-2 rounded-lg shadow-glow mt-1">
                            <GraduationCap className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-xl font-bold text-foreground mb-2">
                              {edu.degree}
                            </CardTitle>
                            <p className="text-primary font-semibold">{edu.institution}</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-start lg:items-end gap-2">
                          <Badge variant="outline" className="bg-gradient-to-r from-primary/10 to-accent/10">
                            {edu.period}
                          </Badge>
                          <div className="flex gap-2">
                            <Badge variant="secondary" className="bg-green-100 text-green-800">
                              {edu.grade}
                            </Badge>
                            <Badge variant={edu.status === "Pursuing" ? "default" : "secondary"}>
                              {edu.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {edu.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {edu.highlights.map((highlight, highlightIndex) => (
                          <Badge 
                            key={highlightIndex}
                            variant="outline"
                            className="text-primary border-primary/30"
                          >
                            {highlight}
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

        {/* Achievements Grid */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">Extracurricular Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {achievements.map((achievement, index) => (
              <Card key={index} className="shadow-card hover:shadow-glow transition-all duration-300 border-0 text-center">
                <CardContent className="p-6">
                  <div className="bg-gradient-secondary p-3 rounded-lg w-fit mx-auto mb-4 shadow-glow">
                    <achievement.icon className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">
                    {achievement.title}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    {achievement.description}
                  </p>
                  <Badge variant="outline" className="text-xs">
                    {achievement.category}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;