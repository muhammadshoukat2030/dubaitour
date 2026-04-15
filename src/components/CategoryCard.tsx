import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Category } from '../types';

interface CategoryCardProps {
  category: Category;
  key?: string | number;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link to={`/tours?category=${category.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl">
      <img
        src={category.image}
        alt={category.title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
      
      <div className="absolute bottom-0 left-0 w-full p-8">
        <motion.h3 
          className="text-2xl font-bold text-white mb-2 tracking-tight"
          initial={{ y: 10, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
        >
          {category.title}
        </motion.h3>
        <div className="h-1 w-0 bg-amber-500 transition-all duration-500 group-hover:w-12" />
      </div>
    </Link>
  );
}
