import { Link, useNavigate } from 'react-router-dom';
import { Shield, LogOut, History as HistoryIcon, LayoutDashboard } from 'lucide-react';
import Cookies from 'js-cookie';

export default function Navbar() {
  const navigate = useNavigate();
  const token = Cookies.get('token');
  const userName = Cookies.get('userName');

  const handleLogout = () => {
    Cookies.remove('token');
    Cookies.remove('userName');
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-[#EA4335]" />
              <span className="font-bold text-xl text-gray-900">SpamGuard AI</span>
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            {token ? (
              <>
                <Link to="/" className="text-gray-600 hover:text-gray-900 flex items-center gap-1">
                  <LayoutDashboard className="h-4 w-4" />
                  <span>Dashboard</span>
                </Link>
                <Link to="/history" className="text-gray-600 hover:text-gray-900 flex items-center gap-1">
                  <HistoryIcon className="h-4 w-4" />
                  <span>History</span>
                </Link>
                <div className="h-6 w-px bg-gray-300 mx-2"></div>
                <span className="text-sm text-gray-500">Hi, {userName}</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 text-gray-600 hover:text-[#EA4335] transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-gray-900 font-medium">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-[#4285F4] hover:bg-blue-600 text-white px-4 py-2 rounded-md font-medium transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
