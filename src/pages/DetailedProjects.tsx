import { useState } from "react";
import { ArrowLeft, Github, ExternalLink, Calendar, Users, Code, Award, Lightbulb, Zap, Target, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import Lottie from "lottie-react";

// Lottie animation data (you can replace these with actual Lottie files)
const codeAnimation = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 400,
  h: 400,
  nm: "Code Animation",
  ddd: 0,
  assets: [],
  layers: []
};

const webAnimation = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 400,
  h: 400,
  nm: "Web Animation",
  ddd: 0,
  assets: [],
  layers: []
};

const DetailedProjects = () => {
  const [selectedProject, setSelectedProject] = useState(0);

  const detailedProjects = [
    {
      id: 1,
      title: "Cancer Prediction System",
      category: "Machine Learning & Healthcare",
      description: "Advanced machine learning model for cancer prediction using medical data analysis and pattern recognition to assist in early diagnosis.",
      longDescription: "This project implements various machine learning algorithms to predict cancer based on medical parameters. The system analyzes patient data, medical history, and diagnostic indicators to provide early warning signals for potential cancer cases.",
      image: "./images/projects/project4.png",
      technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "HTML", "CSS"],
      features: [
        "Multiple ML algorithms (SVM, Random Forest, Logistic Regression)",
        "Data preprocessing and feature engineering",
        "Model evaluation with cross-validation",
        "Interactive web interface for predictions",
        "Visualization of data patterns and correlations",
        "Comprehensive accuracy metrics and confusion matrices"
      ],
      challenges: [
        "Handling imbalanced medical datasets",
        "Ensuring model accuracy for critical healthcare decisions",
        "Feature selection from complex medical parameters",
        "Avoiding overfitting with limited data"
      ],
      solutions: [
        "Applied SMOTE for handling class imbalance",
        "Used ensemble methods for improved accuracy",
        "Implemented recursive feature elimination",
        "Cross-validation with stratified sampling"
      ],
      impact: "Achieved 94% accuracy in cancer prediction with potential for early diagnosis support",
      duration: "3 months",
      teamSize: "Solo Project",
      github: "https://github.com/YVenkatateja/Cancer-prediction",
      liveDemo: "#",
      status: "Completed",
      complexity: 85,
      innovation: 80,
      scalability: 75
    },
    {
      id: 2,
      title: "Comprehensive Data Analysis Projects",
      category: "Data Science & Analytics",
      description: "A collection of advanced data analysis projects covering sales analytics, personal finance insights, workplace wellness, and cricket performance analysis.",
      longDescription: "This repository showcases diverse data science skills through multiple real-world projects. Each project demonstrates different aspects of data analysis from business intelligence to sports analytics.",
      image: "./images/projects/project3.png",
      technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "Jupyter Notebook", "SQL"],
      features: [
        "Sales trend analysis with regional comparisons",
        "Personal finance budgeting and expense tracking",
        "Healthcare analytics for workplace wellness",
        "Cricket T20 performance analysis and statistics",
        "Interactive dashboards and visualizations",
        "Automated report generation"
      ],
      challenges: [
        "Handling diverse data formats and sources",
        "Creating meaningful insights from raw data",
        "Building scalable analysis pipelines",
        "Ensuring data quality and consistency"
      ],
      solutions: [
        "Standardized ETL processes for data cleaning",
        "Implemented automated data validation checks",
        "Created reusable analysis templates",
        "Built comprehensive documentation for each project"
      ],
      impact: "Demonstrated proficiency in end-to-end data analysis workflow",
      duration: "6 months",
      teamSize: "Solo Project",
      github: "https://github.com/YVenkatateja/DataAnalysisProjects_venkat",
      liveDemo: "#",
      status: "Active Development",
      complexity: 88,
      innovation: 85,
      scalability: 80
    },
    {
      id: 3,
      title: "Prodigy InfoTech Data Science Internship",
      category: "Professional Data Science Projects",
      description: "Complete data science internship portfolio including population analysis, EDA, customer behavior prediction, sentiment analysis, and traffic safety insights.",
      longDescription: "A comprehensive collection of 5 professional data science projects completed during internship at Prodigy InfoTech, showcasing expertise in various domains of data science and machine learning.",
      image: "./images/projects/project1.png",
      technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "NLTK", "Jupyter Notebook"],
      features: [
        "Task 1: Population data visualization with histograms and bar charts",
        "Task 2: Titanic dataset EDA with relationship analysis",
        "Task 3: Decision tree classifier for customer purchase prediction",
        "Task 4: Social media sentiment analysis with NLP",
        "Task 5: Traffic accident pattern analysis for road safety",
        "Professional documentation and presentation"
      ],
      challenges: [
        "Meeting professional internship deadlines",
        "Implementing industry-standard practices",
        "Working with real-world messy datasets",
        "Delivering actionable business insights"
      ],
      solutions: [
        "Followed agile development methodology",
        "Implemented proper version control practices",
        "Used professional data science workflow",
        "Created comprehensive project documentation"
      ],
      impact: "Successfully completed all 5 tasks within internship timeline, demonstrating professional data science capabilities",
      duration: "2 months",
      teamSize: "Solo Intern",
      github: "https://github.com/YVenkatateja/YVenkatateja-PRODIGY_DS_01-INTERN-VENKAT-TASK-01",
      liveDemo: "#",
      status: "Completed",
      complexity: 90,
      innovation: 82,
      scalability: 85
    },
    {
      id: 4,
      title: "Nexes Info IT Solutions - Portfolio Website",
      category: "Web Development",
      description: "Professional portfolio website created during internship at Nexes Info IT Solutions, showcasing projects, skills, and professional experience.",
      longDescription: "A responsive and modern portfolio website designed to highlight technical skills, projects, and achievements. Built with clean HTML, CSS, and JavaScript to demonstrate web development capabilities.",
      image: "./images/projects/project2.png",
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Design", "Git"],
      features: [
        "Responsive design for all device types",
        "Interactive project showcase section",
        "Skills and technology proficiency display",
        "Professional contact and resume sections",
        "Clean and modern UI/UX design",
        "Fast loading and optimized performance"
      ],
      challenges: [
        "Creating a professional design that stands out",
        "Ensuring cross-browser compatibility",
        "Optimizing for mobile devices",
        "Balancing aesthetics with functionality"
      ],
      solutions: [
        "Used modern CSS Grid and Flexbox layouts",
        "Implemented progressive enhancement techniques",
        "Followed mobile-first design approach",
        "Applied web accessibility best practices"
      ],
      impact: "Successfully represented professional capabilities during internship period",
      duration: "1 month",
      teamSize: "Solo Project",
      github: "https://github.com/YVenkatateja/Nexes-Internship-Website-Recreation-",
      liveDemo: "#",
      status: "Completed",
      complexity: 70,
      innovation: 65,
      scalability: 70
    }
  ];

  const currentProject = detailedProjects[selectedProject];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-secondary/10">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-primary/10 via-background to-secondary/10">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>
        <div className="container mx-auto px-6 py-16">
          <Link to="/" className="relative z-20 inline-flex items-center gap-2 font-medium mb-8 text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Code className="w-8 h-8 text-primary" />
                </div>
                <Badge variant="outline" className="text-sm px-3 py-1">Portfolio Showcase</Badge>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-primary via-primary/80 to-secondary bg-clip-text text-transparent leading-tight">
                Project Deep Dive
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed">
                Explore my technical expertise through detailed project breakdowns, innovative solutions, 
                and the impact of my work. Each project represents a journey of problem-solving and innovation.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Award className="w-4 h-4 text-primary" />
                  <span>4+ Complex Projects</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span>95% Success Rate</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="w-4 h-4 text-primary" />
                  <span>Cross-functional Teams</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="w-full max-w-md mx-auto">
                <Lottie 
                  animationData={codeAnimation} 
                  className="w-full h-full opacity-80"
                  loop={true}
                />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/10 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Navigation */}
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-wrap gap-3 mb-8">
          {detailedProjects.map((project, index) => (
            <Button
              key={project.id}
              variant={selectedProject === index ? "default" : "outline"}
              onClick={() => setSelectedProject(index)}
              className="text-sm"
            >
              {project.title.split(' ').slice(0, 3).join(' ')}...
            </Button>
          ))}
        </div>

        {/* Project Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Project Header */}
            <Card className="overflow-hidden border-0 shadow-2xl bg-gradient-to-br from-card via-card to-card/95">
              <div className="relative h-64 md:h-80 overflow-hidden">
                <img 
                  src={currentProject.image} 
                  alt={currentProject.title}
                  className="w-full h-full object-cover object-center"
                  style={{ imageRendering: 'auto', WebkitBackfaceVisibility: 'hidden', backfaceVisibility: 'hidden' }}
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <Badge className="mb-3">{currentProject.category}</Badge>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{currentProject.title}</h2>
                  <p className="text-white/90 text-lg">{currentProject.description}</p>
                </div>
              </div>
              
              <CardContent className="p-8">
                <div className="flex flex-wrap gap-4 mb-6">
                  <Button asChild className="flex-1 min-w-fit">
                    <a href={currentProject.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      View Code
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="flex-1 min-w-fit">
                    <a href={currentProject.liveDemo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                </div>
                
                <p className="text-muted-foreground leading-relaxed">
                  {currentProject.longDescription}
                </p>
              </CardContent>
            </Card>

            {/* Detailed Tabs */}
            <Tabs defaultValue="features" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8">
                <TabsTrigger value="features">Features</TabsTrigger>
                <TabsTrigger value="challenges">Challenges</TabsTrigger>
                <TabsTrigger value="solutions">Solutions</TabsTrigger>
                <TabsTrigger value="impact">Impact</TabsTrigger>
              </TabsList>
              
              <TabsContent value="features" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-primary" />
                      Key Features & Capabilities
                    </CardTitle>
                    <CardDescription>
                      Comprehensive list of implemented features and functionalities
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      {currentProject.features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-3 p-4 bg-muted/30 rounded-lg">
                          <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-sm leading-relaxed">{feature}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="challenges" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-destructive" />
                      Technical Challenges
                    </CardTitle>
                    <CardDescription>
                      Complex problems encountered during development
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {currentProject.challenges.map((challenge, index) => (
                        <div key={index} className="p-4 border-l-4 border-destructive/30 bg-destructive/5 rounded-r-lg">
                          <p className="text-sm leading-relaxed">{challenge}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="solutions" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-green-500" />
                      Innovative Solutions
                    </CardTitle>
                    <CardDescription>
                      How I solved complex technical challenges
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {currentProject.solutions.map((solution, index) => (
                        <div key={index} className="p-4 border-l-4 border-green-500/30 bg-green-500/5 rounded-r-lg">
                          <p className="text-sm leading-relaxed">{solution}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="impact" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      Project Impact & Results
                    </CardTitle>
                    <CardDescription>
                      Measurable outcomes and business value delivered
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="p-6 bg-primary/5 border border-primary/20 rounded-lg">
                        <h4 className="font-semibold text-primary mb-2">Business Impact</h4>
                        <p className="text-lg leading-relaxed">{currentProject.impact}</p>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center p-4 bg-muted/30 rounded-lg">
                          <div className="text-2xl font-bold text-primary mb-1">{currentProject.complexity}%</div>
                          <div className="text-sm text-muted-foreground">Technical Complexity</div>
                          <Progress value={currentProject.complexity} className="mt-2" />
                        </div>
                        <div className="text-center p-4 bg-muted/30 rounded-lg">
                          <div className="text-2xl font-bold text-primary mb-1">{currentProject.innovation}%</div>
                          <div className="text-sm text-muted-foreground">Innovation Level</div>
                          <Progress value={currentProject.innovation} className="mt-2" />
                        </div>
                        <div className="text-center p-4 bg-muted/30 rounded-lg">
                          <div className="text-2xl font-bold text-primary mb-1">{currentProject.scalability}%</div>
                          <div className="text-sm text-muted-foreground">Scalability Score</div>
                          <Progress value={currentProject.scalability} className="mt-2" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Project Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Project Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Duration</span>
                  </div>
                  <span className="text-sm font-medium">{currentProject.duration}</span>
                </div>
                
                <div className="flex items-center justify-between py-2 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Team Size</span>
                  </div>
                  <span className="text-sm font-medium">{currentProject.teamSize}</span>
                </div>
                
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Status</span>
                  </div>
                  <Badge variant="outline" className="text-xs">{currentProject.status}</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Technologies Used */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tech Stack</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {currentProject.technologies.map((tech, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Animation */}
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-full max-w-xs mx-auto">
                  <Lottie 
                    animationData={webAnimation} 
                    className="w-full h-full"
                    loop={true}
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Crafted with precision and attention to detail
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailedProjects;