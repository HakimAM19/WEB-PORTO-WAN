import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-700 p-3 text-white space-x-4">
      <Link to="/">Halaman 1</Link>
      <Link to="/pengalaman">Halaman 2</Link>
    </nav>
  );
}