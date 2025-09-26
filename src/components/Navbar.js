import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center sticky top-0">
      <h1 className="text-xl font-bold">Wirda's Portfolio</h1>
      <div className="space-x-6">
        <a href="#about" className="hover:text-gray-300">About</a>
        <a href="#projects" className="hover:text-gray-300">Projects</a>
        <a href="#contact" className="hover:text-gray-300">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
