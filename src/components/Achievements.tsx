import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award, Target, TrendingUp, Users, Code } from "lucide-react";

const Achievements = () => {
  const achievements = [
    {
      icon: Trophy,
      title: "Physics Olympiad Winner",
      category: "Academic Excellence",
      description: "Secured top position in National Physics Olympiad, demonstrating strong analytical and problem-solving skills",
      year: "2022",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: Award,
      title: "93% Academic Performance",
      category: "University Recognition",
      description: "Maintaining exceptional academic standards in Computer Science B.Tech program at Hindustan University",
      year: "2023-2024",
      color: "from-blue-500 to-purple-500"
    },
    {
      icon: Code,
      title: "Multiple Live Projects",
      category: "Technical Achievement",
      description: "Successfully deployed and maintained multiple web applications on GitHub Pages and Render platform",
      year: "2024",
      color: "from-green-500 to-teal-500"
    },
    {
      icon: Target,
      title: "Data Science Certification",
      category: "Professional Development",
      description: "Completed comprehensive data science program with hands-on machine learning project implementation",
      year: "2024",
      color: "from-purple-500 to-pink-500"
    }
  ];

  const stats = [
    { number: "4+", label: "Internships Completed", icon: Users },
    { number: "10+", label: "Projects Built", icon: Code },
    { number: "93%", label: "Academic Score", icon: TrendingUp },
    { number: "4", label: "Languages Spoken", icon: Award }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Achievements & Recognition
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Milestones that reflect my commitment to excellence and continuous growth
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center shadow-card hover:shadow-glow transition-all duration-300 border-0">
              <CardContent className="p-6">
                <div className="bg-gradient-primary p-3 rounded-full w-fit mx-auto mb-4 shadow-glow">
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {achievements.map((achievement, index) => (
            <Card key={index} className="shadow-card hover:shadow-glow transition-all duration-300 border-0 overflow-hidden">
              <CardContent className="p-0">
                <div className={`bg-gradient-to-r ${achievement.color} p-6 text-white`}>
                  <div className="flex items-center gap-4">
                    <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                      <achievement.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <Badge variant="secondary" className="bg-white/20 text-white border-white/30 mb-2">
                        {achievement.category}
                      </Badge>
                      <h3 className="text-xl font-bold">{achievement.title}</h3>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {achievement.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-primary border-primary/30">
                      {achievement.year}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;