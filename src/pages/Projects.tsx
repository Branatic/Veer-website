import { MapPin, Calendar, Users, CheckCircle, Download, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import digitalMetersImg from '@/assets/hero-digital-meters.jpg';
import cableWorksImg from '@/assets/cable-works.jpg';
import itServicesImg from '@/assets/it-services.jpg';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Smart Meter Installation - Bhopal Municipal Corporation',
      category: 'Digital Meters',
      location: 'Bhopal',
      year: '2024',
      status: 'Completed',
      description: 'Large-scale installation of 5,000+ smart digital meters across residential and commercial areas in Bhopal, improving billing accuracy and reducing power theft.',
      image: digitalMetersImg,
      highlights: [
        '5,000+ meters installed',
        '99.8% accuracy improvement',
        'Reduced billing disputes by 85%',
        'Government certified installation'
      ],
      client: 'Bhopal Municipal Corporation',
      duration: '6 months'
    },
    {
      id: 2,
      title: 'Fiber Optic Network - Industrial Area Bhind',
      category: 'Cable Works',
      location: 'Bhind',
      year: '2024',
      status: 'Completed',
      description: 'Comprehensive fiber optic cable laying project connecting major industrial units in Bhind with high-speed internet infrastructure.',
      image: cableWorksImg,
      highlights: [
        '15 km fiber network',
        '50+ industrial units connected',
        'Underground cable laying',
        'Redundant network design'
      ],
      client: 'Bhind Industrial Association',
      duration: '4 months'
    },
    {
      id: 3,
      title: 'Digital Infrastructure - Government Offices Morena',
      category: 'IT Services',
      location: 'Morena',
      year: '2023',
      status: 'Completed',
      description: 'Complete digital transformation of government offices including website development, network setup, and IT infrastructure modernization.',
      image: itServicesImg,
      highlights: [
        '25 government offices digitized',
        'Custom web portals developed',
        'Network infrastructure upgrade',
        'Staff training included'
      ],
      client: 'Morena District Administration',
      duration: '8 months'
    },
    {
      id: 4,
      title: 'Residential Complex Smart Metering - Bhopal',
      category: 'Digital Meters',
      location: 'Bhopal',
      year: '2023',
      status: 'Completed',
      description: 'Installation of smart meters in premium residential complexes with advanced monitoring and billing capabilities.',
      image: digitalMetersImg,
      highlights: [
        '1,200+ residential units',
        'Mobile app integration',
        'Real-time monitoring',
        'Automated billing system'
      ],
      client: 'Premium Housing Society',
      duration: '3 months'
    },
    {
      id: 5,
      title: 'Telecom Infrastructure Upgrade - Bhind',
      category: 'Cable Works',
      location: 'Bhind',
      year: '2023',
      status: 'Completed',
      description: 'Major telecom infrastructure upgrade including fiber laying, equipment installation, and network optimization.',
      image: cableWorksImg,
      highlights: [
        '25 km network coverage',
        '4G/5G ready infrastructure',
        'Weather-resistant installation',
        '24/7 monitoring setup'
      ],
      client: 'Leading Telecom Provider',
      duration: '5 months'
    },
    {
      id: 6,
      title: 'E-commerce Platform Development',
      category: 'IT Services',
      location: 'Bhopal',
      year: '2023',
      status: 'Completed',
      description: 'Development of comprehensive e-commerce platform for local businesses with payment gateway integration and mobile app.',
      image: itServicesImg,
      highlights: [
        'Multi-vendor platform',
        'Mobile app included',
        'Payment gateway integration',
        'Analytics dashboard'
      ],
      client: 'Local Business Consortium',
      duration: '6 months'
    }
  ];

  const stats = [
    { label: 'Total Projects', value: '100+', description: 'Successfully completed across all categories' },
    { label: 'Smart Meters Installed', value: '5,000+', description: 'AMI Projects across PAN India' },
    { label: 'Transmission Lines', value: '100 km', description: 'Power distribution infrastructure' },
    { label: 'Years Experience', value: '5+', description: 'Leading in Energy & Infrastructure' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Planned':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Digital Meters':
        return 'bg-primary/10 text-primary';
      case 'Cable Works':
        return 'bg-secondary/10 text-secondary';
      case 'IT Services':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="py-16">
      <section className="container mx-auto px-4 text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">
          Our <span className="gradient-primary bg-clip-text text-transparent">Projects</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-slide-up">
          Showcasing our successful AMI Projects and Transmission Lines across PAN India. 
          5000+ smart meters installed and 100+ projects completed with excellence.
        </p>
      </section>

      <section className="container mx-auto px-4 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center p-6 hover:shadow-glow transition-smooth animate-scale-in">
              <CardContent className="p-0">
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-lg font-semibold text-foreground mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 mb-16">
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={project.id} className="overflow-hidden hover:shadow-glow transition-smooth animate-fade-in">
              <div className="relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className={getCategoryColor(project.category)}>
                    {project.category}
                  </Badge>
                  <Badge className={getStatusColor(project.status)}>
                    {project.status}
                  </Badge>
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl text-foreground mb-2">{project.title}</CardTitle>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {project.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {project.year}
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Project Highlights</h4>
                    <ul className="space-y-1">
                      {project.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-border">
                    <div className="text-sm">
                      <span className="text-muted-foreground">Client: </span>
                      <span className="font-medium text-foreground">{project.client}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Duration: </span>
                      <span className="font-medium text-foreground">{project.duration}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-muted py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Need a Detailed Case Study?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get comprehensive documentation of our projects including technical specifications, 
            timelines, and outcomes. Perfect for planning your own infrastructure projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/brochure">
              <Button size="lg" className="gradient-primary text-white hover:shadow-glow transition-smooth w-full">
                <Download className="w-5 h-5 mr-2" />
                Download Project Portfolio
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="w-full">
                <ArrowRight className="w-5 h-5 mr-2" />
                Schedule Site Visit
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">What Our Clients Say</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear from our satisfied clients about their experience working with Vijayrachna Infra Solutions.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-6 animate-fade-in">
            <CardContent className="p-0">
              <div className="flex items-center mb-4">
                <Users className="w-8 h-8 text-primary mr-3" />
                <div>
                  <h4 className="font-semibold text-foreground">Municipal Corporation</h4>
                  <p className="text-sm text-muted-foreground">Bhopal</p>
                </div>
              </div>
              <p className="text-muted-foreground">
                "Exceptional work on our smart meter project. The team delivered on time and exceeded 
                our expectations with quality installation and post-project support."
              </p>
            </CardContent>
          </Card>
          
          <Card className="p-6 animate-fade-in">
            <CardContent className="p-0">
              <div className="flex items-center mb-4">
                <Users className="w-8 h-8 text-primary mr-3" />
                <div>
                  <h4 className="font-semibold text-foreground">Industrial Association</h4>
                  <p className="text-sm text-muted-foreground">Bhind</p>
                </div>
              </div>
              <p className="text-muted-foreground">
                "Professional fiber optic installation that transformed our industrial connectivity. 
                Highly recommend their expertise and reliability."
              </p>
            </CardContent>
          </Card>
          
          <Card className="p-6 animate-fade-in">
            <CardContent className="p-0">
              <div className="flex items-center mb-4">
                <Users className="w-8 h-8 text-primary mr-3" />
                <div>
                  <h4 className="font-semibold text-foreground">District Administration</h4>
                  <p className="text-sm text-muted-foreground">Morena</p>
                </div>
              </div>
              <p className="text-muted-foreground">
                "Complete digital transformation of our offices was handled seamlessly. 
                Great technical expertise combined with excellent project management."
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}