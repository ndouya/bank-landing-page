"use client";
import { useState } from 'react';

const articleData = [
  {
    image: '/image-currency.jpg',
    author: 'Claire Robinson',
    title: 'Receive money in any currency with no fees',
    content: 'The world is getting smaller and we’re becoming more mobile. So why should you be limited to receiving money in just one…',
  },
  {
    image: '/image-restaurant.jpg',
    author: 'Wilson Hutton',
    title: 'Treat yourself without worrying about money',
    content: 'Our team works hard to ensure our customers can go out and enjoy a good meal without pausing to check their balance…',
  },
  {
    image: '/image-plane.jpg',
    author: 'Wilson Hutton',
    title: 'Take your Easybank card everywhere',
    content: 'We want you to enjoy your travels. This is why we don’t charge any fees on purchases while you’re abroad. We’ll even show you…',
  },
  {
    image: '/image-confetti.jpg',
    author: 'Claire Robinson',
    title: 'Our invite-only Beta accounts are now live!',
    content: 'After a lot of hard work by the whole team, we’re excited to launch our closed beta. It’s easy to request an invite through the site...',
  }
];

const Articles = () => {
  return (
    <section className="bg-very-light-gray py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl lg:text-4xl text-dark-blue mb-10 text-center lg:text-left">
          Latest Articles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {articleData.map((article) => (
            <div 
              key={article.title} 
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:-translate-y-2 transition-transform duration-300 cursor-pointer group"
            >
              {/* Image Section */}
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-48 object-cover" 
              />

              {/* Text Content Section */}
              <div className="p-6">
                <span className="text-xs text-grayish-blue">
                  By {article.author}
                </span>
                
                <h3 className="text-dark-blue text-lg font-semibold my-3 group-hover:text-lime-green transition-colors">
                  {article.title}
                </h3>
                
                <p className="text-grayish-blue text-sm leading-relaxed">
                  {article.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Articles;