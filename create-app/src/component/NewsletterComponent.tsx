"use client";

import { motion } from "framer-motion";

import { recipes } from "@/utils/data";

import RecipeCardComponent from "./RecipeCardComponent";

export default function Newsletter() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">

      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="
          relative
          overflow-hidden
          rounded-[40px]
          bg-[#dff5e8]
          p-16
          mt-20
        "
      >

        
        <div className="max-w-xl z-10 relative">

          
          <h2 className="text-5xl font-bold text-slate-800 leading-tight">
            Stay home & get your daily needs from our shop
          </h2>

        
          <p className="text-gray-500 mt-6">
            Start Your Daily Shopping with Nest Mart
          </p>

          
          <div className="
            flex
            bg-white
            rounded-full
            overflow-hidden
            mt-10
            w-full
            max-w-lg
            shadow-md
          ">

            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-5 outline-none"
            />

            <button className="bg-emerald-500 text-white px-10">
              Subscribe
            </button>

          </div>
        </div>

    
        <motion.img
          src="/images/vegetable.png"
          alt="vegetable"
          className="
            absolute
            bottom-0
            right-10
            w-[350px]
          "
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
        />

      </motion.section>

      
      <div className="flex flex-wrap justify-center gap-8 mtv-20">

       
      </div>
      <div className="flex justify-center items-center gap-4 mt-10">

        <button className="w-10 h-10 rounded-full bg-white shadow">
          ←
        </button>

        <button className="w-10 h-10 rounded-full bg-gray-200">
          1
        </button>

        <button className="w-10 h-10 rounded-full bg-green-500 text-white">
          2
        </button>

        <button className="w-10 h-10 rounded-full bg-gray-200">
          3
        </button>

        <button className="w-10 h-10 rounded-full bg-white shadow">
          →
        </button>

      </div>

    </main>
    );
}      

