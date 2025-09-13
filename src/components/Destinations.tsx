import { MapPin, Star, Heart, ArrowRight, Globe, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const destinations = [
  {
    id: 1,
    name: 'Bali, Indonesia',
    country: 'Indonesia',
    rating: 4.9,
    reviews: 2847,
    price: 1899,
    image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&q=80',
    description: 'Tropical paradise with stunning beaches, ancient temples, and rich cultural heritage'
  },
  {
    id: 2,
    name: 'Santorini, Greece',
    country: 'Greece',
    rating: 4.8,
    reviews: 1923,
    price: 2299,
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80',
    description: 'Iconic white-washed buildings perched on dramatic cliffs overlooking the Aegean Sea'
  },
  {
    id: 3,
    name: 'Maldives',
    country: 'Maldives',
    rating: 4.9,
    reviews: 3156,
    price: 3199,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    description: 'Crystal clear turquoise waters, pristine beaches, and luxurious overwater villas'
  },
  {
    id: 4,
    name: 'Tokyo, Japan',
    country: 'Japan',
    rating: 4.7,
    reviews: 2104,
    price: 2599,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    description: 'Ultra-modern metropolis seamlessly blending ancient traditions with cutting-edge innovation'
  },
  {
    id: 5,
    name: 'Maui, Hawaii',
    country: 'USA',
    rating: 4.8,
    reviews: 2654,
    price: 2799,
    image: 'https://images.unsplash.com/photo-1542259009477-d625272157b7?w=800&q=80',
    description: 'Volcanic landscapes, world-class beaches, and the legendary Road to Hana adventure'
  },
  {
    id: 6,
    name: 'Dubai, UAE',
    country: 'UAE',
    rating: 4.6,
    reviews: 1876,
    price: 1999,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
    description: 'Futuristic skyline, luxury shopping, and world-class hospitality in the desert'
  }
];

const Destinations = () => {
  return (
    <section id="destinations" className="py-32 bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/3 via-transparent to-transparent"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-amber-200/20 to-orange-300/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-purple-300/20 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-24 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full px-6 py-2 mb-6 text-sm font-medium">
            <Globe className="w-4 h-4" />
            Premium Destinations
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 text-slate-800 leading-tight">
            Curated
            <span className="block bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Luxury Escapes
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-light">
            Experience the world's most extraordinary destinations through our carefully curated collection 
            of luxury travel experiences.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
          {destinations.map((destination, index) => (
            <Card key={destination.id} className="group overflow-hidden rounded-3xl shadow-xl border border-white/50 bg-white/80 backdrop-blur-sm hover:shadow-2xl hover:shadow-slate-900/10 transition-all duration-700 animate-fade-in hover:-translate-y-2" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="relative overflow-hidden">
                <img 
                  src={destination.image} 
                  alt={`Luxury travel destination: ${destination.name}, ${destination.country}`}
                  className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="absolute top-6 right-6 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-110"
                >
                  <Heart className="h-5 w-5" />
                </Button>
                
                {/* Rating Badge */}
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-2 flex items-center gap-2 shadow-lg">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-bold text-slate-800">{destination.rating}</span>
                </div>
                
                {/* Price Badge */}
                <div className="absolute bottom-6 right-6 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-2xl px-4 py-2 font-bold text-lg shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-500">
                  ${destination.price}
                </div>
              </div>
              
              <div className="p-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-slate-800 mb-2 group-hover:text-slate-900 transition-colors">{destination.name}</h3>
                  <p className="text-slate-600 flex items-center font-medium">
                    <MapPin className="h-4 w-4 mr-2 text-amber-500" />
                    {destination.country}
                  </p>
                </div>
                
                <p className="text-slate-600 mb-8 leading-relaxed line-clamp-3">{destination.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-500">
                    <Users className="h-4 w-4" />
                    <span className="text-sm font-medium">{destination.reviews} travelers</span>
                  </div>
                  <Button variant="premium" className="group-hover:shadow-lg transition-all duration-300 rounded-xl px-6">
                    Discover
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button variant="sunset" size="lg" className="px-12 py-4 text-lg font-semibold rounded-2xl hover:shadow-xl transition-all duration-300">
            View All Destinations
            <ArrowRight className="ml-3 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Destinations;