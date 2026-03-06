import { useState, useMemo } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

// Mock donor data
const mockDonors = [
  {
    id: 1,
    name: 'Suresh Patil',
    bloodGroup: 'B+',
    location: 'Ahmednagar City',
    phone: '+91 98765 43210',
    lastDonation: '2024-01-15',
    status: 'eligible',
    age: 32
  },
  {
    id: 2,
    name: 'Anita Deshmukh',
    bloodGroup: 'O+',
    location: 'Savedi, Ahmednagar',
    phone: '+91 91234 56789',
    lastDonation: '2023-12-20',
    status: 'eligible',
    age: 28
  },
  {
    id: 3,
    name: 'Vikram Singh',
    bloodGroup: 'B-',
    location: 'Nagar-Manmad Road',
    phone: '+91 99887 76655',
    lastDonation: '2024-02-10',
    status: 'recent',
    age: 35
  },
  {
    id: 4,
    name: 'Pooja Sharma',
    bloodGroup: 'AB+',
    location: 'Shrirampur, Ahmednagar',
    phone: '+91 97654 32109',
    lastDonation: '2023-11-05',
    status: 'eligible',
    age: 26
  },
  {
    id: 5,
    name: 'Rahul Jadhav',
    bloodGroup: 'A+',
    location: 'Pathardi, Ahmednagar',
    phone: '+91 99876 54321',
    lastDonation: '2024-01-28',
    status: 'eligible',
    age: 30
  },
  {
    id: 6,
    name: 'Priya Kulkarni',
    bloodGroup: 'O-',
    location: 'Rahuri, Ahmednagar',
    phone: '+91 91234 98765',
    lastDonation: '2023-10-15',
    status: 'eligible',
    age: 24
  }
];

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const RURAL_DISTRICTS = [
  'Ahmednagar', 'Akola', 'Amravati', 'Aurangabad', 'Beed', 'Bhandara',
  'Buldhana', 'Chandrapur', 'Dhule', 'Gadchiroli', 'Gondia', 'Hingoli',
  'Jalgaon', 'Jalna', 'Kolhapur', 'Latur', 'Nagpur', 'Nanded',
  'Nandurbar', 'Nashik', 'Osmanabad', 'Parbhani', 'Pune', 'Raigad',
  'Ratnagiri', 'Sangli', 'Satara', 'Sindhudurg', 'Solapur', 'Thane',
  'Wardha', 'Washim', 'Yavatmal'
];

const getStatusColor = (status) => {
  switch (status) {
    case 'eligible': return 'bg-green-100 text-green-800';
    case 'recent': return 'bg-yellow-100 text-yellow-800';
    case 'ineligible': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getStatusText = (status) => {
  switch (status) {
    case 'eligible': return 'Eligible';
    case 'recent': return 'Recently Donated';
    case 'ineligible': return 'Not Eligible';
    default: return 'Unknown';
  }
};

const exportToCSV = (data) => {
  const headers = ['Name', 'Blood Group', 'Location', 'Phone', 'Last Donation', 'Status'];
  const csvContent = [
    headers.join(','),
    ...data.map(donor => [
      donor.name,
      donor.bloodGroup,
      donor.location,
      donor.phone,
      donor.lastDonation,
      donor.status
    ].join(','))
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `donors-list-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  window.URL.revokeObjectURL(url);
};

export default function DonorList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [bloodGroupFilter, setBloodGroupFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter logic
  const filteredDonors = useMemo(() => {
    return mockDonors.filter(donor => {
      const matchesSearch = donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           donor.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBloodGroup = !bloodGroupFilter || donor.bloodGroup === bloodGroupFilter;
      const matchesLocation = !locationFilter || donor.location.includes(locationFilter);
      const matchesStatus = !statusFilter || donor.status === statusFilter;
      
      return matchesSearch && matchesBloodGroup && matchesLocation && matchesStatus;
    });
  }, [searchTerm, bloodGroupFilter, locationFilter, statusFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredDonors.length / itemsPerPage);
  const paginatedDonors = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredDonors.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredDonors, currentPage]);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, bloodGroupFilter, locationFilter, statusFilter]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Registered Donors
              </h1>
              <p className="text-lg text-gray-600">
                Search and filter through our database of {mockDonors.length} registered blood donors
              </p>
            </div>
            <button
              onClick={() => exportToCSV(filteredDonors)}
              className="mt-4 md:mt-0 px-6 py-3 bg-secondary text-white rounded-xl font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <Icon name="Download" className="w-5 h-5" />
              Export CSV
            </button>
          </div>

          {/* Search and Filters */}
          <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                <div className="relative">
                  <Icon name="Search" className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Name or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Blood Group</label>
                <select
                  value={bloodGroupFilter}
                  onChange={(e) => setBloodGroupFilter(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">All Groups</option>
                  {BLOOD_GROUPS.map(group => (
                    <option key={group} value={group}>{group}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <select
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">All Locations</option>
                  {RURAL_DISTRICTS.map(district => (
                    <option key={district} value={district}>{district}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">All Status</option>
                  <option value="eligible">Eligible</option>
                  <option value="recent">Recently Donated</option>
                  <option value="ineligible">Not Eligible</option>
                </select>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                Showing {paginatedDonors.length} of {filteredDonors.length} donors
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setBloodGroupFilter('');
                  setLocationFilter('');
                  setStatusFilter('');
                }}
                className="text-sm text-primary hover:text-red-700 font-medium"
              >
                Clear all filters
              </button>
            </div>
          </div>

          {/* Blood Group Legend */}
          <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Blood Group Compatibility</h3>
            <div className="grid md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                <span className="font-medium">A+</span>
                <span className="text-gray-600">Can donate to: A+, AB+</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                <span className="font-medium">B+</span>
                <span className="text-gray-600">Can donate to: B+, AB+</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <span className="font-medium">AB+</span>
                <span className="text-gray-600">Can donate to: AB+ only</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                <span className="font-medium">O+</span>
                <span className="text-gray-600">Can donate to: A+, B+, AB+, O+</span>
              </div>
            </div>
          </div>

          {/* Donors Table */}
          <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Donor</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Blood Group</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Location</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Phone</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Last Donation</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {paginatedDonors.map(donor => (
                    <tr key={donor.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-semibold text-gray-900">{donor.name}</div>
                          <div className="text-sm text-gray-500">Age: {donor.age}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-primary rounded-full"></div>
                          <span className="font-medium text-gray-900">{donor.bloodGroup}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-900">{donor.location}</td>
                      <td className="px-6 py-4">
                        <a href={`tel:${donor.phone}`} className="text-primary hover:text-red-700 font-medium">
                          {donor.phone}
                        </a>
                      </td>
                      <td className="px-6 py-4 text-gray-900">{donor.lastDonation}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(donor.status)}`}>
                          {getStatusText(donor.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => window.location.href = `tel:${donor.phone}`}
                            className="p-2 text-primary hover:bg-red-50 rounded-lg transition-colors"
                            title="Call donor"
                          >
                            <Icon name="Phone" className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => window.location.href = `sms:${donor.phone}`}
                            className="p-2 text-secondary hover:bg-green-50 rounded-lg transition-colors"
                            title="Send SMS"
                          >
                            <Icon name="MessageCircle" className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
                <div className="text-sm text-gray-600">
                  Page {currentPage} of {totalPages}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      const page = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i;
                      return (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`px-3 py-2 text-sm font-medium rounded-lg ${
                            currentPage === page
                              ? 'bg-primary text-white'
                              : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {page}
                        </button>
                      );
                    })}
                  </div>
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}