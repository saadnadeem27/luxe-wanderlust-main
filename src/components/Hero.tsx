import { Search, Calendar, Users, MapPin, Star, Shield, Award, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import heroImage from '@/assets/travel-hero.jpg';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Background Image with Professional Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Luxury travel destination with pristine beaches and crystal waters" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-800/70 to-slate-900/90"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Hero Content */}
        <div className="text-center mb-16 animate-fade-in">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8 text-white/90 text-sm">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>Trusted by 50,000+ travelers worldwide</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 leading-tight text-white">
            Luxury Travel
            <span className="block bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Reimagined
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl lg:text-2xl mb-10 text-white/80 max-w-3xl mx-auto leading-relaxed font-light">
            Discover extraordinary destinations with our curated luxury experiences. 
            Every journey is crafted to perfection, just for you.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <Button variant="hero" size="lg" className="text-base px-10 py-4 h-14">
              <Search className="mr-3 h-5 w-5" />
              Explore Destinations
            </Button>
            <Button variant="glass" size="lg" className="text-base px-10 py-4 h-14">
              <Calendar className="mr-3 h-5 w-5" />
              Plan Your Journey
            </Button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16 animate-fade-in">
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
              <div className="text-3xl font-bold text-white mb-2">50K+</div>
              <div className="text-white/70 text-sm">Happy Travelers</div>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
              <div className="text-3xl font-bold text-white mb-2">150+</div>
              <div className="text-white/70 text-sm">Destinations</div>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
              <div className="text-3xl font-bold text-white mb-2">4.9★</div>
              <div className="text-white/70 text-sm">Customer Rating</div>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
              <div className="text-3xl font-bold text-white mb-2">15+</div>
              <div className="text-white/70 text-sm">Years Experience</div>
            </div>
          </div>
        </div>

        {/* Premium Search Card */}
        <Card className="bg-white/95 backdrop-blur-2xl border border-white/30 rounded-3xl shadow-2xl max-w-5xl mx-auto animate-fade-in hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.3)] transition-all duration-700">
          <div className="p-8 sm:p-10">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-slate-800 mb-2">Find Your Perfect Escape</h3>
              <p className="text-slate-600">Discover luxury destinations tailored to your preferences</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-700 flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-amber-500" />
                  Destination
                </label>
                <select className="w-full p-4 rounded-xl border border-slate-200 bg-white text-slate-800 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all">
                  <option>Select destination</option>
                  <option>Bali, Indonesia</option>
                  <option>Maldives</option>
                  <option>Santorini, Greece</option>
                  <option>Maui, Hawaii</option>
                  <option>Dubai, UAE</option>
                </select>
              </div>
              
              <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-700 flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-emerald-500" />
                  Check-in
                </label>
                <input 
                  type="date" 
                  className="w-full p-4 rounded-xl border border-slate-200 bg-white text-slate-800 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                />
              </div>
              
              <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-700 flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-blue-500" />
                  Check-out
                </label>
                <input 
                  type="date" 
                  className="w-full p-4 rounded-xl border border-slate-200 bg-white text-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>
              
              <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-700 flex items-center">
                  <Users className="w-4 h-4 mr-2 text-purple-500" />
                  Travelers
                </label>
                <select className="w-full p-4 rounded-xl border border-slate-200 bg-white text-slate-800 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all">
                  <option>1 Traveler</option>
                  <option>2 Travelers</option>
                  <option>3 Travelers</option>
                  <option>4+ Travelers</option>
                </select>
              </div>
            </div>
            
            <Button variant="sunset" size="lg" className="w-full text-lg py-4 h-14 rounded-xl font-semibold">
              <Search className="mr-3 h-5 w-5" />
              Discover Luxury Experiences
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Hero;