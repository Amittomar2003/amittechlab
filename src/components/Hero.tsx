import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import resumeAsset from "@/assets/resume.pdf.asset.json";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-4">
              Hi, I'm <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">Amit Tomar</span>
            </h1>
            
            <h2 className="text-xl lg:text-2xl text-muted-foreground mb-6 font-medium">
              Data Analyst & Business Intelligence Specialist
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              Detail-oriented Data Analyst with hands-on experience in SQL, Excel, Python, and Power BI. 
              Passionate about transforming raw data into actionable insights that drive business decisions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button size="lg" className="group shadow-md">
                View My Work
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <a href={resumeAsset.url} download="Amit_Tomar_Resume.pdf">
                <Button variant="outline" size="lg">
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </Button>
              </a>
            </div>
            
            <div className="flex gap-4 justify-center lg:justify-start">
              <Button variant="ghost" size="icon" aria-label="Email Amit" className="text-primary hover:bg-accent/20 h-12 w-12">
                <Mail className="h-5 w-5" />
              </Button>
              <a href="https://www.linkedin.com/in/amit-tomar-47583a2a7" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="icon" aria-label="Amit on LinkedIn" className="text-primary hover:bg-accent/20 h-12 w-12">
                  <Linkedin className="h-5 w-5" />
                </Button>
              </a>
              <Button variant="ghost" size="icon" aria-label="Amit on GitHub" className="text-primary hover:bg-accent/20 h-12 w-12">
                <Github className="h-5 w-5" />
              </Button>
            </div>
          </div>
          
          <div className="hidden lg:block animate-slide-up">
            <div className="relative">
              <div className="relative bg-card rounded-3xl p-8 border border-border shadow-lg">
                <h3 className="text-foreground text-xl font-semibold mb-6">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Projects Completed</span>
                    <span className="text-2xl font-bold text-foreground">15+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Data Sources Analyzed</span>
                    <span className="text-2xl font-bold text-foreground">50+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Efficiency Improvement</span>
                    <span className="text-2xl font-bold text-primary">25%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Cancellation Reduction</span>
                    <span className="text-2xl font-bold text-primary">20%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary/70 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;