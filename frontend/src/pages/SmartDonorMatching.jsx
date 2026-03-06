import { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

// Mock data for demonstration
const mockRequest = {
  id: 'BR123456',
  patientName: 'Rajesh Kumar',
  bloodGroup: 'B+',
  unitsNeeded: 3,
  hospital: 'Rural Health Center, Ahmednagar',
  priority: 'urgent',
  requestTime: '2 hours ago'
};

const mockDonors = [
  {
    id: 1,
    name: 'Suresh Patil',
    bloodGroup: 'B+',
    location: 'Ahmednagar City',
    distance: '5.2 km',
    lastDonation: '4 months ago',
    phone: '+91 98765 43210',
    matchScore: 100,
    availability: 'available'
  },
  {
    id: 2,
    name: 'Anita Deshmukh',
    bloodGroup: 'O+',
    location: 'Savedi, Ahmednagar',
    distance: '8.7 km',
    lastDonation: '6 months ago',
    phone: '+91 91234 56789',
    matchScore: 50,
    availability: 'available'
  },
  {
    id: 3,
    name: 'Vikram Singh',
    bloodGroup: 'B-',
    location: 'Nagar-Manmad Road',
    distance: '12.3 km',
    lastDonation: '2 months ago',
    phone: '+91 99887 76655',
    matchScore: 85,
    availability: 'available'
  },
  {
    id: 4,
    name: 'Pooja Sharma',
    bloodGroup: 'AB+',
    location: 'Shrirampur, Ahmednagar',
    distance: '15.8 km',
    lastDonation: '5 months ago',
    phone: '+91 97654 32109',
    matchScore: 75,
    availability: 'maybe'
  }
];

const getPriorityColor = (priority) => {
  switch (priority) {
    case 'critical': return 'bg-red-100 text-red-800 border-red-200';
    case 'urgent': return 'bg-orange-100 text-orange-800 border-orange-200';
    default: return 'bg-blue-100 text-blue-800 border-blue-200';
  }
};

const getMatchScoreColor = (score) => {
  if (score >= 90) return 'bg-green-100 text-green-800';
  if (score >= 70) return 'bg-yellow-100 text-yellow-800';
  return 'bg-orange-100 text-orange-800';
};

const getAvailabilityColor = (availability) => {
  switch (availability) {
    case 'available': return 'bg-green-100 text-green-800';
    case 'maybe': return 'bg-yellow-100 text-yellow-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export default function SmartDonorMatching() {
  const [selectedDonor, setSelectedDonor] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'

  const handleContactDonor = (donor, method) => {
    if (method === 'call') {
      window.location.href = `tel:${donor.phone}`;
    } else if (method === 'sms') {
      window.location.href = `sms:${donor.phone}?body=Urgent blood donation needed for patient ${mockRequest.patientName} (${mockRequest.bloodGroup}) at ${mockRequest.hospital}`;
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Smart Donor Matching
            </h1>
            <p className="text-lg text-gray-600">
              AI-powered matching system finds the most compatible donors for your blood request.
            </p>
          </div>

          {/* Request Details Card */}
          <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <Icon name="Activity" className="w-5 h-5 text-primary" />
                Active Blood Request
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <Icon name="RefreshCw" className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
                <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getPriorityColor(mockRequest.priority)}`}>
                  {mockRequest.priority.toUpperCase()}
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Patient Name</p>
                <p className="font-semibold text-gray-900">{mockRequest.patientName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Blood Group</p>
                <p className="font-semibold text-lg text-primary">{mockRequest.bloodGroup}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Units Required</p>
                <p className="font-semibold text-gray-900">{mockRequest.unitsNeeded} units</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Request Time</p>
                <p className="font-semibold text-gray-900">{mockRequest.requestTime}</p>
              </div>
            </div>
            
            <div className="mt-4">
              <p className="text-sm text-gray-500 mb-1">Hospital</p>
              <p className="font-medium text-gray-900">{mockRequest.hospital}</p>
            </div>
          </div>

          {/* View Toggle */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Matched Donors ({mockDonors.length})
            </h2>
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  viewMode === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                }`}
              >
                <Icon name="List" className="inline-block w-4 h-4 mr-1" />
                List
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  viewMode === 'map' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                }`}
              >
                <Icon name="MapPin" className="inline-block w-4 h-4 mr-1" />
                Map
              </button>
            </div>
          </div>

          {/* Donors List */}
          {viewMode === 'list' && (
            <div className="grid gap-6">
              {mockDonors.map(donor => (
                <div key={donor.id} className="bg-white rounded-2xl shadow-soft p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-lg font-semibold text-gray-900">{donor.name}</h3>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getMatchScoreColor(donor.matchScore)}`}>
                          {donor.matchScore}% Match
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getAvailabilityColor(donor.availability)}`}>
                          {donor.availability === 'available' ? 'Available' : 'Check Availability'}
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500 mb-1">Blood Group</p>
                          <p className="font-semibold text-gray-900">{donor.bloodGroup}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 mb-1">Location</p>
                          <p className="font-semibold text-gray-900">{donor.location}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 mb-1">Distance</p>
                          <p className="font-semibold text-gray-900">{donor.distance}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 mb-1">Last Donation</p>
                          <p className="font-semibold text-gray-900">{donor.lastDonation}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 mb-1">Contact</p>
                          <p className="font-semibold text-gray-900">{donor.phone}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2 ml-4">
                      <button
                        onClick={() => handleContactDonor(donor, 'call')}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
                      >
                        <Icon name="Phone" className="w-4 h-4" />
                        Call
                      </button>
                      <button
                        onClick={() => handleContactDonor(donor, 'sms')}
                        className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                      >
                        <Icon name="MessageCircle" className="w-4 h-4" />
                        SMS
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Map View Placeholder */}
          {viewMode === 'map' && (
            <div className="bg-white rounded-2xl shadow-soft p-8">
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Map" className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Interactive Map View</h3>
                <p className="text-gray-600 mb-4">Visual representation of donor locations relative to the hospital</p>
                <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>Exact Match ({mockDonors.filter(d => d.matchScore >= 90).length})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span>Compatible ({mockDonors.filter(d => d.matchScore >= 70 && d.matchScore < 90).length})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <span>Partial Match ({mockDonors.filter(d => d.matchScore < 70).length})</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Compatibility Legend */}
          <div className="mt-8 bg-white rounded-2xl shadow-soft p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Blood Compatibility Guide</h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">100% Match (Same Blood Group)</h4>
                <p className="text-gray-600 mb-3">Perfect compatibility - preferred match</p>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700">B+ → B+ (Exact match)</span>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">85% Match (Compatible Group)</h4>
                <p className="text-gray-600 mb-3">Safe transfusion possible</p>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-700">O- → B+ (Universal donor)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}