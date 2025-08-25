import React, { useState } from 'react';
import { Calendar, MapPin, Music, Users, Ticket, Star } from 'lucide-react';

interface Festival {
  id: string;
  name: string;
  description: string;
  date: string;
  endDate: string;
  location: string;
  image: string;
  genres: string[];
  capacity: string;
  price: string;
  rating: number;
  featured: boolean;
}

const festivals: Festival[] = [
  {
    id: '1',
    name: 'Electric Summer Festival',
    description: 'The biggest electronic music festival featuring world-renowned DJs and cutting-edge stage production.',
    date: '2024-07-15',
    endDate: '2024-07-17',
    location: 'Miami, Florida',
    image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg',
    genres: ['Electronic', 'House', 'Techno'],
    capacity: '50,000',
    price: '$299',
    rating: 4.8,
    featured: true
  },
  {
    id: '2',
    name: 'Indie Vibes Weekend',
    description: 'Discover emerging indie artists and beloved favorites in an intimate outdoor setting.',
    date: '2024-08-05',
    endDate: '2024-08-07',
    location: 'Portland, Oregon',
    image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg',
    genres: ['Indie Rock', 'Alternative', 'Folk'],
    capacity: '15,000',
    price: '$189',
    rating: 4.6,
    featured: false
  },
  {
    id: '3',
    name: 'Jazz & Blues Heritage',
    description: 'Celebrate the rich history of jazz and blues with legendary performers and rising stars.',
    date: '2024-09-10',
    endDate: '2024-09-12',
    location: 'New Orleans, Louisiana',
    image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
    genres: ['Jazz', 'Blues', 'Soul'],
    capacity: '25,000',
    price: '$225',
    rating: 4.9,
    featured: true
  },
  {
    id: '4',
    name: 'Rock Revolution',
    description: 'Heavy riffs and powerful performances from the biggest names in rock and metal.',
    date: '2024-06-20',
    endDate: '2024-06-22',
    location: 'Chicago, Illinois',
    image: 'https://images.pexels.com/photos/164745/pexels-photo-164745.jpeg',
    genres: ['Rock', 'Metal', 'Punk'],
    capacity: '40,000',
    price: '$259',
    rating: 4.7,
    featured: false
  },
  {
    id: '5',
    name: 'World Music Fusion',
    description: 'A celebration of global sounds bringing together artists from every continent.',
    date: '2024-10-15',
    endDate: '2024-10-17',
    location: 'San Francisco, California',
    image: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg',
    genres: ['World', 'Fusion', 'Folk'],
    capacity: '20,000',
    price: '$199',
    rating: 4.5,
    featured: false
  }
];

export default function FestivalsSection() {
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  
  const allGenres = ['All', ...Array.from(new Set(festivals.flatMap(f => f.genres)))];
  const filteredFestivals = selectedGenre === 'All' 
    ? festivals 
    : festivals.filter(f => f.genres.includes(selectedGenre));

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Music Festivals</h2>
        <p className="text-gray-600">Discover amazing music festivals around the world</p>
      </div>

      {/* Genre Filter */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          {allGenres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedGenre === genre
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Festivals */}
      <div className="mb-12">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Featured Events</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredFestivals.filter(f => f.featured).map((festival) => (
            <div
              key={festival.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className="relative overflow-hidden">
                <img
                  src={festival.image}
                  alt={festival.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    Featured
                  </span>
                </div>
                <div className="absolute top-4 right-4 flex items-center bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
                  <Star className="h-4 w-4 text-yellow-400 mr-1" />
                  <span className="text-white text-sm font-medium">{festival.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-200">
                  {festival.name}
                </h4>
                <p className="text-gray-600 mb-4">{festival.description}</p>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-gray-500">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span className="text-sm">
                      {formatDate(festival.date)} - {formatDate(festival.endDate)}
                    </span>
                  </div>
                  <div className="flex items-center text-gray-500">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span className="text-sm">{festival.location}</span>
                  </div>
                  <div className="flex items-center text-gray-500">
                    <Users className="h-4 w-4 mr-2" />
                    <span className="text-sm">Up to {festival.capacity} attendees</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {festival.genres.map((genre) => (
                    <span
                      key={genre}
                      className="bg-purple-100 text-purple-800 px-2 py-1 rounded-md text-xs font-medium"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-purple-600">
                    {festival.price}
                  </div>
                  <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-200 flex items-center">
                    <Ticket className="h-4 w-4 mr-2" />
                    Get Tickets
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Festivals Grid */}
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-6">All Festivals</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFestivals.filter(f => !f.featured).map((festival) => (
            <div
              key={festival.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group cursor-pointer"
            >
              <div className="relative overflow-hidden">
                <img
                  src={festival.image}
                  alt={festival.name}
                  className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 flex items-center bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
                  <Star className="h-3 w-3 text-yellow-400 mr-1" />
                  <span className="text-white text-xs font-medium">{festival.rating}</span>
                </div>
              </div>
              
              <div className="p-4">
                <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-200">
                  {festival.name}
                </h4>
                
                <div className="space-y-2 mb-3">
                  <div className="flex items-center text-gray-500">
                    <Calendar className="h-3 w-3 mr-2" />
                    <span className="text-xs">{formatDate(festival.date)}</span>
                  </div>
                  <div className="flex items-center text-gray-500">
                    <MapPin className="h-3 w-3 mr-2" />
                    <span className="text-xs">{festival.location}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-1 mb-3">
                  {festival.genres.slice(0, 2).map((genre) => (
                    <span
                      key={genre}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs"
                    >
                      {genre}
                    </span>
                  ))}
                  {festival.genres.length > 2 && (
                    <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded-md text-xs">
                      +{festival.genres.length - 2}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold text-purple-600">
                    {festival.price}
                  </div>
                  <button className="bg-purple-600 text-white px-4 py-1 rounded-md text-sm font-medium hover:bg-purple-700 transition-colors duration-200">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}