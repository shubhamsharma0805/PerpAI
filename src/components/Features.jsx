const Features = () => {
  return (
    <section className="py-28 px-6 bg-white">

      {/* Heading */}
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-5xl font-bold">
          Why Choose <span className="text-blue-600">Prep-AI?</span>
        </h2>

        <p className="mt-5 text-lg text-gray-500">
          Everything you need to crack your next interview with confidence.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mt-16">

        <div className="bg-white border border-gray-200 rounded-3xl p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
          <div className="text-4xl mb-4">🤖</div>

          <h3 className="text-2xl font-semibold mb-3">
            AI Mock Interview
          </h3>

          <p className="text-gray-500 leading-7">
            Practice realistic interviews with AI and improve your confidence
            before the real interview.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-3xl p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
          <div className="text-4xl mb-4">💻</div>

          <h3 className="text-2xl font-semibold mb-3">
            Coding Practice
          </h3>

          <p className="text-gray-500 leading-7">
            Solve coding problems with instant feedback and detailed
            explanations.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-3xl p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
          <div className="text-4xl mb-4">📊</div>

          <h3 className="text-2xl font-semibold mb-3">
            Performance Analytics
          </h3>

          <p className="text-gray-500 leading-7">
            Discover your strengths, weaknesses and track your interview
            performance over time.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-3xl p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
          <div className="text-4xl mb-4">🎯</div>

          <h3 className="text-2xl font-semibold mb-3">
            Progress Tracking
          </h3>

          <p className="text-gray-500 leading-7">
            Stay consistent with your preparation and monitor every milestone.
          </p>
        </div>

      </div>

      {/* How It Works */}
      <div className="mt-36 text-center">
        <h2 className="text-5xl font-bold">
          How It Works
        </h2>

        <p className="mt-5 text-lg text-gray-500">
          Crack your interview in just 4 simple steps.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto mt-16">

        <div className="bg-blue-50 rounded-3xl p-8 text-center">
          <div className="text-5xl mb-4">1️⃣</div>
          <h3 className="font-semibold text-xl">Create Account</h3>
        </div>

        <div className="bg-blue-50 rounded-3xl p-8 text-center">
          <div className="text-5xl mb-4">2️⃣</div>
          <h3 className="font-semibold text-xl">Start Interview</h3>
        </div>

        <div className="bg-blue-50 rounded-3xl p-8 text-center">
          <div className="text-5xl mb-4">3️⃣</div>
          <h3 className="font-semibold text-xl">Get Feedback</h3>
        </div>

        <div className="bg-blue-50 rounded-3xl p-8 text-center">
          <div className="text-5xl mb-4">4️⃣</div>
          <h3 className="font-semibold text-xl">Track Progress</h3>
        </div>

      </div>

    </section>
  );
};

export default Features;