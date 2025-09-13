import { Plane, Hotel, Car, Camera, Shield, Headphones, Check, ArrowRight, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const services = [
  {
    id: 1,
    icon: Plane,
    title: 'Premium Flight Booking',
    description: 'Exclusive access to first-class and business seats with our airline partnerships, ensuring comfort from takeoff to landing.',
    features: ['First-Class Priority', 'Flexible Cancellation', 'Airport Lounge Access']
  },
  {
    id: 2,
    icon: Hotel,
    title: 'Luxury Accommodations',
    description: 'Handpicked 5-star hotels and exclusive resorts that define luxury hospitality and world-class service excellence.',
    features: ['5-Star Properties Only', 'Complimentary Upgrades', 'Personal Concierge']
  },
  {
    id: 3,
    icon: Car,
    title: 'Elite Transportation',
    description: 'Premium vehicle fleet including luxury sedans, SUVs, and exotic cars for your ground transportation needs.',
    features: ['Luxury Fleet', 'Professional Chauffeurs', 'Real-time Tracking']
  },
  {
    id: 4,
    icon: Camera,
    title: 'Private Guided Tours',
    description: 'Exclusive access to destinations with expert local guides who provide intimate cultural experiences and hidden gems.',
    features: ['Expert Local Guides', 'VIP Access', 'Custom Itineraries']
  },
  {
    id: 5,
    icon: Shield,
    title: 'Comprehensive Protection',
    description: 'Premium travel insurance coverage providing complete peace of mind for every aspect of your luxury journey.',
    features: ['Medical & Emergency', 'Trip Protection', 'Global Assistance']
  },
  {
    id: 6,
    icon: Headphones,
    title: 'Dedicated Support',
    description: 'Personal travel concierge available 24/7 to assist with any request, ensuring seamless luxury travel experiences.',
    features: ['Personal Concierge', 'Instant Response', 'Multilingual Support']
  }
];

const Services = () => {
  return (
    <section id="services" className="py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-radial from-amber-500/5 via-transparent to-transparent"></div>
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-24 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full px-6 py-2 mb-6 text-sm font-medium">
            <Award className="w-4 h-4" />
            Premium Services
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 text-white leading-tight">
            Luxury Travel
            <span className="block bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Concierge Services
            </span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed font-light">
            Experience unparalleled luxury with our comprehensive suite of premium travel services, 
            meticulously crafted for the discerning traveler.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
          {services.map((service, index) => (
            <Card key={service.id} className="group overflow-hidden rounded-3xl shadow-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)] transition-all duration-700 animate-fade-in hover:-translate-y-3" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="p-10 text-center relative">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                
                <div className="mb-8 relative z-10">
                  <div className="w-24 h-24 mx-auto bg-gradient-to-br from-amber-500/20 to-orange-500/20 backdrop-blur-sm border border-white/20 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 relative">
                    <service.icon className="h-12 w-12 text-amber-400 group-hover:text-white transition-colors duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-amber-300 transition-colors duration-300 relative z-10">
                  {service.title}
                </h3>
                
                <p className="text-white/70 mb-8 leading-relaxed relative z-10 group-hover:text-white/90 transition-colors duration-300">
                  {service.description}
                </p>
                
                <ul className="space-y-3 mb-10 relative z-10">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-white/60 group-hover:text-white/80 transition-colors duration-300">
                      <Check className="h-4 w-4 text-emerald-400 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button variant="glass" className="w-full group-hover:bg-white/20 group-hover:border-white/30 transition-all duration-300 relative z-10 rounded-xl">
                  Explore Service
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Premium CTA Section */}
        <div className="text-center bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-red-500/10 backdrop-blur-xl border border-white/20 rounded-3xl p-16 animate-fade-in relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>
          <div className="relative z-10">
            <h3 className="text-4xl sm:text-5xl font-bold text-white mb-8">
              Ready for Your
              <span className="block bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                Luxury Adventure?
              </span>
            </h3>
            <p className="text-white/80 mb-12 text-xl max-w-3xl mx-auto leading-relaxed font-light">
              Let our travel concierge create a bespoke itinerary that exceeds your highest expectations. 
              Every detail meticulously planned for your perfect luxury escape.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button variant="hero" size="lg" className="px-12 py-4 text-lg font-semibold rounded-2xl hover:shadow-2xl transition-all duration-300">
                Start Planning
                <ArrowRight className="ml-3 h-5 w-5" />
              </Button>
              <Button variant="glass" size="lg" className="px-12 py-4 text-lg font-semibold rounded-2xl border-white/30 hover:bg-white/20 transition-all duration-300">
                Call Our Experts
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;