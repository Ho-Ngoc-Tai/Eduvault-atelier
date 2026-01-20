'use client';

import { useState } from 'react';

export default function CategoriesSection() {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', label: 'All Courses' },
    { id: 'development', label: 'Development' },
    { id: 'design', label: 'Design' },
    { id: 'business', label: 'Business' },
    { id: 'marketing', label: 'Marketing' },
    { id: 'photography', label: 'Photography' },
  ];

  return (
    <section className="mx-auto max-w-[1280px] px-6 pt-20 pb-12 lg:px-10">
      <div className="flex flex-col items-center gap-3 text-center mb-12">
        <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900">Explore Categories</h2>
        <p className="max-w-[600px] text-lg text-gray-600">
          Choose from a wide variety of topics and start your journey towards excellence today.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 border-b border-gray-200">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveTab(category.id)}
            className={`px-6 py-3 text-sm font-semibold transition-all relative ${
              activeTab === category.id
                ? 'text-primary'
                : 'text-gray-600 hover:text-primary'
            }`}
          >
            {category.label}
            {activeTab === category.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></span>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
