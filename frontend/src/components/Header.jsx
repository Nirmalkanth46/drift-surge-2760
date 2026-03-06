import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-soft">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
              <Icon name="Heart" className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900">BloodMatch</h1>
              <p className="text-xs text-gray-500">AI-Powered Rural Healthcare</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-primary transition-colors font-medium">Home</Link>
            <Link to="/register-donor" className="text-gray-700 hover:text-primary transition-colors font-medium">Register</Link>
            <Link to="/request-blood" className="text-gray-700 hover:text-primary transition-colors font-medium">Request Blood</Link>
            <Link to="/match-donors" className="text-gray-700 hover:text-primary transition-colors font-medium">Smart Match</Link>
            <Link to="/donors" className="text-gray-700 hover:text-primary transition-colors font-medium">Donors</Link>
            <Link to="/admin" className="text-gray-700 hover:text-primary transition-colors font-medium">Admin</Link>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full">
              <Icon name="Phone" className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">1800-BLOOD-1</span>
            </div>
            <button className="md:hidden p-2 rounded-lg hover:bg-gray-100">
              <Icon name="Menu" className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}