import { Users, Target, Eye, Calendar, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import teamMember1 from '@/assets/team-member-1.jpg';

export default function About() {
  const stats = [
    { label: 'Years of Experience', value: '8+', icon: Calendar },
    { label: 'Projects Completed', value: '500+', icon: Target },
    { label: 'Cities Served', value: '3', icon: MapPin },
    { label: 'Team Members', value: '25+', icon: Users },
  ];

  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'Managing Director',
      image: teamMember1,
      description: 'Leading the company with over 10 years of experience in infrastructure development.',
    },
    {
      name: 'Priya Sharma',
      role: 'Technical Head',
      image: teamMember1,
      description: 'Expert in digital meter installations and modern infrastructure solutions.',
    },
    {
      name: 'Amit Verma',
      role: 'Project Manager',
      image: teamMember1,
      description: 'Specializes in cable works and fiber optic installations across the region.',
    },
  ];

  return (
    <div className="py-16">
      {/* Hero Section */}
      <section className="container mx-auto px-4 text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">
          About <span className="gradient-primary bg-clip-text text-transparent">Vijayrachna Infra</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-slide-up">
          We are a leading infrastructure solutions provider committed to modernizing India's digital 
          infrastructure through innovative technology and reliable service delivery.
        </p>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center p-6 hover:shadow-glow transition-smooth animate-scale-in">
              <CardContent className="p-0">
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Company Story */}
      <section className="container mx-auto px-4 mb-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Founded in 2016, Vijayrachna Infra Solutions Private Limited began as a vision to bridge 
              the gap between traditional infrastructure and modern digital solutions. Starting in Bhopal, 
              we quickly established ourselves as trusted partners for government and private sector projects.
            </p>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Our expertise in digital meter installations came at a crucial time when India was modernizing 
              its power distribution systems. We expanded our services to include comprehensive cable works 
              and IT solutions, making us a one-stop solution for infrastructure needs.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today, we proudly serve clients across Bhopal, Bhind, and Morena, with a track record of 
              over 500 successful projects and a commitment to excellence that drives everything we do.
            </p>
          </div>
          <div className="space-y-6 animate-slide-up">
            <Card className="p-6">
              <CardContent className="p-0">
                <Target className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Our Mission</h3>
                <p className="text-muted-foreground">
                  To provide cutting-edge infrastructure solutions that empower communities and 
                  businesses with reliable, efficient, and future-ready technology.
                </p>
              </CardContent>
            </Card>
            <Card className="p-6">
              <CardContent className="p-0">
                <Eye className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the leading infrastructure solutions provider in Central India, known for 
                  innovation, reliability, and exceptional customer service.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Areas Served */}
      <section className="bg-muted py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-8">Areas We Serve</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 hover:shadow-glow transition-smooth">
              <CardContent className="p-0 text-center">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Bhopal</h3>
                <p className="text-muted-foreground">
                  Our headquarters and primary service area, covering all major districts and industrial zones.
                </p>
              </CardContent>
            </Card>
            <Card className="p-6 hover:shadow-glow transition-smooth">
              <CardContent className="p-0 text-center">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Bhind</h3>
                <p className="text-muted-foreground">
                  Comprehensive infrastructure services including digital meters and cable installations.
                </p>
              </CardContent>
            </Card>
            <Card className="p-6 hover:shadow-glow transition-smooth">
              <CardContent className="p-0 text-center">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Morena</h3>
                <p className="text-muted-foreground">
                  Growing presence with focus on modern infrastructure development and IT solutions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Our Leadership Team</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Meet the experienced professionals who drive our company's success and ensure 
            the highest quality standards in all our projects.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-glow transition-smooth">
              <CardContent className="p-0">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}