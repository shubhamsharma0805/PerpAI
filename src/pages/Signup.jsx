import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e)=>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value,
      [e.target.email]:e.target.value,
      [e.target.password]:e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify(formData)); 
    navigate("/login")
  }
  console.log(formData);
  
  return (
    <div className="min-h-screen flex items-center justify-center gap-20 px-10">
      <div className="flex justify-center w-1/2">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl h-[500px] w-[400px] p-8 flex flex-col justify-between">
          <h2 className="text-3xl font-bold text-white">
            Crack Interviews with AI
          </h2>
          <p className="text-blue-100 mt-4 leading-7">
            Practice realistic AI interviews, improve your confidence, and get
            instant feedback.
          </p>
          <div className="mt-10 bg-white/10 backdrop-blur-md rounded-2xl p-5">
            <p className="bg-white text-black rounded-xl px-4 py-2 w-fit">
              Tell me about yourself.
            </p>

            <p className="bg-blue-500 text-white rounded-xl px-4 py-2 w-fit ml-auto mt-3">
              I'm a final year AI student.
            </p>

            <p className="bg-white text-black rounded-xl px-4 py-2 w-fit mt-3">
              Great! Let's begin.
            </p>
          </div>
        </div>
      </div>
      <div className="w-1/2 max-w-md">
        <h1 className="text-4xl font-bold">Welcome</h1>
        <p className="text-gray-500 mt-3">
          Let's Start your interview preparation.
        </p>
        <form 
        className="space-y-4 mt-4"
        onSubmit={handleSubmit}
        >
          <label className="">Username</label>
          <input
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
            type="text"
            placeholder="Enter your username"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          <label>Email</label>
          <input
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
            type="email"
            placeholder="Enter your email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          <label>password</label>
          <input
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
            type="password"
            placeholder="Enter your password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          <button 
          className="w-full bg-blue-600 text-white py-3 rounded-xl"
          type="submit"
          >
            Signup
          </button>
          <div>
            Already have account?{" "}
            <Link to="/login">
              <span>Login </span>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
