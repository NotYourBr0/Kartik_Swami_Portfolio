
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useMemo } from 'react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import ProductCard from './ProductCard';

const categories = ['All', 'Full Stack', 'AI/ML', 'Tools'];

interface ProductGridProps {
  onProductClick: (project: Project) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ onProductClick }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="work" className="py-32 px-6 md:px-12 bg-[#F5F2EB]">
      <div className="max-w-[1800px] mx-auto">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 pb-8 border-b border-[#D6D1C7]">
            <div>
                <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] mb-4">Portfolio</span>
                <h2 className="text-4xl md:text-6xl font-serif text-[#2C2A26]">Selected Works</h2>
            </div>

            {/* Filter */}
            <div className="flex flex-wrap gap-6 mt-8 md:mt-0">
                {categories.map(cat => (
                <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                    activeCategory === cat 
                        ? 'text-[#2C2A26] underline underline-offset-8' 
                        : 'text-[#A8A29E] hover:text-[#2C2A26]'
                    }`}
                >
                    {cat}
                </button>
                ))}
            </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20">
          {filteredProjects.map(project => (
            <ProductCard key={project.id} product={project} onClick={onProductClick} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
