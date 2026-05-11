"use client"
import { motion } from "framer-motion";

type Props = {
  title: string;
  category: string;
  image: string;
};


export default function RecipeCard({
  title,
  category,
  image,
}: Props) {
  return (
     <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-3xl overflow-hidden"
    >
    

    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300">
      <div className="overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-56 object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <div className="p-5">
        <p className="text-gray-400 text-sm mb-2">
          {category}
        </p>

        <h3 className="text-lg font-semibold text-gray-800 leading-snug">
          {title}
        </h3>

        <div className="flex justify-center gap-3 text-sm text-gray-400 mt-4">
          <span>25 April 2022</span>
          <span>126k Views</span>
          <span>4 mins read</span>
        </div>
      </div>
    </div>
    </motion.div>
  );

}