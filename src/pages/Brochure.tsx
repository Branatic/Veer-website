import { Download, FileText, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';

export default function Brochure() {
  return (
    <div className="py-16">
      <section className="container mx-auto px-4 text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">
          Download Our <span className="gradient-primary bg-clip-text text-transparent">Portfolio</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-slide-up">
          Get a comprehensive overview of our projects, capabilities, and client testimonials in our official company portfolio.
        </p>
      </section>

      <section className="container mx-auto px-4">
        <Card className="max-w-2xl mx-auto shadow-lg hover:shadow-xl transition-shadow animate-scale-in">
          <CardHeader>
            <CardTitle className="flex items-center justify-center text-2xl text-foreground">
              <FileText className="w-8 h-8 mr-3 text-primary" />
              Vijayrachna Infra Solutions Portfolio
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground mb-8">
              This document contains detailed case studies, project highlights, and technical specifications of our work.
            </p>
            <Button size="lg" className="gradient-primary text-white hover:shadow-glow transition-smooth">
              <Download className="w-5 h-5 mr-2" />
              Download PDF (15 MB)
            </Button>
            <div className="mt-8">
              <Link to="/projects" className="text-sm text-primary hover:underline flex items-center justify-center">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Projects
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
