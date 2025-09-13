import { Plane, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    destinations: [
      'Popular Destinations',
      'Europe Tours',
      'Asia Adventures',
      'Beach Holidays',
      'City Breaks',
      'Safari Tours'
    ],
    services: [
      'Flight Booking',
      'Hotel Reservations',
      'Car Rentals',
      'Travel Insurance',
      'Visa Assistance',
      'Group Tours'
    ],
    support: [
      'Customer Support',
      'Travel Guides',
      'FAQ',
      'Booking Terms',
      'Privacy Policy',
      'Contact Us'
    ],
    company: [
      'About TravelLux',
      'Careers',
      'Press',
      'Partners',
      'Sustainability',
      'Blog'
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: '#', name: 'Facebook' },
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Instagram, href: '#', name: 'Instagram' },
    { icon: Youtube, href: '#', name: 'YouTube' }
  ];

  return (
    <footer className="bg-foreground text-white">
      {/* Newsletter Section */}
      <div className="bg-gradient-hero py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl sm:text-4xl font-bold mb-4">
            Get Exclusive Travel Deals
          </h3>
          <p className="text-white/90 mb-8 text-lg">
            Subscribe to our newsletter and be the first to know about amazing travel deals, 
            destination guides, and exclusive offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg text-foreground bg-white border-0 focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-smooth shadow-medium">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="p-2 bg-gradient-ocean rounded-lg">
                  <Plane className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">TravelLux</span>
              </div>
              <p className="text-white/70 mb-6 leading-relaxed">
                Creating extraordinary travel experiences since 2010. We're passionate about helping 
                you discover the world's most beautiful destinations with luxury and comfort.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center text-white/70">
                  <Phone className="w-4 h-4 mr-3" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center text-white/70">
                  <Mail className="w-4 h-4 mr-3" />
                  <span>hello@travellux.com</span>
                </div>
                <div className="flex items-center text-white/70">
                  <MapPin className="w-4 h-4 mr-3" />
                  <span>123 Travel Street, Adventure City, AC 12345</span>
                </div>
              </div>
            </div>

            {/* Links Sections */}
            <div>
              <h4 className="font-semibold mb-4 text-lg">Destinations</h4>
              <ul className="space-y-2">
                {footerLinks.destinations.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/70 hover:text-white transition-smooth">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-lg">Services</h4>
              <ul className="space-y-2">
                {footerLinks.services.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/70 hover:text-white transition-smooth">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-lg">Support</h4>
              <ul className="space-y-2">
                {footerLinks.support.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/70 hover:text-white transition-smooth">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-lg">Company</h4>
              <ul className="space-y-2">
                {footerLinks.company.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/70 hover:text-white transition-smooth">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <div className="text-white/70 mb-4 md:mb-0">
            © 2024 TravelLux. All rights reserved. Crafted with ❤️ for travelers worldwide.
          </div>
          
          {/* Social Links */}
          <div className="flex items-center space-x-4">
            {socialLinks.map((social) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-smooth"
                  aria-label={social.name}
                >
                  <IconComponent className="w-5 h-5 text-white" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;