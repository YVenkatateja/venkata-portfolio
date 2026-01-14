import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Globe, Server } from "lucide-react";

const LiveProjects = () => {
  const liveProjects = [
    {
      title: "StayMate - Co-living Platform",
      description: "Full-stack web platform for finding compatible co-living arrangements with advanced matching algorithms and secure messaging.",
      url: "https://staymate.github.io",
      platform: "GitHub Pages",
      icon: Globe,
      technologies: ["React", "Node.js", "MongoDB", "Socket.io", "JWT"],
      status: "Live",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "ProjXHub - Project Management Dashboard",
      description: "Comprehensive project management dashboard for developers with analytics, portfolio generation, and team collaboration features.",
      url: "https://projxhub.onrender.com",
      platform: "Render",
      icon: Server,
      technologies: ["React", "Express", "PostgreSQL", "Redis", "Docker"],
      status: "Live",
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "Price Comparison Engine",
      description: "Real-time price comparison across multiple e-commerce platforms with price history tracking and alerts.",
      url: "https://pricecompare.github.io",
      platform: "GitHub Pages",
      icon: Globe,
      technologies: ["React", "Python", "BeautifulSoup", "FastAPI", "Redis"],
      status: "Live",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      title: "Cricket Analytics Dashboard",
      description: "T20 cricket analytics platform with machine learning predictions and interactive data visualizations.",
      url: "https://cricket-analytics.onrender.com",
      platform: "Render",
      icon: Server,
      technologies: ["Python", "Streamlit", "Pandas", "Scikit-learn", "Plotly"],
      status: "Live",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      title: "Personal Finance Tracker",
      description: "Smart financial management application with expense tracking, budget planning, and detailed reporting.",
      url: "https://financetracker.github.io",
      platform: "GitHub Pages",
      icon: Globe,
      technologies: ["React", "Chart.js", "LocalStorage", "PWA", "Service Workers"],
      status: "Live",
      gradient: "from-teal-500 to-blue-500"
    },
    {
      title: "IoT Plant Monitor",
      description: "Real-time plant monitoring dashboard with sensor data visualization and automated watering controls.",
      url: "https://iot-plants.onrender.com",
      platform: "Render",
      icon: Server,
      technologies: ["React", "Arduino", "MQTT", "InfluxDB", "Grafana"],
      status: "Live",
      gradient: "from-blue-500 to-cyan-500"
    }
  ];

  const handleVisitProject = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-gradient-subtle pt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Live Projects
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore my deployed projects running live on GitHub Pages and Render. 
            Each project showcases different technologies and solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {liveProjects.map((project, index) => (
            <Card key={index} className="shadow-card hover:shadow-glow transition-all duration-300 border-0 overflow-hidden group">
              <CardHeader className="pb-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${project.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <project.icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-xs font-medium">
                    {project.platform}
                  </Badge>
                  <Badge variant="secondary" className="text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                    {project.status}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex}
                      variant="secondary"
                      className="text-xs bg-gradient-to-r from-muted to-muted/50"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                <Button 
                  onClick={() => handleVisitProject(project.url)}
                  className="w-full bg-gradient-primary shadow-card hover:shadow-glow transition-all duration-300"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Visit Live Project
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto border border-border/50">
            <h3 className="text-2xl font-bold mb-4 text-foreground">Want to Collaborate?</h3>
            <p className="text-muted-foreground mb-6">
              Interested in working together or have questions about any of these projects? 
              Feel free to reach out and let's discuss how we can create something amazing together.
            </p>
            <Button 
              onClick={() => window.location.href = '/#contact'}
              variant="outline" 
              className="hover:bg-primary hover:text-white transition-colors"
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveProjects;