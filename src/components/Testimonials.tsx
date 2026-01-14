import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Senior Data Scientist at TechCorp",
      company: "TechCorp",
      avatar: "SJ",
      rating: 5,
      text: "Venkata's analytical skills and attention to detail are exceptional. His work on our machine learning project exceeded expectations and delivered actionable insights that drove real business value."
    },
    {
      name: "Michael Chen",
      role: "UI/UX Design Lead",
      company: "NEXES INFO IT",
      avatar: "MC",
      rating: 5,
      text: "Working with Venkata was a pleasure. His design thinking and technical implementation skills created user interfaces that were both beautiful and highly functional. A true professional."
    },
    {
      name: "Dr. Priya Sharma",
      role: "Project Supervisor",
      company: "Hindustan University",
      avatar: "PS",
      rating: 5,
      text: "Venkata consistently demonstrates excellent problem-solving abilities and leadership qualities. His academic performance and project outcomes reflect his dedication to excellence."
    }
  ];

  return (
    <section className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            What People Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Testimonials from colleagues, mentors, and collaborators who have worked with me
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="shadow-card hover:shadow-glow transition-all duration-300 border-0 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <div className="relative mb-6">
                  <Quote className="h-8 w-8 text-primary/30 absolute -top-2 -left-2" />
                  <p className="text-muted-foreground italic leading-relaxed pl-6">
                    "{testimonial.text}"
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src="" alt={testimonial.name} />
                    <AvatarFallback className="bg-gradient-primary text-white font-semibold">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    <p className="text-xs text-primary font-medium">{testimonial.company}</p>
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

export default Testimonials;