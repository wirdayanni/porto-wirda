import { Link } from "react-scroll";

function Navbar() {
  return (
    <nav className="bg-white shadow fixed w-full top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
        <h1 className="font-bold text-xl">Wirda Portfolio</h1>
        <div className="space-x-6">
          <Link to="about" smooth className="cursor-pointer">About</Link>
          <Link to="projects" smooth className="cursor-pointer">Projects</Link>
          <Link to="contact" smooth className="cursor-pointer">Contact</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;