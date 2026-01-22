import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe2, ArrowRight, Calendar, Clock, User, ChevronRight } from 'lucide-react';
import { blogPosts } from '@/data/blogData';

const BlogPage = () => {
  const featuredPost = blogPosts[0];
  const remainingPosts = blogPosts.slice(1);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-200 supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center group">
                <Globe2 className="h-8 w-8 text-blue-600 group-hover:rotate-12 transition-transform duration-300" />
                <span className="ml-2 text-xl font-bold text-slate-900 tracking-tight">CAMPUSGRID</span>
              </Link>
              <div className="hidden md:flex items-center space-x-6">
                <Link to="/features" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Features</Link>
                <Link to="/product" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Product</Link>
                <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Solutions</a>
                <Link to="/how-it-helps" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">How It Helps</Link>
                <Link to="/blog" className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full transition-colors">Blog</Link>
                <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Pricing</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link 
                to="/dashboard" 
                className="hidden sm:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-slate-600 hover:text-blue-600 hover:bg-slate-50 transition-colors"
              >
                Log in
              </Link>
              <Link 
                to="/dashboard"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 shadow-sm hover:shadow-md transition-all active:scale-95"
              >
                Launch Platform
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-32 pb-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Insights & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Updates</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Expert analysis, product updates, and strategies for the future of international education recruitment.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Post */}
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-16"
        >
          <div className="group relative bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-2xl transition-all duration-300 grid md:grid-cols-12 gap-0 min-h-[400px]">
            <div className="md:col-span-7 relative overflow-hidden h-64 md:h-auto">
              <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors z-10" />
              <img 
                src={featuredPost.image} 
                alt={featuredPost.title} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="md:col-span-5 p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-full">
                  Featured
                </span>
                <span className="text-slate-500 text-sm font-medium">{featuredPost.date}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors leading-tight">
                <Link to={`/blog/${featuredPost.id}`}>
                  {featuredPost.title}
                </Link>
              </h2>
              <p className="text-slate-600 mb-8 text-lg line-clamp-3">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center justify-between mt-auto">
                 <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mr-3 border border-slate-200">
                      <User className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-bold text-slate-900">{featuredPost.author}</span>
                 </div>
                 <Link to={`/blog/${featuredPost.id}`} className="flex items-center text-blue-600 font-bold hover:underline">
                   Read Article <ArrowRight className="w-4 h-4 ml-2" />
                 </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Categories / Filter Bar (Mock) */}
        <div className="flex flex-wrap gap-2 mb-12 justify-center">
           {['All Posts', 'Platform', 'Technology', 'Marketing', 'Strategy', 'Student Success'].map((cat, i) => (
             <button key={i} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${i === 0 ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'}`}>
               {cat}
             </button>
           ))}
        </div>

        {/* Standard Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {remainingPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col group h-full"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 mb-5 aspect-[16/10] relative">
                <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/5 transition-colors z-10" />
                <Link to={`/blog/${post.id}`}>
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </Link>
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 bg-white/95 backdrop-blur text-slate-800 text-xs font-bold uppercase tracking-wider rounded-md shadow-sm border border-slate-100">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="flex-1 flex flex-col">
                <div className="flex items-center text-xs text-slate-500 mb-3 space-x-4 font-medium">
                  <div className="flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1.5" />
                    {post.date}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1.5" />
                    {post.readTime}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
                  <Link to={`/blog/${post.id}`}>
                    {post.title}
                  </Link>
                </h3>
                
                <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="mt-auto pt-5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">{post.author}</span>
                  <Link 
                    to={`/blog/${post.id}`} 
                    className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center group/link"
                  >
                    Read <ChevronRight className="w-4 h-4 ml-1 group-hover/link:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Newsletter CTA */}
      <div className="py-24 bg-slate-900 relative overflow-hidden mt-12">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none -translate-x-1/3 translate-y-1/3" />
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Stay Ahead of the Curve</h2>
          <p className="text-slate-400 mb-10 max-w-2xl mx-auto text-lg">
            Join 15,000+ education leaders receiving our weekly insights on recruitment trends, compliance updates, and platform news.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your professional email" 
              className="px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1 backdrop-blur-sm transition-all focus:bg-white/10"
            />
            <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/50 whitespace-nowrap">
              Subscribe Now
            </button>
          </div>
          <p className="mt-6 text-xs text-slate-500">No spam, ever. Unsubscribe at any time.</p>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center text-slate-900 mb-6">
                <Globe2 className="h-6 w-6 text-blue-600" />
                <span className="ml-2 text-xl font-bold">CAMPUSGRID</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Empowering global education through integrated technology and intelligent insights. The OS for modern universities.
              </p>
            </div>
            <div>
              <h4 className="text-slate-900 font-semibold mb-6">Platform</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><Link to="/features" className="hover:text-blue-600 transition-colors">All Features</Link></li>
                <li><Link to="/product" className="hover:text-blue-600 transition-colors">Product</Link></li>
                <li><Link to="/how-it-helps" className="hover:text-blue-600 transition-colors">How It Helps</Link></li>
                <li><Link to="/blog" className="hover:text-blue-600 transition-colors">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 font-semibold mb-6">Resources</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="#" className="hover:text-blue-600 transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">API Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 font-semibold mb-6">Company</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="#" className="hover:text-blue-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Legal</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-100 pt-8 text-sm flex flex-col md:flex-row justify-between items-center text-slate-400">
            <p>&copy; 2024 CampusGrid Inc. All rights reserved.</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-slate-600 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BlogPage;