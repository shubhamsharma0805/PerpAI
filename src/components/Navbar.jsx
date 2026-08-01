import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <div className="flex items-center justify-between px-8 py-4">
        <div className="cursor-pointer">
          <img 
          className="h-12 w-12 rounded-full overflow-hidden cursor-pointer" 
          src="https://images.unsplash.com/photo-1777973320577-7ea820fc57a3?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
          alt="" 
          />
        </div>
        <div 
        className="flex cursor-pointer items-center justify-center gap-5"
        >
          <p className="hover:text-blue-600 transition-all duration-300">Home</p>
          <p className="hover:text-blue-600 transition-all duration-300">About</p>
          <p className="hover:text-blue-600 transition-all duration-300">Features</p>
        </div>
        <div className="flex items-center gap-4">
          <Link to='/login' className="px-4 py-2 cursor-pointer hover:bg-amber-600 rounded-full hover:scale-105 transition-all duration-300">Login</Link>
          <button className="bg-indigo-600 px-4 py-2 rounded-full rounded-2xl text-white cursor-pointer hover:bg-blue-400 hover:scale-105  transition-all duration-300">Get Started</button>
        </div>
    </div>
  )
}

export default Navbar