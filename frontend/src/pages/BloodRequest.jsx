import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const RURAL_DISTRICTS = [
  'Ahmednagar', 'Akola', 'Amravati', 'Aurangabad', 'Beed', 'Bhandara',
  'Buldhana', 'Chandrapur', 'Dhule', 'Gadchiroli', 'Gondia', 'Hingoli',
  'Jalgaon', 'Jalna', 'Kolhapur', 'Latur', 'Nagpur', 'Nanded',
  'Nandurbar', 'Nashik', 'Osmanabad', 'Parbhani', 'Pune', 'Raigad',
  'Ratnagiri', 'Sangli', 'Satara', 'Sindhudurg', 'Solapur', 'Thane',
  'Wardha', 'Washim', 'Yavatmal'
];

const PRIORITY_LEVELS = [
  { value: 'normal', label: 'Normal - Within 24-48 hours', color: 'bg-blue-100 text-blue-800' },
  { value: 'urgent', label: 'Urgent - Within 6-12 hours', color: 'bg-orange-100 text-orange-800' },
  { value: 'critical', label: 'Critical - Within 2-4 hours', color: 'bg-red-100 text-red-800' }
];

export default function BloodRequest() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    patientName: '',
    bloodGroup: '',
    unitsNeeded: 1,
    hospitalName: '',
    hospitalLocation: '',
    contactName: '',
    contactPhone: '',
    priority: 'normal',
    additionalNotes: ''
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.patientName.trim()) newErrors.patientName = 'Patient name is required';
    if (!formData.bloodGroup) newErrors.bloodGroup = 'Blood group is required';
    if (!formData.hospitalName.trim()) newErrors.hospitalName = 'Hospital name is required';
    if (!formData.hospitalLocation) newErrors.hospitalLocation = 'Hospital location is required';
    if (!formData.contactName.trim()) newErrors.contactName = 'Contact name is required';
    if (!formData.contactPhone) newErrors.contactPhone = 'Contact phone is required';
    else if (!/^\d{10}$/.test(formData.contactPhone)) newErrors.contactPhone = 'Invalid phone number';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    setErrors({ ...errors, [field]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // TODO: connect API endpoint using src/config/api.js
    // const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.REQUEST_BLOOD}`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData)
    // });
    
    setTimeout(() => {
      setIsSubmitting(false);
      const requestId = 'BR' + Date.now().toString().slice(-6);
      navigate('/request-success', { state: { requestId, ...formData } });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Emergency Blood Request
            </h1>
            <p className="text-lg text-gray-600">
              Submit a blood request for critical medical needs. Our AI system will find matching donors immediately.
            </p>
          </div>

          {/* Emergency Alert */}
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <Icon name="AlertTriangle" className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-red-900 mb-1">Emergency Contact</h3>
                <p className="text-red-700">For immediate assistance, call <strong>1800-BLOOD-1</strong> (24/7 helpline)</p>
              </div>
            </div>
          </div>

          {/* Request Form */}
          <div className="bg-white rounded-2xl shadow-soft p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Patient Information */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Icon name="User" className="w-5 h-5 text-primary" />
                  Patient Information
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Patient Name *
                    </label>
                    <input
                      type="text"
                      value={formData.patientName}
                      onChange={(e) => handleInputChange('patientName', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                        errors.patientName ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter patient name"
                    />
                    {errors.patientName && <p className="text-red-500 text-sm mt-1">{errors.patientName}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Blood Group Required *
                    </label>
                    <select
                      value={formData.bloodGroup}
                      onChange={(e) => handleInputChange('bloodGroup', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                        errors.bloodGroup ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select blood group</option>
                      {BLOOD_GROUPS.map(group => (
                        <option key={group} value={group}>{group}</option>
                      ))}
                    </select>
                    {errors.bloodGroup && <p className="text-red-500 text-sm mt-1">{errors.bloodGroup}</p>}
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Units Required (1-10) *
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleInputChange('unitsNeeded', Math.max(1, formData.unitsNeeded - 1))}
                      className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                      <Icon name="Minus" className="w-4 h-4" />
                    </button>
                    <span className="text-2xl font-semibold text-gray-900 min-w-[3rem] text-center">
                      {formData.unitsNeeded}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleInputChange('unitsNeeded', Math.min(10, formData.unitsNeeded + 1))}
                      className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                      <Icon name="Plus" className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Hospital Information */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Icon name="Hospital" className="w-5 h-5 text-primary" />
                  Hospital Information
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hospital Name *
                    </label>
                    <input
                      type="text"
                      value={formData.hospitalName}
                      onChange={(e) => handleInputChange('hospitalName', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                        errors.hospitalName ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter hospital name"
                    />
                    {errors.hospitalName && <p className="text-red-500 text-sm mt-1">{errors.hospitalName}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hospital Location (District) *
                    </label>
                    <select
                      value={formData.hospitalLocation}
                      onChange={(e) => handleInputChange('hospitalLocation', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                        errors.hospitalLocation ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select district</option>
                      {RURAL_DISTRICTS.map(district => (
                        <option key={district} value={district}>{district}</option>
                      ))}
                    </select>
                    {errors.hospitalLocation && <p className="text-red-500 text-sm mt-1">{errors.hospitalLocation}</p>}
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Icon name="Phone" className="w-5 h-5 text-primary" />
                  Contact Person Details
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contact Name *
                    </label>
                    <input
                      type="text"
                      value={formData.contactName}
                      onChange={(e) => handleInputChange('contactName', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                        errors.contactName ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter contact person name"
                    />
                    {errors.contactName && <p className="text-red-500 text-sm mt-1">{errors.contactName}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contact Phone *
                    </label>
                    <input
                      type="tel"
                      value={formData.contactPhone}
                      onChange={(e) => handleInputChange('contactPhone', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                        errors.contactPhone ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="10-digit mobile number"
                    />
                    {errors.contactPhone && <p className="text-red-500 text-sm mt-1">{errors.contactPhone}</p>}
                  </div>
                </div>
              </div>

              {/* Priority Level */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Icon name="AlertCircle" className="w-5 h-5 text-primary" />
                  Emergency Priority Level
                </h2>
                
                <div className="space-y-3">
                  {PRIORITY_LEVELS.map(level => (
                    <label key={level.value} className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer">
                      <input
                        type="radio"
                        name="priority"
                        value={level.value}
                        checked={formData.priority === level.value}
                        onChange={(e) => handleInputChange('priority', e.target.value)}
                        className="w-4 h-4 text-primary focus:ring-primary"
                      />
                      <div className="flex-1">
                        <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-2 ${level.color}`}>
                          {level.label.split(' - ')[0]}
                        </div>
                        <div className="text-gray-600 text-sm">{level.label.split(' - ')[1]}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Additional Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Notes (Optional)
                </label>
                <textarea
                  value={formData.additionalNotes}
                  onChange={(e) => handleInputChange('additionalNotes', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="Any additional information about the patient or special requirements..."
                />
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
                    isSubmitting
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-primary text-white hover:bg-red-700 hover:scale-105 shadow-lg hover:shadow-xl'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Icon name="Loader2" className="inline-block w-5 h-5 mr-2 animate-spin" />
                      Processing Request...
                    </>
                  ) : (
                    <>
                      <Icon name="Send" className="inline-block w-5 h-5 mr-2" />
                      Submit Blood Request
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Info Card */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Icon name="Info" className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">What happens next?</h3>
                <ul className="space-y-2 text-blue-800 text-sm">
                  <li className="flex items-center gap-2">
                    <Icon name="CheckCircle" className="w-4 h-4" />
                    AI matching algorithm finds compatible donors in your area
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="Clock" className="w-4 h-4" />
                    Donors receive notifications based on priority level
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="Phone" className="w-4 h-4" />
                    Matched donors contact you directly within the estimated timeframe
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}