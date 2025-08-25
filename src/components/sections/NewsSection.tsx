import React from 'react';
import { Clock, User, ExternalLink } from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  category: string;
  image: string;
}

const newsItems: NewsItem[] = [
  {
    id: '1',
    title: 'Grammy Awards 2024: Complete Winners List and Highlights',
    excerpt: 'The biggest night in music delivered unforgettable performances and surprising wins. Here\'s everything you need to know about this year\'s ceremony.',
    author: 'Sarah Johnson',
    publishedAt: '2 hours ago',
    category: 'Awards',
    image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg'
  },
  {
    id: '2',
    title: 'Rising Stars: 10 Artists to Watch in 2024',
    excerpt: 'From indie rock to electronic pop, these emerging artists are set to make waves in the music industry this year.',
    author: 'Mike Chen',
    publishedAt: '5 hours ago',
    category: 'Artists',
    image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg'
  },
  {
    id: '3',
    title: 'The Evolution of Streaming: How AI is Changing Music Discovery',
    excerpt: 'Artificial intelligence is revolutionizing how we discover new music. Explore the latest developments in music recommendation technology.',
    author: 'Alex Rivera',
    publishedAt: '1 day ago',
    category: 'Technology',
    image: 'https://images.pexels.com/photos/164745/pexels-photo-164745.jpeg'
  },
  {
    id: '4',
    title: 'Vinyl Revival: Why Physical Media is Making a Comeback',
    excerpt: 'Sales of vinyl records have reached their highest point in decades. We explore the reasons behind this analog renaissance.',
    author: 'Emma Davis',
    publishedAt: '2 days ago',
    category: 'Industry',
    image: 'https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg'
  }
];

export default function NewsSection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Latest Music News</h2>
        <p className="text-gray-600">Stay updated with the latest happenings in the music world</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {newsItems.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
          >
            <div className="relative overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {item.category}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors duration-200">
                {item.title}
              </h3>
              <p className="text-gray-600 mb-4 line-clamp-3">
                {item.excerpt}
              </p>
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {item.author}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {item.publishedAt}
                  </div>
                </div>
                <button className="flex items-center text-purple-600 hover:text-purple-700 font-medium">
                  Read more
                  <ExternalLink className="h-4 w-4 ml-1" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Load More Button */}
      <div className="text-center mt-12">
        <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-105">
          Load More News
        </button>
      </div>
    </div>
  );
}