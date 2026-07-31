import { motion } from "framer-motion";

const words = ["Ace", "Your", "Next", "Interview"];
const Hero = () => {
  return (
    <div className="flex items-center justify-between min-h-screen lg:px-20 ">
      <div className="left w-1/2">
        <div className="flex items-center justify-center mt-24 mb-6 text-5xl font-bold">
          {words.map((word, index) => (
            <motion.span
              key={word}
              className={`mr-3 ${
                word === "Interview" ? "text-blue-600" : "text-black"
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.2,
                duration: 0.5,
              }}
            >
              {word}
            </motion.span>
          ))}
        </div>
        <div className="flex justify-center px-5">
          <h2 className=" text-center ">
            Boost your confidence with realistic AI-powered mock interviews and
            land your dream job 🚀
          </h2>
        </div>
        <div className="flex justify-center gap-5 mt-8">
          <button className="bg-blue-700 px-5 py-3 rounded-lg text-white">
            Get Started
          </button>
          <button className="border-2 rounded-lg px-5 py-3 bg-gray-300 hover:bg-gray-100 hover:scale-105">
            Explore Features
          </button>
        </div>
      </div>

      <div className="right flex justify-center items-center w-1/2">
        <img src="https://interviewcopilotai.com/wp-content/uploads/2025/05/AI-Interview-Prep.jpg" alt="" />
      </div>
    </div>
  );
};

export default Hero;
