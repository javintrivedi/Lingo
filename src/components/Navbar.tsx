import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
  const { user, login, logout } = useAuth();

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <h1 className="font-bold text-lg">LinguaChat</h1>
      {user ? (
        <div className="flex items-center gap-2">
          <img src={user.photoURL || ""} alt="avatar" className="w-8 h-8 rounded-full" />
          <span>{user.displayName}</span>
          <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
        </div>
      ) : (
        <button onClick={login} className="bg-blue-500 px-3 py-1 rounded">Login</button>
      )}
    </nav>
  );
}
