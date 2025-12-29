
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import QuoteCalculator from './components/QuoteCalculator';
import LeadDashboard from './components/LeadDashboard';
import SafaiBot from './components/SafaiBot';
import { ServiceCategory } from './types';

const App: React.FC = () => {
  const [category, setCategory] = useState<ServiceCategory>(ServiceCategory.HOME);
  const [showAdmin, setShowAdmin] = useState(false);

  const stats = [
    { label: 'Happy Clients', value: '25,000+', icon: 'fa-smile' },
    { label: 'Verified Staff', value: '500+', icon: 'fa-user-check' },
    { label: 'Cities Covered', value: '25+', icon: 'fa-city' },
    { label: 'Service Guarantee', value: '100%', icon: 'fa-shield-alt' },
  ];

  const beforeAfterImages = [
    { before: 'https://picsum.photos/seed/before1/400/300', after: 'https://picsum.photos/seed/after1/400/300', title: 'Living Room Deep Clean' },
    { before: 'https://picsum.photos/seed/before2/400/300', after: 'https://picsum.photos/seed/after2/400/300', title: 'Industrial Warehouse' },
    { before: 'https://picsum.photos/seed/before3/400/300', after: 'https://picsum.photos/seed/after3/400/300', title: 'Modular Kitchen Shine' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <Navbar 
        category={category} 
        setCategory={setCategory} 
        onAdminClick={() => setShowAdmin(!showAdmin)} 
      />

      <main className="pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {showAdmin ? (
          <div className="py-8 animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-extrabold text-slate-900">Admin Control Center</h1>
              <button 
                onClick={() => setShowAdmin(false)}
                className="bg-slate-200 text-slate-700 px-4 py-2 rounded-xl font-bold"
              >
                Back to Site
              </button>
            </div>
            <LeadDashboard />
          </div>
        ) : (
          <>
            {/* Hero Section */}
            <section className="py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-bold border border-blue-100">
                  <span className="relative flex h-2 w-2 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                  </span>
                  Trusted by 200+ Corporations in Delhi NCR
                </div>
                
                <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight">
                  Cleaning that <span className="text-blue-600">Matters.</span>
                </h1>
                <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
                  {category === ServiceCategory.HOME 
                    ? "Turn your home into a sanctuary. Professional deep cleaning tailored for busy urban lives." 
                    : "Comprehensive sanitation solutions for offices, warehouses, and industrial plants. GST invoices & corporate AMC available."}
                </p>

                <div className="flex flex-wrap gap-4">
                  <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 text-lg">
                    Get Free Estimate
                  </button>
                  <button className="bg-white text-slate-800 px-8 py-4 rounded-2xl font-bold border border-slate-200 hover:bg-slate-50 transition-all text-lg shadow-sm">
                    View Case Studies
                  </button>
                </div>

                <div className="flex items-center space-x-6 pt-4">
                  <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                      <img key={i} className="w-10 h-10 rounded-full border-2 border-white" src={`https://picsum.photos/seed/user${i}/100/100`} alt="user" />
                    ))}
                    <div className="w-10 h-10 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-blue-600 font-bold text-xs">
                      +2k
                    </div>
                  </div>
                  <div className="text-sm font-medium text-slate-500">
                    <span className="text-slate-900 font-bold block">4.9/5 Rating</span>
                    from 25,000+ happy customers
                  </div>
                </div>
              </div>

              <div className="relative">
                <QuoteCalculator category={category} />
                <div className="absolute -bottom-6 -right-6 lg:-right-12 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 animate-float hidden md:block">
                  <div className="flex items-center space-x-4">
                    <div className="bg-green-100 p-3 rounded-2xl">
                      <i className="fas fa-certificate text-green-600 text-xl"></i>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Certified Safe</p>
                      <h5 className="font-bold text-slate-800">ISO 9001:2015</h5>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Stats Bar */}
            <section className="py-12 border-y border-slate-200 bg-white/50 my-12">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, idx) => (
                  <div key={idx} className="text-center space-y-2">
                    <div className="text-blue-600 mb-2">
                      <i className={`fas ${stat.icon} text-2xl`}></i>
                    </div>
                    <div className="text-3xl font-extrabold text-slate-900">{stat.value}</div>
                    <div className="text-sm font-semibold text-slate-400 uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Before / After Slider (Grid for simplicity) */}
            <section className="py-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Results You Can See</h2>
                <p className="text-slate-500">Transparency is our core value. Swipe to see the magic of Safaiwale.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {beforeAfterImages.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-lg group">
                    <div className="relative h-64">
                       <img src={item.after} className="absolute inset-0 w-full h-full object-cover" alt="After" />
                       <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">AFTER</div>
                       {/* Simplified comparison look */}
                       <div className="absolute top-4 right-4 w-1/3 h-1/3 rounded-xl overflow-hidden border-2 border-white shadow-2xl">
                         <img src={item.before} className="w-full h-full object-cover" alt="Before" />
                         <div className="absolute bottom-0 right-0 bg-orange-500 text-white px-2 py-0.5 text-[8px] font-bold">BEFORE</div>
                       </div>
                    </div>
                    <div className="p-6">
                      <h4 className="font-bold text-slate-800 text-lg mb-2">{item.title}</h4>
                      <p className="text-slate-500 text-sm">Professional grade equipment used for 100% bacteria removal.</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Features / Why Us */}
            <section className="py-16 bg-blue-900 rounded-[3rem] text-white p-8 lg:p-16 relative overflow-hidden">
               <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
                 <div>
                    <h2 className="text-4xl font-bold mb-8">Why Businesses Trust Safaiwale?</h2>
                    <div className="space-y-6">
                      {[
                        { title: 'Enterprise Onboarding', desc: 'Custom portals for multi-location facility management.', icon: 'fa-building' },
                        { title: 'Automated GST Billing', desc: 'Hassle-free digital invoices for corporate accounting.', icon: 'fa-file-invoice-dollar' },
                        { title: 'No Hidden Costs', desc: 'Transparent pricing based on square footage or unit count.', icon: 'fa-search-dollar' },
                        { title: 'Eco-Friendly Chemicals', desc: 'Safe for children, pets, and office environments.', icon: 'fa-leaf' }
                      ].map((feat, i) => (
                        <div key={i} className="flex items-start space-x-4">
                          <div className="bg-blue-800 p-3 rounded-xl">
                            <i className={`fas ${feat.icon} text-blue-400`}></i>
                          </div>
                          <div>
                            <h4 className="font-bold text-lg">{feat.title}</h4>
                            <p className="text-blue-200 text-sm">{feat.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                 </div>
                 <div className="flex items-center justify-center">
                    <div className="bg-blue-800/50 p-8 rounded-3xl backdrop-blur-md border border-blue-700/50 w-full max-w-md">
                      <h3 className="text-xl font-bold mb-4">Request Corporate Onboarding</h3>
                      <form className="space-y-4" onSubmit={e => e.preventDefault()}>
                        <input type="text" placeholder="Company Name" className="w-full bg-blue-900/50 border border-blue-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        <input type="email" placeholder="Work Email" className="w-full bg-blue-900/50 border border-blue-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        <select className="w-full bg-blue-900/50 border border-blue-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option>Select Facility Size</option>
                          <option>Under 5,000 sqft</option>
                          <option>5,000 - 20,000 sqft</option>
                          <option>Over 20,000 sqft</option>
                        </select>
                        <button className="w-full bg-white text-blue-900 font-extrabold py-4 rounded-xl hover:bg-blue-50 transition-colors">
                          Get Callback
                        </button>
                      </form>
                    </div>
                 </div>
               </div>
               {/* Decorative Circle */}
               <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500 rounded-full opacity-10"></div>
               <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-400 rounded-full opacity-10"></div>
            </section>
          </>
        )}
      </main>

      {/* Floating CTAs */}
      <div className="fixed bottom-6 left-6 flex space-x-3 z-50">
        <a 
          href="tel:+917290003940" 
          className="bg-blue-600 text-white px-6 py-4 rounded-full font-bold shadow-2xl flex items-center space-x-2 hover:scale-105 transition-all"
        >
          <i className="fas fa-phone-alt"></i>
          <span className="hidden md:inline">Call Agent</span>
        </a>
        <a 
          href="https://wa.me/917290003940" 
          target="_blank" 
          className="bg-green-500 text-white px-6 py-4 rounded-full font-bold shadow-2xl flex items-center space-x-2 hover:scale-105 transition-all"
        >
          <i className="fab fa-whatsapp text-xl"></i>
          <span className="hidden md:inline">WhatsApp</span>
        </a>
      </div>

      <SafaiBot />
      
      {/* Footer (Simplified) */}
      <footer className="mt-20 border-t border-slate-200 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="bg-slate-200 p-2 rounded-lg">
              <i className="fas fa-broom text-slate-500"></i>
            </div>
            <span className="text-xl font-bold text-slate-800">Safaiwale.in</span>
          </div>
          <div className="flex space-x-8 text-sm font-semibold text-slate-400">
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Safety Guidelines</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Careers</a>
          </div>
          <p className="text-slate-400 text-xs">© 2024 Safaiwale Facility Management Services. ISO Certified.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
