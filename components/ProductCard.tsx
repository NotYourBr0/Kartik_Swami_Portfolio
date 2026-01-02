
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { Project } from '../types';

interface ProductCardProps {
  product: Project;
  onClick: (project: Project) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div className="group flex flex-col gap-6 cursor-pointer" onClick={() => onClick(product)}>
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#EBE7DE] shadow-sm">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 grayscale-[0.2] group-hover:grayscale-0"
        />
        
        <div className="absolute inset-0 bg-[#2C2A26]/0 group-hover:bg-[#2C2A26]/10 transition-colors duration-500 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <span className="bg-[#F5F2EB] text-[#2C2A26] px-6 py-3 text-xs uppercase tracking-widest font-bold shadow-xl">
                    View Case Study
                </span>
            </div>
        </div>
      </div>
      
      <div>
        <div className="flex justify-between items-start">
            <h3 className="text-2xl font-serif font-medium text-[#2C2A26] mb-2 group-hover:opacity-70 transition-opacity">{product.name}</h3>
            <span className="text-[10px] font-bold uppercase tracking-widest border border-[#D6D1C7] px-2 py-1 text-[#A8A29E] rounded-full">{product.category}</span>
        </div>
        <p className="text-sm font-light text-[#5D5A53] mb-4 tracking-wide leading-relaxed line-clamp-2">{product.description}</p>
        
        <div className="flex gap-2 flex-wrap">
            {product.techStack.slice(0, 3).map((tech, i) => (
                <span key={i} className="text-xs text-[#A8A29E]">• {tech}</span>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
