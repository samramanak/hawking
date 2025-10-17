"use client";
import React, { JSX } from "react";

import { motion } from "framer-motion";
import Image from "next/image";

export default function StephenHawkingPage(): JSX.Element {
  return (
    <main className="relative min-h-screen overflow-hidden font-sans text-gray-100 bg-gradient-to-br from-indigo-900 via-black to-gray-900">
      {/* Animated gradient overlay */}
      <motion.div
        aria-hidden
        className="absolute inset-0 opacity-40 bg-gradient-to-r from-blue-800 via-purple-800 to-indigo-800"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-16 text-center">
        <h1 className="text-5xl font-bold mb-4 text-white drop-shadow-lg">
          Stephen Hawking
        </h1>
        <p className="max-w-2xl text-lg text-gray-300 mb-8">
          Stephen Hawking (1942 – 2018) ek mashhoor British scientist aur cosmologist thay, 
          jinhon ne black holes aur universe ke raazon par ahem kaam kiya. Unki zindagi ne 
          duniya ko yeh seekh di ke jazba aur hosla insani taqat ka sabse bada raaz hai.
        </p>

        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/e/eb/Stephen_Hawking.StarChild.jpg"
          alt="Stephen Hawking"
          width={320}
          height={320}
          className="rounded-2xl shadow-2xl border-4 border-indigo-500 mb-10"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
          {/* Home */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20"
          >
            <h2 className="text-2xl font-semibold text-indigo-300 mb-2">
              Home
            </h2>
            <p className="text-gray-300">
              Yeh page Stephen Hawking ki zindagi aur unke kaam ka ek chhota sa jhalak hai 
              — unhone apni zindagi mein ilm aur umeed ka noor phailaya.
            </p>
          </motion.div>

          {/* About */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20"
          >
            <h2 className="text-2xl font-semibold text-indigo-300 mb-2">
              About
            </h2>
            <p className="text-gray-300">
              Hawking Cambridge University mein Professor thay. Unhone " A Brief History of Time "
              likhi jo science ko logo tak le aai. ALS bimari ke bawajood unhone apna kaam jaari rakha.
            </p>
          </motion.div>

          {/* Contact */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20"
          >
            <h2 className="text-2xl font-semibold text-indigo-300 mb-2">
              Contact
            </h2>
            <p className="text-gray-300">
              Agar aap Stephen Hawking ke research ya quotes mein dilchaspi rakhte hain, to 
              unki foundation ki website ya books search kar sakte hain — 
              unka kaam aaj bhi inspiration hai.
            </p>
          </motion.div>
        </div>

        <p className="mt-12 text-sm text-gray-400">
          “However difficult life may seem, there is always something you can do and succeed at.” – Stephen Hawking
        </p>
      </div>
    </main>
  );
}
