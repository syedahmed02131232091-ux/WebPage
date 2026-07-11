import { motion } from "framer-motion";

const paragraphs = [
    `Hey Janu <3, hope you're doing well. I know I haven't been the best at expressing my feelings, but I wanted to take a moment to let you know how much you mean to me. This letter is just a small token of my love and appreciation for you for how amazing, caring, loving, and beautiful you are. I know I don't say it enough, but I love you more than words can express.`,

    `I know I'm not perfect, and I have my flaws, I hurt you most of the times, but I want you to know that I'm trying my best to be a better person for you. Although my actions may not always reflect my feelings, but please never doubt my love for you because its the only thing I'm sure of and that keeps me going every day. You're the most important person in my life, and I never want to lose you.`,

    `I'm sorry for all the times I've hurt you, for the times I've been unresponsive, and for the times you felt feelings you wanted to share with me and for the time you felt like I didn't care. I want you to know that I do care and that I love you more than anything in this world. You are my everything, and I promise to try to be a better, much more deserving partner for you because you deserve nothing but the best. I feel guilty for being the reason for your sadness and pain, and I want to make it up to you. I want to be the person who makes you feel loved, cherished, confident, and happy. I want to be the person who makes you feel like you're the most important person in the universe because you are.`,

    `I know I can't change the past, but I can promise to be better in the future. Know that these words of apology are from the bottom of my heart, and I hope you can find it in your heart to accept my apology and forgive me for my mistakes.`,

    `You are my januest person and I love you boht boht boht zyada. I hope ap thora sa ghussa thook den aur meko maaf krden cz we still have to have our beautiful future together with cutie patootie babies hamare. Once again, I'm sorry for everything, and I love you soooooooo fu*king much. I hope you find this letter as a reminder of how much you mean to me and how actually sorry I am for hurting you cz hurting you is a thing I never want to do. Oh shi- halke se ansu agye lol also boht lambi bhi hogyi umeed hai ap thak gyi hongi so I will end it here. I love you boht zyada and tu meri jaan hai <3.`,

    `آپ کا اپنا`,
];


export default function Letter() {

    return (
        <section
            id="letter"
            className="min-h-screen flex items-center justify-center px-6 py-32"
        >

            <motion.div
                initial={{
                    opacity: 0,
                    y: 60
                }}
                whileInView={{
                    opacity: 1,
                    y: 0
                }}
                viewport={{
                    once: true,
                    amount: 0.2
                }}
                transition={{
                    duration: 1
                }}
                className="
          relative
          max-w-3xl
          rounded-3xl
          border
          border-white/10
          bg-white/5
          backdrop-blur-xl
          p-8
          md:p-14
          shadow-[0_0_80px_rgba(236,72,153,0.15)]
        "
            >

                {/* Decorative glow */}
                <div
                    className="
          absolute
          -top-20
          left-1/2
          -translate-x-1/2
          h-40
          w-40
          rounded-full
          bg-pink-500/20
          blur-3xl
          "
                />


                {/* Heading */}

                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: .2 }}
                    className="
          heading-font
          text-center
          text-5xl
          md:text-6xl
          mb-12
            text-pink-300
          "
                >
                    تمہارے نام
                </motion.h2>



                {/* Letter paragraphs */}

                <div className="space-y-8">

                    {paragraphs.map((text, index) => (

                        <motion.p

                            key={index}

                            initial={{
                                opacity: 0,
                                y: 30
                            }}

                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}

                            viewport={{
                                once: true,
                                amount: .5
                            }}

                            transition={{
                                duration: .8,
                                delay: index * .15
                            }}

                            className="
              text-gray-200
              text-lg
              leading-9
              text-center
              "
                        >
                            {text}
                        </motion.p>

                    ))}

                </div>


                {/* Signature */}

                <motion.div

                    initial={{
                        opacity: 0
                    }}

                    whileInView={{
                        opacity: 1
                    }}

                    viewport={{
                        once: true
                    }}

                    transition={{
                        delay: 1.5
                    }}

                    className="
          mt-14
          text-center
          text-pink-300
          italic
          "
                >

                    💗 احمد

                </motion.div>


            </motion.div>


        </section>
    );
}