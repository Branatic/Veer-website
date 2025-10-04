import { ArrowRight, Zap, Cable, Monitor, Phone, Mail, CheckCircle, Users, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import heroImage from '@/assets/hero-digital-meters.jpg';
import cableWorksImg from '@/assets/cable-works.jpg';
import itServicesImg from '@/assets/it-services.jpg';

const Index = () => {

  const services = [
    {
      icon: Zap,
      title: 'Smart Meter Installation (AMI Project)',
      description: '5000+ smart electricity meters installed with government compliance and real-time monitoring capabilities across PAN India.',
      image: heroImage,
      features: ['Government Certified', 'Remote Monitoring', 'AMI Projects']
    },
    {
      icon: Cable,
      title: 'Transmission Lines',
      description: '100 KM transmission lines coverage including overhead and underground power distribution networks.',
      image: cableWorksImg,
      features: ['100+ KM Coverage', 'Power Distribution', 'Professional Installation']
    },
    {
      icon: Monitor,
      title: 'IT & Web Solutions',
      description: 'Custom website development, digital solutions, and complete IT infrastructure services for modern businesses.',
      image: itServicesImg,
      features: ['Custom Development', 'Cloud Solutions', 'Digital Marketing']
    }
  ];

  const stats = [
    { label: 'Projects Completed', value: '100', suffix: '+' },
    { label: 'Smart Meters Installed', value: '5000', suffix: '+' },
    { label: 'Transmission Lines', value: '100', suffix: ' KM' },
    { label: 'Years Experience', value: '5', suffix: '' }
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
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Digital Infrastructure"
            className="w-full h-full object-cover scale-105"
            loading="lazy"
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
            Leading in Energy, Infrastructure & IT Solutions Provider.
            AMI Projects, Transmission Lines, and Web Solutions across PAN India.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-scale-in px-4 max-w-md sm:max-w-none mx-auto">
            <Link to="/contact">
              <Button size="xl" variant="premium" className="w-full sm:w-auto shadow-2xl hover:scale-105">
                <Phone className="w-5 h-5 mr-3" />
                <span className="hidden sm:inline">Get Free Consultation</span>
                <span className="sm:hidden">Get Quote</span>
              </Button>
            </Link>
            <Link to="/projects">
              <Button size="xl" variant="glass" className="w-full sm:w-auto">
                <ArrowRight className="w-5 h-5 mr-3" />
                <span className="hidden sm:inline">View Our Projects</span>
                <span className="sm:hidden">Projects</span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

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
                    loading="lazy"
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
                  <Link to="/services">
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-elegant shadow-md">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-elegant" />
                    </Button>
                  </Link>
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
                  <span className="hidden sm:inline">Call: +91-9660664782</span>
                  <span className="sm:hidden">Call Now</span>
                </Button>
                <Link to="/contact">
                  <Button size="xl" variant="glass" className="w-full sm:w-auto">
                    <Mail className="w-5 h-5 mr-3" />
                    Get Free Quote
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
