import React from 'react';
import { Music, Users, Award, Globe, Heart, Target, Zap } from 'lucide-react';

const stats = [
  { label: 'Active Users', value: '2.5M+', icon: Users },
  { label: 'Artists Featured', value: '150K+', icon: Music },
  { label: 'Countries Served', value: '80+', icon: Globe },
  { label: 'Awards Won', value: '25+', icon: Award },
];

const teamMembers = [
  {
    name: 'Alex Rivera',
    role: 'CEO & Founder',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
    bio: 'Former Spotify executive with 15 years in music tech'
  },
  {
    name: 'Sarah Chen',
    role: 'Head of Content',
    image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg',
    bio: 'Music journalist and industry expert'
  },
  {
    name: 'Marcus Johnson',
    role: 'CTO',
    image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg',
    bio: 'Tech innovator focused on music discovery algorithms'
  }
];

export default function AboutSection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-6">
          <Music className="h-10 w-10 text-white" />
        </div>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">About MusicHub</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We're passionate about connecting music lovers with the artists, stories, and experiences 
          that make music such a powerful force in our lives.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full mb-4">
                <Icon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Mission & Values */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div>
          <div className="flex items-center mb-4">
            <Target className="h-8 w-8 text-purple-600 mr-3" />
            <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
          </div>
          <p className="text-gray-600 mb-6">
            To democratize music discovery and create a platform where every artist has the opportunity 
            to be heard and every fan can find their next favorite song. We believe music is a universal 
            language that brings people together across cultures and borders.
          </p>
          <p className="text-gray-600">
            Through innovative technology, curated content, and community-driven features, we're building 
            the future of music engagement.
          </p>
        </div>

        <div>
          <div className="flex items-center mb-4">
            <Heart className="h-8 w-8 text-pink-600 mr-3" />
            <h3 className="text-2xl font-bold text-gray-900">Our Values</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-start">
              <Zap className="h-5 w-5 text-purple-600 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-gray-900">Innovation</h4>
                <p className="text-gray-600 text-sm">Constantly pushing boundaries in music technology</p>
              </div>
            </div>
            <div className="flex items-start">
              <Users className="h-5 w-5 text-purple-600 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-gray-900">Community</h4>
                <p className="text-gray-600 text-sm">Building connections between artists and fans</p>
              </div>
            </div>
            <div className="flex items-start">
              <Globe className="h-5 w-5 text-purple-600 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-gray-900">Diversity</h4>
                <p className="text-gray-600 text-sm">Celebrating music from all cultures and genres</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 md:p-12 mb-16">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Story</h3>
        <div className="max-w-4xl mx-auto">
          <p className="text-gray-700 mb-4">
            MusicHub was born from a simple frustration: despite having access to millions of songs, 
            we were still struggling to discover music that truly resonated with us. In 2018, our founder 
            Alex Rivera left his position at a major streaming platform to create something different.
          </p>
          <p className="text-gray-700 mb-4">
            What started as a weekend project quickly evolved into a platform that combines cutting-edge 
            AI with human curation, creating personalized music discovery experiences that feel both 
            intelligent and authentic.
          </p>
          <p className="text-gray-700">
            Today, MusicHub serves millions of music lovers worldwide, helping them discover their next 
            favorite artist, learn about the stories behind the songs, and connect with fellow fans who 
            share their passion for music.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div>
        <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Meet Our Team</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div key={member.name} className="text-center group">
              <div className="relative mb-4 inline-block">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full object-cover mx-auto group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h4>
              <p className="text-purple-600 font-medium mb-3">{member.role}</p>
              <p className="text-gray-600 text-sm">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center mt-16">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Join Our Journey</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Whether you're an artist looking to share your music or a fan seeking your next musical obsession, 
            we'd love to have you as part of our community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-105">
              For Artists
            </button>
            <button className="bg-white border-2 border-purple-500 text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-all duration-200">
              For Fans
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}