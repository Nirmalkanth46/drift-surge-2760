import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/Home';
import DonorList from '@pages/DonorList';
import DonorRegistration from '@pages/DonorRegistration';
import SmartDonorMatching from '@pages/SmartDonorMatching';
import AdminDashboard from '@pages/AdminDashboard';
import BloodRequest from '@pages/BloodRequest';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/donors" element={<DonorList />} />
      <Route path="/register-donor" element={<DonorRegistration />} />
      <Route path="/match-donors" element={<SmartDonorMatching />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/request-blood" element={<BloodRequest />} />
    </Routes>
  );
}