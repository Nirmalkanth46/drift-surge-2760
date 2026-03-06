import { useState, useEffect } from 'react';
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

const MEDICAL_CONDITIONS = [
  'Diabetes', 'Hypertension', 'Heart Disease', 'Kidney Disease',
  'Liver Disease', 'Cancer', 'HIV/AIDS', 'Hepatitis',
  'Malaria (past 3 months)', 'Tattoo/Piercing (past 6 months)',
  'Pregnancy', 'Recent Surgery'
];

export default function DonorRegistration() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    bloodGroup: '',
    phoneNumber: '',
    email: '',
    location: '',
    lastDonationDate: '',
    medicalConditions: [],
    consent: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateStep = (currentStep) => {
    const newErrors = {};
    
    if (currentStep === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
      if (!formData.age) newErrors.age = 'Age is required';
      else if (formData.age < 18 || formData.age > 65) newErrors.age = 'Age must be between 18-65';
      if (!formData.bloodGroup) newErrors.bloodGroup = 'Blood group is required';
      if (!formData.phoneNumber) newErrors.phoneNumber = 'Phone number is required';
      else if (!/^\d{10}$/.test(formData.phoneNumber)) newErrors.phoneNumber = 'Invalid phone number';
    }
    
    if (currentStep === 2) {
      if (!formData.location) newErrors.location = 'Location is required';
      if (!formData.lastDonationDate) newErrors.lastDonationDate = 'Last donation date is required';
    }
    
    if (currentStep === 3) {
      if (!formData.consent) newErrors.consent = 'You must provide consent';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
    setErrors({});
  };

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    setErrors({ ...errors, [field]: '' });
  };

  const handleMedicalConditionChange = (condition) => {
    const updated = formData.medicalConditions.includes(condition)
      ? formData.medicalConditions.filter(c => c !== condition)
      : [...formData.medicalConditions, condition];
    setFormData({ ...formData, medicalConditions: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(3)) return;
    
    setIsSubmitting(true);
    
    // TODO: connect API endpoint using src/config/api.js
    // const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.REGISTER_DONOR}`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData)
    // });
    
    setTimeout(() => {
      setIsSubmitting(false);
      const donorId = 'DN' + Date.now().toString().slice(-6);
      navigate('/registration-success', { state: { donorId } });
    }, 2000);
  };

  const getLastDonationMinDate = () => {
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
    return threeMonthsAgo.toISOString().split('T')[0];
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Register as a Blood Donor
            </h1>
            <p className="text-lg text-gray-600">
              Join our network of life-saving donors. Your contribution can save up to 3 lives.
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Step {step} of 3</span>
              <span className="text-sm text-gray-500">
                {step === 1 && 'Personal Information'}
                {step === 2 && 'Location & Medical History'}
                {step === 3 && 'Consent & Declaration'}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl shadow-soft p-8">
            <form onSubmit={handleSubmit}>
              {/* Step 1: Personal Information */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                        errors.fullName ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter your full name"
                    />
                    {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Age *
                      </label>
                      <input
                        type="number"
                        value={formData.age}
                        onChange={(e) => handleInputChange('age', e.target.value)}
                        min="18"
                        max="65"
                        className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                          errors.age ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="18-65 years"
                      />
                      {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Blood Group *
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

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={formData.phoneNumber}
                        onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                          errors.phoneNumber ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="10-digit mobile number"
                      />
                      {errors.phoneNumber && <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Location & Medical History */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rural District / Taluka *
                    </label>
                    <select
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                        errors.location ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select your district</option>
                      {RURAL_DISTRICTS.map(district => (
                        <option key={district} value={district}>{district}</option>
                      ))}
                    </select>
                    {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Blood Donation Date *
                    </label>
                    <input
                      type="date"
                      value={formData.lastDonationDate}
                      onChange={(e) => handleInputChange('lastDonationDate', e.target.value)}
                      max={getLastDonationMinDate()}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                        errors.lastDonationDate ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.lastDonationDate && <p className="text-red-500 text-sm mt-1">{errors.lastDonationDate}</p>}
                    <p className="text-sm text-gray-500 mt-1">Must be at least 3 months ago</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">
                      Medical Conditions (Check if applicable)
                    </label>
                    <div className="grid md:grid-cols-2 gap-3">
                      {MEDICAL_CONDITIONS.map(condition => (
                        <label key={condition} className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.medicalConditions.includes(condition)}
                            onChange={() => handleMedicalConditionChange(condition)}
                            className="w-4 h-4 text-primary rounded focus:ring-primary"
                          />
                          <span className="text-sm text-gray-700">{condition}</span>
                        </label>
                      ))}
                    </div>
                    <p className="text-sm text-gray-500 mt-3">
                      Having any of these conditions may affect your eligibility to donate.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 3: Consent & Declaration */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Declaration</h3>
                    <ul className="space-y-3 text-sm text-gray-700">
                      <li className="flex items-start gap-3">
                        <Icon name="CheckCircle" className="w-5 h-5 text-secondary mt-0.5" />
                        <span>I confirm that all information provided is accurate and truthful.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Icon name="CheckCircle" className="w-5 h-5 text-secondary mt-0.5" />
                        <span>I understand that false information may affect patient safety.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Icon name="CheckCircle" className="w-5 h-5 text-secondary mt-0.5" />
                        <span>I consent to be contacted for blood donation requests in my area.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Icon name="CheckCircle" className="w-5 h-5 text-secondary mt-0.5" />
                        <span>I agree to undergo medical screening before each donation.</span>
                      </li>
                    </ul>
                  </div>

                  <label className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer ${
                    errors.consent ? 'border-red-500 bg-red-50' : 'border-gray-200'
                  }`}>
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) => handleInputChange('consent', e.target.checked)}
                      className="w-5 h-5 text-primary rounded focus:ring-primary mt-1"
                    />
                    <div>
                      <span className="text-sm font-medium text-gray-900">
                        I have read and agree to the terms and conditions *
                      </span>
                      {errors.consent && <p className="text-red-500 text-sm mt-1">{errors.consent}</p>}
                    </div>
                  </label>

                  <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Icon name="Info" className="w-5 h-5 text-primary" />
                      <span className="font-semibold text-primary">Important Note</span>
                    </div>
                    <p className="text-sm text-gray-700">
                      Final eligibility will be determined by medical professionals at the time of donation.
                      This registration does not guarantee immediate donation opportunities.
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-8">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={step === 1}
                  className={`px-6 py-3 rounded-xl font-medium transition-all ${
                    step === 1
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <Icon name="ChevronLeft" className="inline-block w-4 h-4 mr-2" />
                  Back
                </button>

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-red-700 transition-all"
                  >
                    Next
                    <Icon name="ChevronRight" className="inline-block w-4 h-4 ml-2" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`px-6 py-3 rounded-xl font-medium transition-all ${
                      isSubmitting
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-secondary text-white hover:bg-green-700'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <Icon name="Loader2" className="inline-block w-4 h-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Icon name="Check" className="inline-block w-4 h-4 mr-2" />
                        Complete Registration
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}