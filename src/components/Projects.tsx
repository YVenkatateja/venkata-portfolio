import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ExternalLink, Github, Droplets, ShoppingCart, Users, Briefcase, BarChart3, Eye, Calendar, MapPin, Star, Code, Target, Database } from "lucide-react";
import { Link } from "react-router-dom";

const Projects = () => {
  const projects = [
    {
      title: "Cancer Prediction System",
      description: "Advanced machine learning model for cancer prediction using medical data analysis and pattern recognition to assist in early diagnosis and healthcare decision-making.",
      icon: Target,
      technologies: ["Python", "Scikit-learn", "Machine Learning", "HTML", "Data Analysis"],
      category: "Machine Learning & Healthcare",
      gradient: "from-red-500 to-pink-500",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=400&fit=crop",
      details: {
        description: "This project implements various machine learning algorithms to predict cancer based on medical parameters. The system analyzes patient data, medical history, and diagnostic indicators to provide early warning signals for potential cancer cases.",
        features: [
          "Multiple ML algorithms (SVM, Random Forest, Logistic Regression)",
          "Data preprocessing and feature engineering",
          "Model evaluation with cross-validation",
          "Interactive web interface for predictions",
          "Visualization of data patterns and correlations",
          "Comprehensive accuracy metrics and confusion matrices"
        ],
        duration: "3 months",
        team: "Solo project",
        status: "Live",
        liveUrl: "#",
        githubUrl: "https://github.com/YVenkatateja/Cancer-prediction"
      }
    },
    {
      title: "Comprehensive Data Analysis Projects",
      description: "A collection of advanced data analysis projects covering sales analytics, personal finance insights, workplace wellness, and cricket performance analysis with comprehensive visualizations.",
      icon: BarChart3,
      technologies: ["Python", "Pandas", "Data Visualization", "Jupyter", "Analytics"],
      category: "Data Science & Analytics",
      gradient: "from-blue-500 to-indigo-500",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
      details: {
        description: "This repository showcases diverse data science skills through multiple real-world projects. Each project demonstrates different aspects of data analysis from business intelligence to sports analytics.",
        features: [
          "Sales trend analysis with regional comparisons",
          "Personal finance budgeting and expense tracking",
          "Healthcare analytics for workplace wellness",
          "Cricket T20 performance analysis and statistics",
          "Interactive dashboards and visualizations",
          "Automated report generation"
        ],
        duration: "6 months",
        team: "Solo project",
        status: "Active",
        liveUrl: "#",
        githubUrl: "https://github.com/YVenkatateja/DataAnalysisProjects_venkat"
      }
    },
    {
      title: "Prodigy InfoTech Data Science Internship",
      description: "Complete data science internship portfolio including population analysis, EDA, customer behavior prediction, sentiment analysis, and traffic safety insights across 5 comprehensive projects.",
      icon: Database,
      technologies: ["Python", "Machine Learning", "Data Science", "NLP", "Analytics"],
      category: "Professional Data Science",
      gradient: "from-green-500 to-teal-500",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
      details: {
        description: "A comprehensive collection of 5 professional data science projects completed during internship at Prodigy InfoTech, showcasing expertise in various domains of data science and machine learning.",
        features: [
          "Task 1: Population data visualization with histograms and bar charts",
          "Task 2: Titanic dataset EDA with relationship analysis",
          "Task 3: Decision tree classifier for customer purchase prediction",
          "Task 4: Social media sentiment analysis with NLP",
          "Task 5: Traffic accident pattern analysis for road safety",
          "Professional documentation and presentation"
        ],
        duration: "2 months",
        team: "Solo intern",
        status: "Completed",
        liveUrl: "#",
        githubUrl: "https://github.com/YVenkatateja/YVenkatateja-PRODIGY_DS_01-INTERN-VENKAT-TASK-01"
      }
    },
    {
      title: "Nexes Info IT Solutions - Portfolio Website",
      description: "Professional portfolio website created during internship at Nexes Info IT Solutions, showcasing projects, skills, and professional experience with responsive design and modern UI/UX.",
      icon: Code,
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Web Development"],
      category: "Web Development",
      gradient: "from-purple-500 to-blue-500",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=400&fit=crop",
      details: {
        description: "A responsive and modern portfolio website designed to highlight technical skills, projects, and achievements. Built with clean HTML, CSS, and JavaScript to demonstrate web development capabilities.",
        features: [
          "Responsive design for all device types",
          "Interactive project showcase section",
          "Skills and technology proficiency display",
          "Professional contact and resume sections",
          "Clean and modern UI/UX design",
          "Fast loading and optimized performance"
        ],
        duration: "1 month",
        team: "Solo project",
        status: "Completed",
        liveUrl: "#",
        githubUrl: "https://github.com/YVenkatateja/Nexes-Internship-Website-Recreation-"
      }
    },
    {
      title: "HTML Resume Project",
      description: "Clean and professional HTML-based resume showcasing technical skills, education, and experience with semantic markup and responsive design principles.",
      icon: Users,
      technologies: ["HTML", "CSS", "Responsive Design", "Semantic Markup", "Web Standards"],
      category: "Web Development",
      gradient: "from-orange-500 to-red-500",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=400&fit=crop",
      details: {
        description: "A professional HTML resume project demonstrating clean code practices, semantic HTML structure, and responsive design. Built to showcase web development fundamentals and attention to detail.",
        features: [
          "Semantic HTML5 structure",
          "Professional styling with CSS3",
          "Fully responsive design",
          "Print-friendly layout",
          "Accessible and SEO-optimized",
          "Fast loading and lightweight"
        ],
        duration: "2 weeks",
        team: "Solo project",
        status: "Completed",
        liveUrl: "#",
        githubUrl: "https://github.com/YVenkatateja/html-resume"
      }
    },
    {
      title: "Learning and Exploration Repository",
      description: "Personal learning repository documenting various technologies, coding experiments, and skill development journey in software development and data science.",
      icon: Briefcase,
      technologies: ["Various Technologies", "Learning", "Experimentation", "Skill Development", "Documentation"],
      category: "Learning & Development",
      gradient: "from-teal-500 to-cyan-500",
      image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=800&h=400&fit=crop",
      details: {
        description: "A comprehensive learning repository where I document my journey in exploring new technologies, practicing coding concepts, and developing technical skills across various domains.",
        features: [
          "Technology exploration and experimentation",
          "Code practice and skill development",
          "Learning documentation and notes",
          "Project prototypes and proof of concepts",
          "Skill progression tracking",
          "Resource compilation and references"
        ],
        duration: "Ongoing",
        team: "Solo learning",
        status: "Active",
        liveUrl: "#",
        githubUrl: "https://github.com/YVenkatateja/Venkat"
      }
    }
  ];

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of innovative solutions spanning IoT, web development, and data science
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <Card key={index} className="shadow-card hover:shadow-glow transition-all duration-300 border-0 overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20`} />
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                    <Star className="h-3 w-3 mr-1" />
                    {project.details.status}
                  </Badge>
                </div>
              </div>
              
              <CardHeader className="pb-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${project.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <project.icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-xs font-medium">
                    {project.category}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed text-sm line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <Badge 
                      key={techIndex}
                      variant="secondary"
                      className="text-xs bg-gradient-to-r from-muted to-muted/50"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{project.technologies.length - 3} more
                    </Badge>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 hover:bg-primary hover:text-white transition-colors" asChild>
                    <a href={project.details.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" variant="default" className="flex-1 bg-gradient-primary shadow-card" asChild>
                    <a href={project.details.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Demo
                    </a>
                  </Button>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="secondary" className="px-3">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="text-2xl flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${project.gradient} flex items-center justify-center`}>
                            <project.icon className="h-5 w-5 text-white" />
                          </div>
                          {project.title}
                        </DialogTitle>
                        <DialogDescription className="text-base">
                          {project.details.description}
                        </DialogDescription>
                      </DialogHeader>
                      
                      <div className="space-y-6">
                        <div className="relative h-64 overflow-hidden rounded-lg">
                          <img 
                            src={project.image} 
                            alt={project.title}
                            className="w-full h-full object-cover"
                          />
                          <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10`} />
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                              <Star className="h-5 w-5 text-primary" />
                              Key Features
                            </h4>
                            <ul className="space-y-2">
                              {project.details.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start">
                                  <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                                  <span className="text-sm text-muted-foreground">{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div className="space-y-4">
                            <div className="space-y-3">
                              <div className="flex items-center gap-3">
                                <Calendar className="h-5 w-5 text-muted-foreground" />
                                <span className="text-sm">Duration: {project.details.duration}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <Users className="h-5 w-5 text-muted-foreground" />
                                <span className="text-sm">Team: {project.details.team}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <MapPin className="h-5 w-5 text-muted-foreground" />
                                <Badge variant="secondary" className="text-xs">
                                  {project.details.status}
                                </Badge>
                              </div>
                            </div>
                            
                            <div>
                              <h4 className="font-semibold mb-2">Technologies Used</h4>
                              <div className="flex flex-wrap gap-2">
                                {project.technologies.map((tech, techIndex) => (
                                  <Badge key={techIndex} variant="outline" className="text-xs">
                                    {tech}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            
                            <div className="flex gap-3 pt-4">
                              <Button variant="outline" className="flex-1" asChild>
                                <a href={project.details.githubUrl} target="_blank" rel="noopener noreferrer">
                                  <Github className="mr-2 h-4 w-4" />
                                  View Code
                                </a>
                              </Button>
                              <Button variant="default" className="flex-1 bg-gradient-primary" asChild>
                                <a href={project.details.liveUrl} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="mr-2 h-4 w-4" />
                                  Live Demo
                                </a>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Call to Action for Detailed Projects */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 via-background to-accent/10 rounded-2xl p-8 border border-border/50">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              Want to See More Technical Details?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Explore in-depth project breakdowns, technical challenges, innovative solutions, and the impact of my work. 
              Perfect for technical recruiters and hiring managers.
            </p>
            <Button asChild className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
              <Link to="/detailed-projects">
                <Eye className="mr-2 h-4 w-4" />
                Explore Project Deep Dive
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;