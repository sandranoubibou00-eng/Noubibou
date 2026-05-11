"use client";
import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { MdOutlineMailOutline } from 'react-icons/md';
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";
import Image from "next/image";

const Page = () => {
  const form = useRef<HTMLFormElement>(null);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.current) return;

    emailjs
      .sendForm("service_s9l3jql", "template_cdram8q", form.current, {
        publicKey: "VtHY07drRgHgZ_M5-",
      })
      .then(
        () => {
          console.log("SUCCESS!");
          form.current?.reset();
    
        },
        (error) => {
          console.log("FAILED...", error.text);
        },
      );
  };
  return (
    <div className="min-h-screen relative flex items-center justify-center bg-gray-100 px-4 py-6 sm:py-10">
      
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 bg-white rounded-2xl shadow-lg overflow-hidden">
        
        
        <div className="relative p-6 sm:p-8 text-white bg-gradient-to-br from-blue-500 via-blue-600 to-blue-400 flex flex-col justify-between">
          
          
          <div className="absolute w-32 sm:w-40 h-32 sm:h-40 bg-purple-400 opacity-30 rounded-full top-5 right-5 blur-2xl"></div>
          <div className="absolute w-24 sm:w-32 h-24 sm:h-32 bg-gray-700 opacity-30 rounded-full bottom-5 left-5 blur-2xl"></div>

          
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                contactez-nous
              </h2>

              <p className="text-sm opacity-90 max-w-xs">
                We provide solutions to your problems. Don’t worry, we won’t spam.
              </p>
            </div>

            
            <div className="w-full sm:w-auto flex justify-center sm:block">
              <Image
                src="/img.2.jpeg"
                alt="Contact Us"
                width={180}
                height={180}
                className="object-contain absolute right-[20px] sm:mt-4 md:mt-0 drop-shadow-[0_0_20px_rgba(255,255,0,0.8)]"
              />
            </div>
          </div>

          
          <div className="space-y-4 sm:space-y-6 relative z-10 mt-4">
            <div className="flex items-center gap-3 text-sm sm:text-base">
              <FiMapPin />
              <p>Douala, Cameroon</p>
            </div>

            <div className="flex items-center gap-3 text-sm sm:text-base">
              <FiMail />
              <p>pokemon@yahoo.com</p>
            </div>

            <div className="flex items-center gap-3 text-sm sm:text-base">
              <FiPhone />
              <p>(+237) 670 167 299</p>
            </div>
          </div>
        </div>

        
        <div className="p-6 sm:p-8 bg-gray-200">
          
          <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-gray-800">
            Send us a message
          </h2>

          <form 
          ref={form}
          onSubmit={sendEmail}
          
          className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <input
              type="text"
              placeholder="First Name"
              className="p-3 rounded-lg bg-white outline-none focus:ring-2 focus:ring-blue-400 text-sm sm:text-base"
            />

            <input
              type="text"
              placeholder="Last Name"
              className="p-3 bg-white rounded-lg outline-none focus:ring-2 focus:ring-blue-400 text-sm sm:text-base"
            />

            <input
              type="email"
              placeholder="Email"
              className="p-3 bg-white rounded-lg outline-none focus:ring-2 focus:ring-blue-400 text-sm sm:text-base"
            />

            <input
              type="text"
              placeholder="Phone"
              className="p-3 bg-white rounded-lg outline-none focus:ring-2 focus:ring-blue-400 text-sm sm:text-base"
            />

            <textarea
              placeholder="Write your message here..."
              className="p-3 bg-white rounded-lg outline-none focus:ring-2 focus:ring-blue-400 sm:col-span-2 h-28 sm:h-32 resize-none text-sm sm:text-base"
            />

            <button
              type="submit"
              className="sm:col-span-2 bg-gray-800 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition text-sm sm:text-base"
            >
              Send Message
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Page;