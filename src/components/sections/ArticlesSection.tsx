import React from 'react';
import { Clock, User, BookOpen, Heart } from 'lucide-react';

interface Article {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  readTime: string;
  category: string;
  image: string;
  likes: number;
}

const articles: Article[] = [
  {
    id: '1',
    title: 'The Psychology of Music: How Songs Affect Our Emotions',
    excerpt: 'Dive deep into the science behind why certain melodies can make us cry, dance, or feel nostalgic. Understanding the emotional power of music.',
    author: 'Dr. Maria Rodriguez',
    publishedAt: 'March 15, 2024',
    readTime: '8 min read',
    category: 'Psychology',
    image: 'https://images.pexels.com/photos/3586966/pexels-photo-3586966.jpeg',
    likes: 234
  },
  {
    id: '2',
    title: 'From Bedroom to Billboard: The DIY Music Production Revolution',
    excerpt: 'How modern technology has democratized music creation, allowing artists to produce chart-topping hits from their bedrooms.',
    author: 'James Wilson',
    publishedAt: 'March 12, 2024',
    readTime: '12 min read',
    category: 'Production',
    image: 'https://images.pexels.com/photos/1751731/pexels-photo-1751731.jpeg',
    likes: 189
  },
  {
    id: '3',
    title: 'The Business of Beats: Understanding Music Royalties in 2024',
    excerpt: 'A comprehensive guide to how artists, producers, and songwriters earn money from their music in the streaming age.',
    author: 'Lisa Chang',
    publishedAt: 'March 10, 2024',
    readTime: '15 min read',
    category: 'Business',
    image: 'https://images.pexels.com/photos/210922/pexels-photo-210922.jpeg',
    likes: 156
  },
  {
    id: '4',
    title: 'Sustainable Touring: How Artists are Going Green on the Road',
    excerpt: 'Exploring innovative ways musicians are reducing their carbon footprint while maintaining spectacular live performances.',
    author: 'Tom Green',
    publishedAt: 'March 8, 2024',
    readTime: '10 min read',
    category: 'Sustainability',
    image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
    likes: 201
  },
  {
    id: '5',
    title: 'The Art of Album Sequencing: Creating the Perfect Musical Journey',
    excerpt: 'Why the order of songs matters more than you think, and how legendary albums create emotional narratives through careful sequencing.',
    author: 'Rachel Park',
    publishedAt: 'March 5, 2024',
    readTime: '7 min read',
    category: 'Creativity',
    image: 'https://images.pexels.com/photos/1449844/pexels-photo-1449844.jpeg',
    likes: 178
  },
  {
    id: '6',
    title: 'Breaking Barriers: Women Shaping the Future of Electronic Music',
    excerpt: 'Celebrating the pioneering female artists who are redefining electronic music and inspiring the next generation of producers.',
    author: 'Nina Patel',
    publishedAt: 'March 3, 2024',
    readTime: '11 min read',
    category: 'Artists',
    image: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg',
    likes: 267
  }
];

export default function ArticlesSection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">In-Depth Articles</h2>
        <p className="text-gray-600">Explore comprehensive insights into music culture, industry, and artistry</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Featured Article */}
        <div className="lg:col-span-2">
          <article className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300">
            <div className="relative overflow-hidden">
              <img
                src={articles[0].image}
                alt={articles[0].title}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Featured
                </span>
              </div>
            </div>
            
            <div className="p-8">
              <div className="flex items-center space-x-2 mb-3">
                <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-md text-xs font-medium">
                  {articles[0].category}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors duration-200">
                {articles[0].title}
              </h3>
              
              <p className="text-gray-600 mb-6">
                {articles[0].excerpt}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {articles[0].author}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {articles[0].readTime}
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <Heart className="h-4 w-4 mr-1 text-red-500" />
                  {articles[0].likes}
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Article List */}
        <div className="space-y-6">
          {articles.slice(1).map((article) => (
            <article
              key={article.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group cursor-pointer"
            >
              <div className="flex">
                <div className="flex-shrink-0">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-24 h-24 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="flex-1 p-4">
                  <div className="mb-2">
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs font-medium">
                      {article.category}
                    </span>
                  </div>
                  
                  <h4 className="text-sm font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-200 line-clamp-2">
                    {article.title}
                  </h4>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center space-x-2">
                      <span>{article.readTime}</span>
                      <span>•</span>
                      <span>{article.publishedAt}</span>
                    </div>
                    <div className="flex items-center">
                      <Heart className="h-3 w-3 mr-1 text-red-400" />
                      {article.likes}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="mt-12 text-center">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-8">
          <BookOpen className="h-12 w-12 text-purple-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Want to contribute?</h3>
          <p className="text-gray-600 mb-4">Share your music insights with our community</p>
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-200">
            Submit an Article
          </button>
        </div>
      </div>
    </div>
  );
}