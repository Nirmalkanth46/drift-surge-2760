import { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

// Mock data
const mockStats = {
  totalDonors: 2847,
  pendingApprovals: 23,
  activeRequests: 45,
  successfulMatches: 1203
};

const mockPendingDonors = [
  { id: 1, name: 'Rajesh Kumar', bloodGroup: 'A+', location: 'Ahmednagar', phone: '+91 98765 43210', registrationDate: '2024-03-15' },
  { id: 2, name: 'Anita Sharma', bloodGroup: 'B-', location: 'Pune', phone: '+91 91234 56789', registrationDate: '2024-03-14' },
  { id: 3, name: 'Vikram Singh', bloodGroup: 'O+', location: 'Nashik', phone: '+91 99887 76655', registrationDate: '2024-03-13' }
];

const mockActiveRequests = [
  { id: 1, patientName: 'Suresh Patil', bloodGroup: 'A+', units: 2, hospital: 'Civil Hospital, Ahmednagar', priority: 'urgent', requestTime: '2 hours ago' },
  { id: 2, patientName: 'Pooja Deshmukh', bloodGroup: 'B-', units: 1, hospital: 'Rural Health Center, Pune', priority: 'critical', requestTime: '30 minutes ago' },
  { id: 3, patientName: 'Rahul Jadhav', bloodGroup: 'O+', units: 3, hospital: 'District Hospital, Nashik', priority: 'normal', requestTime: '4 hours ago' }
];

const mockSystemLogs = [
  { id: 1, timestamp: '2024-03-15 14:30:25', level: 'info', message: 'New donor registration: Rajesh Kumar' },
  { id: 2, timestamp: '2024-03-15 14:25:10', level: 'warning', message: 'Failed SMS delivery to donor +91 98765 43210' },
  { id: 3, timestamp: '2024-03-15 14:20:45', level: 'error', message: 'Database connection timeout' },
  { id: 4, timestamp: '2024-03-15 14:15:30', level: 'info', message: 'Blood request BR123456 matched with 3 donors' }
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedDonors, setSelectedDonors] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleApproveDonor = (donorId) => {
    // TODO: connect API endpoint using src/config/api.js
    console.log('Approving donor:', donorId);
  };

  const handleRejectDonor = (donorId) => {
    // TODO: connect API endpoint using src/config/api.js
    console.log('Rejecting donor:', donorId);
  };

  const handleBatchApprove = () => {
    setIsLoading(true);
    setTimeout(() => {
      setSelectedDonors([]);
      setIsLoading(false);
    }, 1500);
  };

  const toggleDonorSelection = (donorId) => {
    setSelectedDonors(prev => 
      prev.includes(donorId) 
        ? prev.filter(id => id !== donorId)
        : [...prev, donorId]
    );
  };

  const getLogLevelColor = (level) => {
    switch (level) {
      case 'error': return 'bg-red-100 text-red-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-green-800">System Online</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Icon name="Clock" className="w-4 h-4" />
                Last updated: {new Date().toLocaleTimeString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Total Donors</p>
                <p className="text-3xl font-bold text-gray-900">{mockStats.totalDonors.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Icon name="Users" className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Pending Approvals</p>
                <p className="text-3xl font-bold text-orange-600">{mockStats.pendingApprovals}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Icon name="Clock" className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Active Requests</p>
                <p className="text-3xl font-bold text-red-600">{mockStats.activeRequests}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                <Icon name="Activity" className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Successful Matches</p>
                <p className="text-3xl font-bold text-green-600">{mockStats.successfulMatches.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Icon name="CheckCircle" className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Tabs */}
        <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
                { id: 'approvals', label: 'Pending Approvals', icon: 'Clock', count: mockPendingDonors.length },
                { id: 'requests', label: 'Active Requests', icon: 'Activity', count: mockActiveRequests.length },
                { id: 'donors', label: 'Donor Management', icon: 'Users' },
                { id: 'settings', label: 'Settings', icon: 'Settings' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon name={tab.icon} className="w-4 h-4" />
                  <span>{tab.label}</span>
                  {tab.count && (
                    <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs">
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                    <div className="space-y-3">
                      {mockSystemLogs.slice(0, 5).map(log => (
                        <div key={log.id} className="flex items-start gap-3">
                          <div className={`px-2 py-1 rounded text-xs font-medium ${getLogLevelColor(log.level)}`}>
                            {log.level.toUpperCase()}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{log.message}</p>
                            <p className="text-xs text-gray-500">{log.timestamp}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="p-4 bg-white rounded-lg border border-gray-200 hover:border-primary transition-colors">
                        <Icon name="UserPlus" className="w-6 h-6 text-primary mb-2" />
                        <span className="text-sm font-medium">Add Donor</span>
                      </button>
                      <button className="p-4 bg-white rounded-lg border border-gray-200 hover:border-primary transition-colors">
                        <Icon name="FileText" className="w-6 h-6 text-primary mb-2" />
                        <span className="text-sm font-medium">Generate Report</span>
                      </button>
                      <button className="p-4 bg-white rounded-lg border border-gray-200 hover:border-primary transition-colors">
                        <Icon name="Bell" className="w-6 h-6 text-primary mb-2" />
                        <span className="text-sm font-medium">Send Alert</span>
                      </button>
                      <button className="p-4 bg-white rounded-lg border border-gray-200 hover:border-primary transition-colors">
                        <Icon name="Download" className="w-6 h-6 text-primary mb-2" />
                        <span className="text-sm font-medium">Export Data</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Pending Approvals Tab */}
            {activeTab === 'approvals' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Pending Donor Approvals</h3>
                  {selectedDonors.length > 0 && (
                    <button
                      onClick={handleBatchApprove}
                      disabled={isLoading}
                      className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                    >
                      {isLoading ? (
                        <Icon name="Loader2" className="inline-block w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Icon name="Check" className="inline-block w-4 h-4 mr-2" />
                      )}
                      Approve Selected ({selectedDonors.length})
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  {mockPendingDonors.map(donor => (
                    <div key={donor.id} className="border border-gray-200 rounded-xl p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <input
                            type="checkbox"
                            checked={selectedDonors.includes(donor.id)}
                            onChange={() => toggleDonorSelection(donor.id)}
                            className="w-4 h-4 text-primary rounded focus:ring-primary"
                          />
                          <div>
                            <h4 className="font-semibold text-gray-900">{donor.name}</h4>
                            <p className="text-sm text-gray-600">{donor.location} • Registered {donor.registrationDate}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                            {donor.bloodGroup}
                          </span>
                          <button
                            onClick={() => handleApproveDonor(donor.id)}
                            className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleRejectDonor(donor.id)}
                            className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Active Requests Tab */}
            {activeTab === 'requests' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Active Blood Requests</h3>
                <div className="space-y-4">
                  {mockActiveRequests.map(request => (
                    <div key={request.id} className="border border-gray-200 rounded-xl p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-gray-900">{request.patientName}</h4>
                          <p className="text-sm text-gray-600">{request.hospital}</p>
                          <p className="text-sm text-gray-500">{request.requestTime}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                            {request.bloodGroup}
                          </span>
                          <span className="text-sm text-gray-600">{request.units} units</span>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            request.priority === 'critical' ? 'bg-red-100 text-red-800' :
                            request.priority === 'urgent' ? 'bg-orange-100 text-orange-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {request.priority.toUpperCase()}
                          </span>
                          <button className="px-3 py-2 bg-secondary text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                            View Matches
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Donor Management Tab */}
            {activeTab === 'donors' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Donor Management</h3>
                <div className="bg-gray-50 rounded-xl p-8 text-center">
                  <Icon name="Users" className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Donor management interface coming soon</p>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">System Settings</h3>
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Matching Rules</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Minimum match percentage</span>
                        <select className="px-3 py-2 border border-gray-300 rounded-lg">
                          <option>70%</option>
                          <option>80%</option>
                          <option>90%</option>
                        </select>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Maximum distance (km)</span>
                        <select className="px-3 py-2 border border-gray-300 rounded-lg">
                          <option>25 km</option>
                          <option>50 km</option>
                          <option>100 km</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Notification Settings</h4>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3">
                        <input type="checkbox" className="w-4 h-4 text-primary rounded" defaultChecked />
                        <span className="text-gray-700">Email notifications for critical requests</span>
                      </label>
                      <label className="flex items-center gap-3">
                        <input type="checkbox" className="w-4 h-4 text-primary rounded" defaultChecked />
                        <span className="text-gray-700">SMS notifications for urgent requests</span>
                      </label>
                      <label className="flex items-center gap-3">
                        <input type="checkbox" className="w-4 h-4 text-primary rounded" />
                        <span className="text-gray-700">Daily summary reports</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}