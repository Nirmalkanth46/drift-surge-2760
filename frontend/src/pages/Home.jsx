import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Home() {
  const [stats, setStats] = useState({ donors: 0, matches: 0, requests: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    // Animate stats
    const timer = setTimeout(() => {
      setStats({ donors: 2847, matches: 1203, requests: 342 });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop&auto=format"
            alt="Healthcare professionals"
            className="w-full h-full object-cover opacity-20"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/1920x1080/f3f4f6/6b7280?text=Healthcare';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-white via-white/90 to-white/70"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
                AI-Based Blood Donation
                <span className="block text-primary">Management System</span>
                for Rural Healthcare
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Connecting rural communities with life-saving blood donors through intelligent matching technology.
                Every second counts when lives are at stake.
              </p>
            </div>

            <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <Link
                to="/register-donor"
                className="px-8 py-4 bg-primary text-white rounded-full font-semibold text-lg hover:bg-red-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <Icon name="Heart" className="inline-block w-5 h-5 mr-2" />
                Register as Donor
              </Link>
              <Link
                to="/request-blood"
                className="px-8 py-4 bg-secondary text-white rounded-full font-semibold text-lg hover:bg-green-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <Icon name="Activity" className="inline-block w-5 h-5 mr-2" />
                Request Blood
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {stats.donors.toLocaleString()}
              </div>
              <div className="text-gray-600 font-medium">Registered Donors</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">
                {stats.matches.toLocaleString()}
              </div>
              <div className="text-gray-600 font-medium">Successful Matches</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                {stats.requests.toLocaleString()}
              </div>
              <div className="text-gray-600 font-medium">Active Requests</div>
            </div>
          </div>
        </div>
      </section>

      {/* Information Cards */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Blood Donation Matters
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your donation can save up to three lives. Learn about blood compatibility and eligibility.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Icon name="Heart" className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Blood Compatibility</h3>
              <p className="text-gray-600 mb-6">
                O- is the universal donor, AB+ is the universal recipient. Our AI system ensures perfect matches.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  O-: Universal donor
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  AB+: Universal recipient
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  Type-specific matches
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6">
                <Icon name="CheckCircle" className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Donation Eligibility</h3>
              <p className="text-gray-600 mb-6">
                Most healthy adults aged 18-65 can donate. Check your eligibility in minutes.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <Icon name="Check" className="w-4 h-4 text-secondary" />
                  Age 18-65 years
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="Check" className="w-4 h-4 text-secondary" />
                  Weight above 50kg
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="Check" className="w-4 h-4 text-secondary" />
                  Good general health
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                <Icon name="MapPin" className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Rural Healthcare Impact</h3>
              <p className="text-gray-600 mb-6">
                Serving remote communities with limited healthcare access. Every donation counts.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <Icon name="Users" className="w-4 h-4 text-accent" />
                  500+ rural districts
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="Clock" className="w-4 h-4 text-accent" />
                  24/7 emergency response
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="Activity" className="w-4 h-4 text-accent" />
                  AI-powered matching
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">24/7 Emergency Helpline</h2>
          <p className="text-xl mb-8 opacity-90">Critical blood requirements don't wait. Call us anytime.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-3 px-6 py-3 bg-white/10 rounded-full">
              <Icon name="Phone" className="w-6 h-6" />
              <span className="text-2xl font-bold">1800-BLOOD-1</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-3 bg-white/10 rounded-full">
              <Icon name="MessageCircle" className="w-6 h-6" />
              <span className="text-lg">WhatsApp: +91 98765 43210</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}