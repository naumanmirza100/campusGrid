import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Dashboard from '@/components/Dashboard';
import HomePage from '@/pages/HomePage';
import FeaturesPage from '@/pages/FeaturesPage';
import HowItHelpsPage from '@/pages/HowItHelpsPage';
import ProductPage from '@/pages/ProductPage';
import SolutionsPage from '@/pages/SolutionsPage';
import BlogPage from '@/pages/BlogPage';
import BlogPostPage from '@/pages/BlogPostPage';
import PricingPage from '@/pages/PricingPage';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <BrowserRouter>
      <Helmet>
        <title>CAMPUSGRID - Student Recruitment Intelligence</title>
        <meta name="description" content="The Intelligence Platform for International Student Recruitment, Compliance & Success" />
      </Helmet>
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/how-it-helps" element={<HowItHelpsPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
      
      <Toaster />
    </BrowserRouter>
  );
}

export default App;