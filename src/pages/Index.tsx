import { useState, useEffect } from 'react';
import { ArrowRight, Zap, Cable, Monitor, Phone, Mail, CheckCircle, Star, Users, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import heroImage from '@/assets/hero-digital-meters.jpg';
import cableWorksImg from '@/assets/cable-works.jpg';
import itServicesImg from '@/assets/it-services.jpg';

const Index = () => {
  const [counters, setCounters] = useState({
    projects: 0,
    meters: 0,
    clients: 0,
    experience: 0
  });

  // Animated counters
  useEffect(() => {
    const targets = { projects: 500, meters: 15000, clients: 100, experience: 8 };
    const duration = 2000;
    const increment = 50;
    
    Object.keys(targets).forEach((key) => {
      const target = targets[key as keyof typeof targets];
      const step = target / (duration / increment);
      let current = 0;
      
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        setCounters(prev => ({ ...prev, [key]: Math.floor(current) }));
      }, increment);
    });
  }, []);

  const services = [
    {
      icon: Zap,
      title: 'Digital Meter Installation',
      description: 'Smart electricity meters with government compliance and real-time monitoring capabilities.',
      image: heroImage,
      features: ['Government Certified', 'Remote Monitoring', 'Accurate Billing']
    },
    {
      icon: Cable,
      title: 'Cable Works & Fiber Installation',
      description: 'Comprehensive cable laying services including fiber optic and structured cabling solutions.',
      image: cableWorksImg,
      features: ['Underground & Overhead', 'High-Speed Networks', 'Weather Resistant']
    },
    {
      icon: Monitor,
      title: 'IT & Web Solutions',
      description: 'Custom website development, digital solutions, and complete IT infrastructure services.',
      image: itServicesImg,
      features: ['Custom Development', 'Cloud Solutions', 'Digital Marketing']
    }
  ];

  const stats = [
    { label: 'Projects Completed', value: counters.projects, suffix: '+' },
    { label: 'Smart Meters Installed', value: counters.meters, suffix: '+' },
    { label: 'Happy Clients', value: counters.clients, suffix: '+' },
    { label: 'Years Experience', value: counters.experience, suffix: '' }
  ];

  const testimonials = [
    {
      name: 'Bhopal Municipal Corporation',
      role: 'Government Client',
      content: 'Exceptional service delivery on our smart meter project. Professional team with excellent technical expertise.',
      rating: 5
    },
    {
      name: 'Industrial Association Bhind',
      role: 'Corporate Client',
      content: 'Outstanding fiber network installation. Improved our connectivity significantly with reliable infrastructure.',
      rating: 5
    },
    {
      name: 'Morena District Administration',
      role: 'Government Client',
      content: 'Complete digital transformation handled seamlessly. Great project management and technical support.',
      rating: 5
    }
  ];

  const whyChooseUs = [
    {
      icon: CheckCircle,
      title: 'Government Certified',
      description: 'All installations meet regulatory standards'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Skilled professionals with years of experience'
    },
    {
      icon: Award,
      title: 'Quality Assured',
      description: 'Rigorous quality control processes'
    },
    {
      icon: Phone,
      title: '24/7 Support',
      description: 'Round-the-clock customer assistance'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Digital Infrastructure"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 gradient-hero opacity-85"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <Badge className="mb-6 bg-white/20 text-white border-white/30 animate-fade-in">
            Leading Infrastructure Solutions Provider
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in leading-tight">
            VIJAYRACHNA<br />
            <span className="text-secondary">INFRA SOLUTIONS</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90 animate-slide-up px-4">
            Modernizing India's digital infrastructure with smart meter installations, 
            cable works, and comprehensive IT solutions across Bhopal, Bhind, and Morena.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in px-4">
            <Button size="lg" className="bg-secondary text-white hover:bg-secondary/90 hover:shadow-glow transition-smooth w-full sm:w-auto">
              <Phone className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">Get Free Consultation</span>
              <span className="sm:hidden">Get Quote</span>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
              <ArrowRight className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">View Our Projects</span>
              <span className="sm:hidden">Projects</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center p-4 md:p-6 hover:shadow-glow transition-smooth animate-scale-in">
                <CardContent className="p-0">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in">
              Our <span className="gradient-primary bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-slide-up">
              Comprehensive infrastructure solutions designed to meet the evolving needs of modern India.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-glow transition-smooth group animate-fade-in">
                <div className="relative h-40 sm:h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <service.icon className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <CardContent className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground mb-4">{service.description}</p>
                  <div className="space-y-2 mb-4">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-xs sm:text-sm text-muted-foreground">
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-primary mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-smooth text-sm sm:text-base">
                    Learn More
                    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services">
              <Button size="lg" className="gradient-primary text-white hover:shadow-glow transition-smooth">
                View All Services
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose Vijayrachna Infra?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We combine technical expertise with reliable service delivery to ensure your projects succeed.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {whyChooseUs.map((item, index) => (
              <Card key={index} className="text-center p-4 md:p-6 hover:shadow-glow transition-smooth">
                <CardContent className="p-0">
                  <item.icon className="w-8 h-8 md:w-12 md:h-12 text-primary mx-auto mb-3 md:mb-4" />
                  <h3 className="text-sm md:text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-xs md:text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Trusted by government agencies and businesses across Central India.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-4 md:p-6 hover:shadow-glow transition-smooth">
                <CardContent className="p-0">
                  <div className="flex mb-3 md:mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground mb-3 md:mb-4 italic">"{testimonial.content}"</p>
                  <div>
                    <h4 className="font-semibold text-sm md:text-base text-foreground">{testimonial.name}</h4>
                    <p className="text-xs md:text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <Card className="gradient-hero p-6 md:p-12 text-center text-white">
            <CardContent className="p-0">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                Ready to Transform Your Infrastructure?
              </h2>
              <p className="text-base sm:text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                Get in touch with our experts for a free consultation and discover how we can 
                modernize your infrastructure with cutting-edge solutions.
              </p>
              <div className="flex flex-col gap-4 justify-center">
                <Button size="lg" className="bg-secondary text-white hover:bg-secondary/90 w-full sm:w-auto">
                  <Phone className="w-5 h-5 mr-2" />
                  <span className="hidden sm:inline">Call: +91-XXXXXXXXXX</span>
                  <span className="sm:hidden">Call Now</span>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
                  <Mail className="w-5 h-5 mr-2" />
                  Get Free Quote
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
