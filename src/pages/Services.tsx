import { Zap, Cable, Monitor, CheckCircle, ArrowRight, Shield, Clock, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import digitalMetersImg from '@/assets/hero-digital-meters.jpg';
import cableWorksImg from '@/assets/cable-works.jpg';
import itServicesImg from '@/assets/it-services.jpg';
import { Link } from 'react-router-dom';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible';
import AnimateOnScroll from '@/components/AnimateOnScroll';

export default function Services() {
  const services = [
    {
      id: 'ami-project',
      title: 'Smart Meter Installation (AMI Project)',
      icon: Zap,
      description: 'Professional installation of 5000+ smart digital electricity meters with government compliance and modern accuracy standards across PAN India.',
      image: digitalMetersImg,
      features: [
        'AMI (Advanced Metering Infrastructure) Projects',
        'Government compliance and certification',
        'Real-time energy consumption tracking',
        '5000+ smart meters installed',
        'Enhanced grid stability and efficiency',
        'Professional installation by certified technicians'
      ],
      benefits: [
        'Accurate billing and consumption monitoring',
        'Reduced power theft and unauthorized usage',
        'Better energy management for consumers',
        'Government subsidy compliance',
        'Future-ready infrastructure'
      ]
    },
    {
      id: 'transmission-lines',
      title: 'Transmission Lines',
      icon: Cable,
      description: 'Comprehensive transmission line projects with 100 KM coverage including overhead and underground power distribution networks.',
      image: cableWorksImg,
      features: [
        'Overhead transmission line construction',
        'Underground cable laying',
        '100 KM transmission lines coverage',
        'Power distribution networks',
        'Network infrastructure setup',
        'Testing and commissioning'
      ],
      benefits: [
        'Reliable power distribution networks',
        'Scalable infrastructure solutions',
        'Professional installation standards',
        'Long-term durability and performance',
        'Enhanced grid connectivity'
      ]
    },
    {
      id: 'it-services',
      title: 'IT & Web Solutions',
      icon: Monitor,
      description: 'Complete IT services including website development, digital solutions, and technology consulting for modern businesses.',
      image: itServicesImg,
      features: [
        'Custom website design and development',
        'E-commerce platform development',
        'Digital marketing and SEO services',
        'Cloud solutions and hosting',
        'IT consulting and system integration',
        'Mobile app development'
      ],
      benefits: [
        'Enhanced online presence and visibility',
        'Streamlined business operations',
        'Cost-effective digital solutions',
        'Scalable technology infrastructure',
        'Professional support and maintenance'
      ]
    }
  ];

  const whyChooseUs = [
    {
      icon: Shield,
      title: 'Government Certified',
      description: 'All our installations meet government standards and regulatory requirements.'
    },
    {
      icon: Clock,
      title: 'Timely Delivery',
      description: 'We pride ourselves on completing projects on time and within budget.'
    },
    {
      icon: Award,
      title: 'Quality Assured',
      description: 'Rigorous quality control processes ensure the highest standards of work.'
    }
  ];

  return (
    <div className="py-16">
      <section className="container mx-auto px-4 text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">
          Our <span className="gradient-primary bg-clip-text text-transparent">Services</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-slide-up">
          Leading in Energy, Infrastructure & IT Solutions Provider across PAN India. 
          AMI Projects, Transmission Lines, and Web Solutions with 5+ years of experience.
        </p>
      </section>

      <section className="container mx-auto px-4 mb-20">
        <div className="space-y-20">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
            >
              <AnimateOnScroll className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="flex items-center mb-4">
                  <service.icon className="w-8 h-8 text-primary mr-3" />
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    Professional Service
                  </Badge>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">{service.title}</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>

                <Collapsible>
                  <CollapsibleTrigger asChild>
                    <Button variant="outline" className="mb-4">
                      View details
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-3">Key Features</h3>
                        <ul className="space-y-2">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                              <span className="text-muted-foreground text-sm">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-3">Benefits</h3>
                        <ul className="space-y-2">
                          {service.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <ArrowRight className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                              <span className="text-muted-foreground text-sm">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                <div className="mt-6">
                  <Link to="/contact">
                    <Button className="gradient-primary text-white hover:shadow-glow transition-smooth">
                      Request Quote
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`} animationClass="animate-scale-in">
                <Card className="overflow-hidden shadow-lg hover:shadow-glow transition-smooth">
                  <CardContent className="p-0">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-64 lg:h-80 object-cover"
                      loading="lazy"
                    />
                  </CardContent>
                </Card>
              </AnimateOnScroll>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose Vijayrachna Infra?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We combine technical expertise with reliable service delivery to ensure your
              infrastructure projects are completed to the highest standards.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-glow transition-smooth">
                <CardContent className="p-0">
                  <item.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 text-center">
        <div className="gradient-hero rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-lg mb-8 opacity-90">
            Get in touch with our experts to discuss your infrastructure needs and receive a customized solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90">
                Get Free Consultation
              </Button>
            </Link>
            <Link to="/brochure">
              <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90">
                Download Brochure
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}