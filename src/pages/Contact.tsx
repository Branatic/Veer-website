import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.target as HTMLFormElement;
    const data = new FormData(form);
    
    try {
      const response = await fetch('/', {
        method: 'POST',
        body: data,
      });
      
      if (response.ok) {
        toast({
          title: "Message Sent Successfully!",
          description: "Thank you for contacting us. We'll get back to you within 24 hours.",
        });
        setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again or call us directly.",
      });
    }
    
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Our Office',
      details: [
        'VIJAYRACHNA INFRA SOLUTIONS PRIVATE LIMITED',
        'Bhopal, Madhya Pradesh 462001',
        'India'
      ]
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: [
        '+91-9660664782',
        'Available for consultations',
        'Mon-Sat: 9:00 AM - 6:00 PM'
      ]
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: [
        'officevijayrachnagroup@gmail.com',
        'For project inquiries',
        'Quick response guaranteed'
      ]
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: [
        'Monday - Saturday',
        '9:00 AM - 6:00 PM',
        'Sunday: Closed'
      ]
    }
  ];

  const services = [
    'Smart Meter Installation (AMI Project)',
    'Transmission Lines',
    'IT & Web Solutions',
    'Infrastructure Consulting',
    'Other'
  ];

  return (
    <div className="py-16">
      <section className="container mx-auto px-4 text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">
          Get In <span className="gradient-primary bg-clip-text text-transparent">Touch</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-slide-up">
          Ready to start your infrastructure project? Contact our experts for professional consultation 
          and customized solutions tailored to your needs.
        </p>
      </section>

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="shadow-lg hover:shadow-glow transition-smooth animate-fade-in">
            <CardHeader className="px-4 sm:px-6">
              <CardTitle className="text-xl sm:text-2xl text-foreground">Send Us a Message</CardTitle>
              <p className="text-sm sm:text-base text-muted-foreground">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>
            </CardHeader>
            <CardContent className="px-4 sm:px-6">
              <form 
                name="contact" 
                method="POST" 
                netlify-honeypot="bot-field"
                data-netlify="true"
                onSubmit={handleSubmit} 
                className="space-y-4 sm:space-y-6"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden">
                  <label>
                    Don't fill this out if you're human: <input name="bot-field" />
                  </label>
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      required
                      className="transition-smooth focus:ring-primary h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email"
                      required
                      className="transition-smooth focus:ring-primary h-11"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91-XXXXXXXXXX"
                      required
                      className="transition-smooth focus:ring-primary h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="service" className="text-sm">Service Interested In</Label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full h-11 px-3 py-2 text-sm border border-input rounded-md bg-background text-foreground transition-smooth focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your project requirements..."
                    rows={4}
                    required
                    className="transition-smooth focus:ring-primary text-sm"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 gradient-primary text-white hover:shadow-glow transition-smooth"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      <span className="text-sm sm:text-base">Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      <span className="text-sm sm:text-base">Send Message</span>
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6 animate-slide-up">
            {contactInfo.map((info, index) => (
              <Card key={index} className="p-6 hover:shadow-glow transition-smooth">
                <CardContent className="p-0">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{info.title}</h3>
                      <div className="space-y-1">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-muted-foreground">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card className="p-6 gradient-hero text-white">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold mb-4">Need Immediate Assistance?</h3>
                <div className="space-y-3">
                  <Button variant="secondary" className="w-full bg-white text-primary hover:bg-white/90">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now: +91-9660664782
                  </Button>
                  <Button variant="secondary" className="w-full bg-white text-primary hover:bg-white/90">
                    <Mail className="w-4 h-4 mr-2" />
                    Email: officevijayrachnagroup@gmail.com
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <section className="mt-16">
          <Card className="overflow-hidden shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">Find Our Office</CardTitle>
              <p className="text-muted-foreground">
                Visit us at our Bhopal office for in-person consultations and project discussions.
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="relative h-96 bg-muted">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3665.8924341563156!2d78.788271!3d26.566171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDMzJzU4LjIiTiA3OMKwNDcnMTcuOCJF!5e0!3m2!1sen!2sin!4v1635456789!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Vijayrachna Infra Solutions Office Location"
                />
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mt-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Common questions about our services and project process.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            <Card className="p-4 sm:p-6">
              <CardContent className="p-0">
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-3">How long does a typical project take?</h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Project duration varies based on scope and complexity. Digital meter installations typically 
                  take 2-6 months, while cable works can range from 3-8 months depending on coverage area.
                </p>
              </CardContent>
            </Card>
            
            <Card className="p-4 sm:p-6">
              <CardContent className="p-0">
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-3">Do you provide warranties on installations?</h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Yes, we provide comprehensive warranties on all our installations. Digital meters come with 
                  5-year warranties, cable works have 3-year warranties, and IT solutions include 1-year support.
                </p>
              </CardContent>
            </Card>
            
            <Card className="p-4 sm:p-6">
              <CardContent className="p-0">
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-3">Are your installations government certified?</h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Absolutely. All our installations meet government standards and regulatory requirements. 
                  We hold necessary certifications and licenses for all types of infrastructure work.
                </p>
              </CardContent>
            </Card>
            
            <Card className="p-4 sm:p-6">
              <CardContent className="p-0">
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-3">Do you offer maintenance services?</h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Yes, we provide ongoing maintenance and support services for all our installations. 
                  This includes regular inspections, troubleshooting, and preventive maintenance.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}