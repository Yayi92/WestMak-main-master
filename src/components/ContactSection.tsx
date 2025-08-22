import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create email content with sender details
    const subject = `New Contact Form Submission from ${formData.name}`;
    const emailBody = `
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Message:
${formData.message}

---
This message was sent from the WESTMAK LOGISTICS contact form.
    `.trim();
    
    // Create mailto link with the email content
    const mailtoLink = `mailto:westmakinvestments@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
    
    // Open email client with pre-filled content
    window.open(mailtoLink, '_blank');
    
    toast({
      title: "Email Client Opened!",
      description: "Your email client has been opened with the message details. Please send the email to complete your inquiry.",
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: [
        { text: "+27 7744 898950", link: "tel:+277744898950" },
        { text: "+263 774 332 504", link: "tel:+263774332504" },
        { text: "+263 773 658 379", link: "tel:+263773658379" }
      ],
      color: "primary"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: [
        { text: "westmakinvestments@gmail.com", link: "mailto:westmakinvestments@gmail.com" },
        { text: "info@westmak.com", link: "mailto:info@westmak.com" }
      ],
      color: "brand-green"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: [
        { text: "Stand No. 8555 Ruvimbo", link: null },
        { text: "Chinhoyi, Zimbabwe", link: null }
      ],
      color: "primary"
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: [
        { text: "Mon - Fri: 8:00 AM - 6:00 PM", link: null },
        { text: "Sat: 9:00 AM - 2:00 PM", link: null }
      ],
      color: "brand-green"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-secondary/30 to-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <span className="bg-brand-green/10 text-brand-green px-4 py-2 rounded-full text-sm font-semibold mb-4 inline-block">
              Get In Touch
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Contact Us
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-brand-green rounded-full mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to optimize your logistics? Get in touch with our expert team for a free consultation 
            and discover how we can streamline your supply chain.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <Card key={index} className="border-0 shadow-lg bg-white">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full 
                          ${info.color === 'primary' ? 'bg-primary/10' : 'bg-brand-green/10'}`}>
                          <IconComponent 
                            size={24} 
                            className={info.color === 'primary' ? 'text-primary' : 'text-brand-green'} 
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
                          {info.details.map((detail, detailIndex) => (
                            detail.link ? (
                              <a 
                                key={detailIndex} 
                                href={detail.link}
                                className="text-muted-foreground text-sm hover:text-foreground transition-colors duration-300 block"
                              >
                                {detail.text}
                              </a>
                            ) : (
                              <p key={detailIndex} className="text-muted-foreground text-sm">
                                {detail.text}
                              </p>
                            )
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-xl bg-white">
              <CardHeader>
                <CardTitle className="text-2xl text-center text-foreground">
                  Send us a Message
                </CardTitle>
                <p className="text-center text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24 hours
                </p>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        className="h-12"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                        className="h-12"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                      Phone Number
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter your phone number"
                      className="h-12"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your logistics needs..."
                      className="min-h-[120px] resize-none"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    variant="brand"
                    size="lg" 
                    className="w-full h-12 font-semibold text-lg"
                  >
                    Send Message
                    <Send size={20} className="ml-2" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;