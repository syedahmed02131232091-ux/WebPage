import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-6">
      <div className="max-w-3xl text-center">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-4 uppercase tracking-[0.35em] text-pink-300 text-sm"
        >
          For My Januest Person
        </motion.p>

        <motion.h1 style={{ color: "white" }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="heading-font text-6xl md:text-8xl leading-tight"
        >
          To The Girl
          <br />
          Who Has My Heart
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .5 }}
          className="mx-auto mt-8 max-w-xl text-lg text-gray-300 leading-8"
        >
          کیونکہ دل کو دل سے راہ ہوتی ہے۔
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12"
        >
          <a
            href="#letter"
            className="inline-flex items-center gap-3 rounded-full bg-pink-500 px-8 py-4 text-lg font-medium transition hover:scale-105 hover:bg-pink-400"
          >
            <FaHeart />
            Read My Letter
          </a>
        </motion.div>

      </div>
    </section>
  );
}