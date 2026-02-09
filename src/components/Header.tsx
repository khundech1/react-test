import { Link } from "react-router";
import { useAuthStore } from "../stores/user.store";
import logo from "../assets/react.svg";

export default function Header() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  return (
    <header className="bg-blue-400 w-full h-20 flex justify-between items-center px-4">
      <div className="text-3xl">
        <Link to="/">
          <img src={logo} alt="Logo" className="h-12 w-auto" />
        </Link>
      </div>
      {isAuthenticated ? (
        <button onClick={clearAuth}>Log Out</button>
      ) : (
        <nav className="space-x-4">
          <Link to="/auth/login">Login</Link>
          <Link to="/auth/register">Register</Link>
        </nav>
      )}
    </header>
  );
}
