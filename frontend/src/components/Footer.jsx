import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Heart" className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">BloodMatch</h3>
                <p className="text-sm text-gray-500">Saving Lives Through Technology</p>
              </div>
            </div>
            <p className="text-gray-600 max-w-md">
              AI-powered blood donation management system connecting rural communities with life-saving donors.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="/register-donor" className="hover:text-primary transition-colors">Register as Donor</a></li>
              <li><a href="/request-blood" className="hover:text-primary transition-colors">Request Blood</a></li>
              <li><a href="/donors" className="hover:text-primary transition-colors">Find Donors</a></li>
              <li><a href="/match-donors" className="hover:text-primary transition-colors">Smart Matching</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Emergency Contact</h4>
            <div className="flex items-center gap-2 mb-2">
              <Icon name="Phone" className="w-5 h-5 text-primary" />
              <span className="text-lg font-bold text-primary">1800-BLOOD-1</span>
            </div>
            <p className="text-sm text-gray-600">24/7 Emergency Helpline</p>
            <div className="flex items-center gap-2 mt-4">
              <Icon name="Mail" className="w-5 h-5 text-gray-400" />
              <span className="text-sm text-gray-600">support@bloodmatch.org</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>© 2024 BloodMatch. All rights reserved. | Saving lives through intelligent donor matching.</p>
        </div>
      </div>
    </footer>
  );
}