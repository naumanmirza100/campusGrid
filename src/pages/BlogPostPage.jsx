import React, { useEffect, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe2, ArrowLeft, Calendar, Clock, Share2, Facebook, Twitter, Linkedin, HelpCircle, ChevronDown, List, ChevronRight, ArrowRight } from 'lucide-react';
import { blogPosts } from '@/data/blogData';

const BlogPostPage = () => {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.id === slug);
  const [activeId, setActiveId] = useState("");

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Setup intersection observer for TOC
  useEffect(() => {
    if (!post?.tableOfContents?.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-100px 0px -60% 0px" }
    );

    post.tableOfContents.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [post]);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const relatedPosts = blogPosts.filter(p => p.id !== post.id).slice(0, 3);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -100; 
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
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

      {/* Header & Hero Image */}
      <div className="pt-24 pb-12 bg-slate-50/50 border-b border-slate-100">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <Link to="/blog" className="inline-flex items-center text-sm font-bold text-slate-500 hover:text-blue-600 mb-8 transition-colors group">
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Blog
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto text-center"
            >
              <div className="flex items-center justify-center gap-3 mb-6">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-full">
                  {post.category}
                </span>
                <span className="text-slate-400 text-sm flex items-center">
                  <Calendar className="w-4 h-4 mr-1.5" /> {post.date}
                </span>
                <span className="text-slate-400 text-sm flex items-center">
                  <Clock className="w-4 h-4 mr-1.5" /> {post.readTime}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-8 leading-tight tracking-tight">
                {post.title}
              </h1>

              <div className="flex items-center justify-center mb-10">
                   <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg mr-4 border-2 border-white shadow-sm">
                     {post.author.charAt(0)}
                   </div>
                   <div className="text-left">
                     <div className="text-base font-bold text-slate-900">{post.author}</div>
                     <div className="text-xs text-slate-500 font-medium uppercase tracking-wide">CampusGrid Team</div>
                   </div>
              </div>
            </motion.div>
            
            {/* Wide Hero Image */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.7, delay: 0.2 }}
               className="max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/10 aspect-[21/9] relative"
            >
               <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </motion.div>
         </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
         <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Table of Contents - Sticky Desktop */}
            <div className="hidden lg:block lg:col-span-3">
              {post.tableOfContents && post.tableOfContents.length > 0 && (
                <div className="sticky top-32">
                  <div className="flex items-center gap-2 text-slate-900 font-bold mb-4 uppercase tracking-wider text-xs">
                    <List className="w-4 h-4" /> Table of Contents
                  </div>
                  <ul className="space-y-1 border-l-2 border-slate-100">
                    {post.tableOfContents.map((item) => (
                      <li key={item.id}>
                        <a 
                          href={`#${item.id}`}
                          onClick={(e) => scrollToSection(e, item.id)}
                          className={`block pl-4 py-2 text-sm transition-all duration-200 border-l-2 -ml-[2px] ${
                            activeId === item.id 
                            ? 'border-blue-600 text-blue-600 font-bold' 
                            : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
                          }`}
                        >
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-8 border-t border-slate-100">
                     <p className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">Share this article</p>
                     <div className="flex gap-2">
                        <button className="p-2 rounded-full bg-slate-50 hover:bg-blue-50 hover:text-blue-600 transition-colors text-slate-400">
                           <Linkedin className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-full bg-slate-50 hover:bg-blue-50 hover:text-blue-600 transition-colors text-slate-400">
                           <Twitter className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-full bg-slate-50 hover:bg-blue-50 hover:text-blue-600 transition-colors text-slate-400">
                           <Facebook className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-full bg-slate-50 hover:bg-blue-50 hover:text-blue-600 transition-colors text-slate-400">
                           <Share2 className="w-4 h-4" />
                        </button>
                     </div>
                  </div>
                </div>
              )}
            </div>

            {/* Article Body */}
            <div className="lg:col-span-8 lg:col-start-4">
               {/* Mobile TOC */}
               <div className="lg:hidden mb-10 bg-slate-50 rounded-xl p-5 border border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-3 flex items-center">
                    <List className="w-4 h-4 mr-2" /> In this article
                  </h4>
                  <ul className="space-y-2">
                    {post.tableOfContents?.map((item) => (
                      <li key={item.id}>
                        <a href={`#${item.id}`} onClick={(e) => scrollToSection(e, item.id)} className="text-sm text-slate-600 hover:text-blue-600 hover:underline">
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
               </div>

               <div className="prose prose-lg prose-slate max-w-none 
                 prose-headings:font-bold prose-headings:text-slate-900 prose-headings:scroll-mt-32
                 prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 
                 prose-p:text-slate-600 prose-p:leading-8 prose-p:text-lg
                 prose-a:text-blue-600 hover:prose-a:text-blue-700
                 prose-blockquote:border-blue-500 prose-blockquote:bg-blue-50/50 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic
                 prose-li:text-slate-600 prose-li:marker:text-blue-500
                 prose-img:rounded-2xl prose-img:shadow-lg
                 [&>.lead]:text-xl [&>.lead]:leading-9 [&>.lead]:text-slate-800 [&>.lead]:font-medium [&>.lead]:mb-8"
               >
                  <div dangerouslySetInnerHTML={{ __html: post.content }} />
               </div>

               {/* FAQs Section */}
               {post.faqs && post.faqs.length > 0 && (
                 <div className="mt-20 pt-10 border-t border-slate-200">
                    <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
                      <HelpCircle className="w-6 h-6 mr-3 text-blue-600" />
                      Frequently Asked Questions
                    </h3>
                    <div className="space-y-4">
                      {post.faqs.map((faq, i) => (
                        <div key={i} className="border border-slate-200 rounded-xl overflow-hidden">
                          <details className="group">
                            <summary className="flex justify-between items-center font-bold cursor-pointer list-none p-5 bg-white text-slate-800 hover:bg-slate-50 transition-colors">
                              <span className="flex items-start gap-3">
                                 <span className="text-blue-500 text-sm font-mono mt-0.5">Q{i+1}.</span> 
                                 {faq.q}
                              </span>
                              <span className="transition-transform duration-300 group-open:rotate-180">
                                <ChevronDown className="w-5 h-5 text-slate-400" />
                              </span>
                            </summary>
                            <div className="text-slate-600 border-t border-slate-100 p-6 bg-slate-50/50 text-base leading-relaxed">
                              {faq.a}
                            </div>
                          </details>
                        </div>
                      ))}
                    </div>
                 </div>
               )}
            </div>
         </div>
      </div>

      {/* Related Posts Section - Full Width Bottom */}
      <div className="bg-slate-50 py-24 border-t border-slate-200">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
               <div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-2">Related Articles</h3>
                  <p className="text-slate-500">More insights from the CampusGrid team</p>
               </div>
               <Link to="/blog" className="hidden sm:flex items-center text-blue-600 font-bold hover:underline">
                  View all posts <ArrowRight className="w-4 h-4 ml-2" />
               </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
               {relatedPosts.map(related => (
                 <Link key={related.id} to={`/blog/${related.id}`} className="group block h-full">
                    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                       <div className="h-48 overflow-hidden relative">
                          <img src={related.image} alt={related.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                          <div className="absolute top-4 left-4">
                             <span className="px-3 py-1 bg-white/90 backdrop-blur text-xs font-bold text-slate-800 rounded-md shadow-sm">
                               {related.category}
                             </span>
                          </div>
                       </div>
                       <div className="p-6 flex-1 flex flex-col">
                          <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                             <span className="flex items-center"><Calendar className="w-3 h-3 mr-1" /> {related.date}</span>
                             <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {related.readTime}</span>
                          </div>
                          <h4 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                             {related.title}
                          </h4>
                          <p className="text-slate-600 text-sm line-clamp-3 mb-4 flex-1">
                             {related.excerpt}
                          </p>
                          <span className="text-blue-600 text-sm font-bold flex items-center mt-auto">
                             Read Article <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                          </span>
                       </div>
                    </div>
                 </Link>
               ))}
            </div>
            
            <div className="mt-8 text-center sm:hidden">
               <Link to="/blog" className="inline-flex items-center text-blue-600 font-bold hover:underline">
                  View all posts <ArrowRight className="w-4 h-4 ml-2" />
               </Link>
            </div>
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

export default BlogPostPage;