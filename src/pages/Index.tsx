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
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 gradient-hero opacity-90"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-6 text-center text-white">
          <Badge className="mb-8 glass text-white border-white/30 animate-fade-in text-sm font-medium px-6 py-2">
            ✨ Leading Infrastructure Solutions Provider
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-8 animate-fade-in leading-[0.9] tracking-tight">
            <span className="block">VIJAYRACHNA</span>
            <span className="block text-gradient bg-gradient-to-r from-secondary to-secondary-variant bg-clip-text text-transparent">
              INFRA SOLUTIONS
            </span>
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl mb-12 max-w-4xl mx-auto opacity-95 animate-slide-up px-4 leading-relaxed font-light">
            Modernizing India's digital infrastructure with smart meter installations, 
            cable works, and comprehensive IT solutions across Bhopal, Bhind, and Morena.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-scale-in px-4 max-w-md sm:max-w-none mx-auto">
            <Button size="xl" variant="premium" className="w-full sm:w-auto shadow-2xl hover:scale-105">
              <Phone className="w-5 h-5 mr-3" />
              <span className="hidden sm:inline">Get Free Consultation</span>
              <span className="sm:hidden">Get Quote</span>
            </Button>
            <Button size="xl" variant="glass" className="w-full sm:w-auto">
              <ArrowRight className="w-5 h-5 mr-3" />
              <span className="hidden sm:inline">View Our Projects</span>
              <span className="sm:hidden">Projects</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 gradient-subtle">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center group card-hover shadow-lg border-0 animate-scale-in">
                <CardContent className="p-8">
                  <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient mb-3 group-hover:scale-110 transition-elegant">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-sm sm:text-base text-muted-foreground font-medium">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-4 py-2">
              Premium Services
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 animate-fade-in">
              Our <span className="text-gradient">Services</span>
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto animate-slide-up leading-relaxed">
              Comprehensive infrastructure solutions designed to meet the evolving needs of modern India.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden group card-hover shadow-xl border-0 animate-fade-in">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-elegant duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/30 transition-elegant"></div>
                  <service.icon className="absolute bottom-6 right-6 w-10 h-10 text-white drop-shadow-lg" />
                </div>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-elegant">{service.title}</h3>
                  <p className="text-base text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-muted-foreground">
                        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                        <span className="font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-elegant shadow-md">
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-elegant" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Link to="/services">
              <Button size="xl" variant="premium" className="shadow-2xl hover:scale-105">
                View All Services
                <ArrowRight className="w-5 h-5 ml-3" />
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
      <section className="py-32 bg-background">
        <div className="container mx-auto px-6">
          <Card className="gradient-hero shadow-2xl border-0 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-infrastructure/20"></div>
            <CardContent className="relative p-16 text-center text-white">
              <div className="absolute top-8 left-8 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-8 right-8 w-24 h-24 bg-secondary/20 rounded-full blur-2xl"></div>
              
              <Badge className="mb-8 glass text-white border-white/30 px-6 py-2 text-sm">
                🚀 Transform Your Infrastructure
              </Badge>
              
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 leading-tight">
                Ready to <span className="text-secondary">Revolutionize</span><br />
                Your Infrastructure?
              </h2>
              
              <p className="text-lg sm:text-xl md:text-2xl mb-12 opacity-95 max-w-4xl mx-auto leading-relaxed font-light">
                Get in touch with our experts for a free consultation and discover how we can 
                modernize your infrastructure with cutting-edge solutions.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center max-w-md sm:max-w-none mx-auto">
                <Button size="xl" variant="secondary" className="shadow-2xl hover:scale-105 w-full sm:w-auto">
                  <Phone className="w-5 h-5 mr-3" />
                  <span className="hidden sm:inline">Call: +91-XXXXXXXXXX</span>
                  <span className="sm:hidden">Call Now</span>
                </Button>
                <Button size="xl" variant="glass" className="w-full sm:w-auto">
                  <Mail className="w-5 h-5 mr-3" />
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
