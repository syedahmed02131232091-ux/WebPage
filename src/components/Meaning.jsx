import { motion } from "framer-motion";
import { FaHeart, FaStar, FaUser } from "react-icons/fa";


const cards = [
  {
    icon: <FaHeart />,
    title: "My Comfy Place",
    text:
      "Even from hundreds of miles away, you have always felt like home. The person I can be completely myself with.",
  },

  {
    icon: <FaUser />,
    title: "My Bestest Friend",
    text:
      "The person I still want to tell everything to. The one I want beside me through the ordinary and the unforgettable moments.",
  },

  {
    icon: <FaStar />,
    title: "My Januest Person",
    text:
      "Almost six years later, I still choose you. Not because it's easy, but because you are worth choosing every single day.",
  },
];


export default function Meaning(){

  return (

    <section
      className="
      min-h-screen
      flex
      flex-col
      justify-center
      px-6
      py-32
      "
    >


      {/* Title */}

      <motion.div

        initial={{
          opacity:0,
          y:40
        }}

        whileInView={{
          opacity:1,
          y:0
        }}

        viewport={{
          once:true
        }}

        className="text-center mb-16"

      >

        <p className="
        uppercase
        tracking-[0.35em]
        text-pink-300
        text-sm
        mb-4
        ">
          A little reminder
        </p>


        <h2 className="
        heading-font
        text-5xl
        md:text-7xl
        text-white
        ">
          What You Mean To Me
        </h2>


      </motion.div>



      {/* Cards */}

      <div
      className="
      grid
      md:grid-cols-3
      gap-8
      max-w-6xl
      mx-auto
      "
      >


        {cards.map((card,index)=>(


          <motion.div

          key={card.title}

          initial={{
            opacity:0,
            y:60
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          viewport={{
            once:true,
            amount:.3
          }}

          transition={{
            delay:index*.2,
            duration:.8
          }}


          whileHover={{
            y:-10
          }}


          className="
          group
          rounded-3xl
          border
          border-white/10
          bg-white/5
          backdrop-blur-xl
          p-8
          text-center
          transition
          shadow-[0_0_50px_rgba(236,72,153,0.08)]
          hover:shadow-[0_0_70px_rgba(236,72,153,0.25)]
          "

          >


            {/* Icon */}

            <div
            className="
            mx-auto
            mb-6
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-full
            bg-pink-500/20
            text-pink-300
            text-2xl
            group-hover:scale-110
            transition
            "
            >

              {card.icon}

            </div>



            <h3
            className="
            heading-font
            text-4xl
            mb-5
            text-white
            "
            >

              {card.title}

            </h3>



            <p
            className="
            text-gray-300
            leading-8
            "
            >

              {card.text}

            </p>


          </motion.div>


        ))}


      </div>


    </section>

  );
}