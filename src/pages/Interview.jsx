import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Interview = () => {
  const navigate = useNavigate();

  const questions = [
    "Tell me about Yourself.",
    "What are your strengths?",
    "Why should we hire you?",
    "Explain the virtual DOM.",
    "What is react?",
  ];

 

  const [answer, setAnswer] = useState("");
  const [currentQuestion, setCurrentQuestion] = useState(0);

   const progress = ((currentQuestion + 1) / questions.length) * 100; 

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswer("");
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setAnswer("");
    }
  };

  return (
    <div className="min-h-screen bg-gray-400">
      <nav className="flex justify-between items-center px-10 py-5 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600">
          Prep<span className="text-indigo-500">AI</span>
        </h1>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            Dashboard
          </button>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-10 py-10">
        <h1 className="text-4xl font-bold">Frontend Developer Interview</h1>

        <p className="text-gray-500 mt-3">
          Question <span className="font-semibold">{currentQuestion + 1}</span>{" "}
          of <span className="font-semibold">{questions.length}</span>
        </p>


        <div className="w-full bg-gray-300 rounded-full h-3 mt-6">
          <div 
          className="bg-blue-600 h-3 rounded-full"
          style={{width: `${progress}%`}}>
          </div>
        </div>
        <p
        className="text-sm text-gray-500 mt-2"
        >{Math.round(progress)}% Completed</p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8 mt-10">
        <h2 className="text-xl font-semibold text-gray-500">
          Question {currentQuestion + 1}
        </h2>
        <h1 className="text-3xl font-bold mt-4">
          {questions[currentQuestion]}
        </h1>
      </div>

      <div className="mt-8">
        <label className="block text-lg font-semibold mb-3">Your Answer</label>
        <textarea
          className="w-full h-40 border border-gray-300 rounded-2xl p-4 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter Your answer"
          value={answer}
          onChange={(e) => {
            setAnswer(e.target.value);
          }}
        ></textarea>
      </div>

      <div className="flex justify-between mt-6">
        {currentQuestion > 0 ? (
          <button
            onClick={handlePrevious}
            className="bg-gray-600 text-white px-6 py-3 rounded-xl hover:bg-gray-700 transition"
          >
            Previous
          </button>
        ) : (
          <div></div> // Empty space to keep Next on the right
        )}

        {currentQuestion < questions.length - 1 ? (<button
         onClick={handleNext}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
            Next Question
        </button>):(
          <button className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition">
              Finish My Interview
          </button>
        )}
          
       
      </div>
    </div>
  );
};

export default Interview;
