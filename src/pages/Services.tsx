import { Zap, Cable, Monitor, CheckCircle, ArrowRight, Shield, Clock, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import digitalMetersImg from '@/assets/hero-digital-meters.jpg';
import cableWorksImg from '@/assets/cable-works.jpg';
import itServicesImg from '@/assets/it-services.jpg';

export default function Services() {
  const services = [
    {
      id: 'digital-meters',
      title: 'Digital Meter Installation',
      icon: Zap,
      description: 'Professional installation of smart digital electricity meters with government compliance and modern accuracy standards.',
      image: digitalMetersImg,
      features: [
        'Smart meter technology with remote monitoring',
        'Government compliance and certification',
        'Real-time energy consumption tracking',
        'Reduced billing errors and disputes',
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
      id: 'cable-works',
      title: 'Cable Works & Fiber Installation',
      icon: Cable,
      description: 'Comprehensive cable laying services including fiber optic installation, structured cabling, and utility infrastructure.',
      image: cableWorksImg,
      features: [
        'Fiber optic cable installation and splicing',
        'Underground and overhead cable laying',
        'Structured cabling for commercial buildings',
        'Utility cable works for power distribution',
        'Network infrastructure setup',
        'Cable testing and commissioning'
      ],
      benefits: [
        'High-speed internet connectivity',
        'Reliable power distribution networks',
        'Scalable infrastructure solutions',
        'Professional installation standards',
        'Long-term durability and performance'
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
      {/* Hero Section */}
      <section className="container mx-auto px-4 text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">
          Our <span className="gradient-primary bg-clip-text text-transparent">Services</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-slide-up">
          Comprehensive infrastructure solutions designed to meet the evolving needs of modern India. 
          From digital meter installations to cutting-edge IT services.
        </p>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 mb-20">
        <div className="space-y-20">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              <div className={`animate-fade-in ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="flex items-center mb-4">
                  <service.icon className="w-8 h-8 text-primary mr-3" />
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    Professional Service
                  </Badge>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">{service.title}</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                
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
                
                <div className="mt-8">
                  <Button className="gradient-primary text-white hover:shadow-glow transition-smooth">
                    Learn More About This Service
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
              
              <div className={`animate-scale-in ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <Card className="overflow-hidden shadow-elevation hover:shadow-glow transition-smooth">
                  <CardContent className="p-0">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-64 lg:h-80 object-cover"
                    />
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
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

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="gradient-hero rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-lg mb-8 opacity-90">
            Get in touch with our experts to discuss your infrastructure needs and receive a customized solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90">
              Get Free Consultation
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
              Download Brochure
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}