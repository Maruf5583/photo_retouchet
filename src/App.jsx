import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import Home from './pages/Home/Home';
import Services from './pages/Services/ServicePage';
import ServiceDetails from './pages/ServiceDetails/Servicedetails';
import HowItWorks from './pages/HowItWorks/Howitworks';
import Blogs from './pages/Blogs/Blogspage';
import BlogDetails from './pages/BlogDetails/Blogdetailspage';
import Portfolio from './pages/Portfolio/Portfolio';
import Contact from './pages/Contact/Contactpage';
import PivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy';
import Register from './pages/Register/Register';
import Login from './pages/Login/Login';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
   
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:id" element={<ServiceDetails />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="blog" element={<Blogs />} />
          <Route path="blog/:id" element={<BlogDetails />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacypolicy" element={<PivacyPolicy />} />
        </Route>

 
        <Route element={<AuthLayout />}>
          <Route path="register" element={<Register />} />
          <Route path="login" element={<Login />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;