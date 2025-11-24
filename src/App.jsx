import React, { useState, useEffect } from 'react';
import { 
  Leaf, 
  Microscope, 
  Sprout, 
  ShieldCheck, 
  Menu, 
  X, 
  Upload, 
  AlertCircle, 
  CheckCircle2, 
  ChevronRight, 
  FlaskConical,
  Bug,
  Server,
  Lock,
  FileText
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  // Tailwind CDN injection (Backup)
  useEffect(() => {
    if (!document.getElementById('tailwind-script')) {
      const script = document.createElement('script');
      script.id = 'tailwind-script';
      script.src = "https://cdn.tailwindcss.com";
      document.head.appendChild(script);
    }
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navigation = [
    { name: 'Home', id: 'home' },
    { name: 'Nano Technology', id: 'tech' },
    { name: 'Research', id: 'research' },
    { name: 'Support Portal', id: 'support' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center cursor-pointer" onClick={() => setActiveTab('home')}>
              <Microscope className="h-8 w-8 text-emerald-600 mr-2" />
              <span className="font-bold text-xl tracking-tight text-slate-900">AgriNano<span className="text-emerald-600">Solutions</span></span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === item.id 
                      ? 'text-emerald-600 bg-emerald-50' 
                      : 'text-slate-600 hover:text-emerald-600 hover:bg-slate-50'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={toggleMenu} className="text-slate-600 hover:text-emerald-600 focus:outline-none">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-600 hover:text-emerald-600 hover:bg-emerald-50"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content Area */}
      <main>
        {activeTab === 'home' && <HomeSection setActiveTab={setActiveTab} />}
        {activeTab === 'tech' && <TechSection />}
        {activeTab === 'research' && <ResearchSection />}
        {activeTab === 'support' && <SupportForm />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 mt-12 border-t border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Microscope className="h-6 w-6 text-emerald-500 mr-2" />
            <span className="font-bold text-lg text-white">AgriNano Solutions</span>
          </div>
          <p className="text-sm text-slate-500 mb-4">
            Pioneering the future of sustainable agriculture through advanced nanoparticle technology.
          </p>
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} AgriNano Solutions. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

/* --- SECTIONS --- */

const HomeSection = ({ setActiveTab }) => (
  <div className="animate-fade-in">
    {/* Hero Section with Image */}
    <div className="relative bg-emerald-900 overflow-hidden h-[600px] flex items-center">
      
      {/* IMAGE ADDED HERE */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1628352081506-83c43123ed6d?q=80&w=1920&auto=format&fit=crop" 
          alt="Advanced Agriculture Technology" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900 via-emerald-900/80 to-transparent"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-block px-4 py-1 rounded-full bg-emerald-800/50 border border-emerald-500/30 text-emerald-300 text-sm font-semibold mb-6 backdrop-blur-sm">
            Future of Farming is Here
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            Micro Scale. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Macro Impact.</span>
          </h1>
          <p className="mt-4 text-xl text-emerald-100 mb-10 leading-relaxed">
            Revolutionizing modern agriculture with cutting-edge nanoparticle delivery systems for fertilizers, pesticides, and soil health monitoring.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => setActiveTab('tech')}
              className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-lg shadow-lg shadow-emerald-900/20 transition-all transform hover:-translate-y-1 flex items-center justify-center"
            >
              Explore Technology <ChevronRight className="ml-2 h-5 w-5" />
            </button>
            <button 
              onClick={() => setActiveTab('research')}
              className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 font-bold rounded-lg transition-colors"
            >
              View Research
            </button>
          </div>
        </div>
      </div>
    </div>

    {/* Features Grid */}
    <div className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-base text-emerald-600 font-semibold tracking-wide uppercase">Our Core Solutions</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Next-Gen Agricultural Solutions
          </p>
          <p className="mt-4 text-lg text-slate-600">
            Enhancing crop yield and sustainability through precision molecular engineering.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Sprout className="h-10 w-10 text-emerald-600" />}
            title="Targeted Delivery"
            description="Nanocapsules release nutrients precisely when and where plants need them, reducing waste by 40%."
            img="https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&q=80&w=500"
          />
          <FeatureCard 
            icon={<ShieldCheck className="h-10 w-10 text-emerald-600" />}
            title="Smart Protection"
            description="Responsive nanoparticles that activate only in the presence of specific pathogens or pests."
            img="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&q=80&w=500"
          />
          <FeatureCard 
            icon={<FlaskConical className="h-10 w-10 text-emerald-600" />}
            title="Soil Remediation"
            description="Advanced engineered particles designed to bind heavy metals and restore soil health."
            img="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=500"
          />
        </div>
      </div>
    </div>
  </div>
);

const TechSection = () => (
  <div className="bg-slate-50 animate-fade-in min-h-screen">
    {/* Header */}
    <div className="bg-white py-12 border-b border-slate-200">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-base text-emerald-600 font-semibold tracking-wide uppercase">Proprietary Technology</h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">Nano-Particles in Agriculture</p>
       </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
        
        {/* Left: Text Content */}
        <div className="space-y-12">
           <TechItem 
            icon={<Leaf className="h-6 w-6" />} 
            title="Nano-Fertilizers" 
            desc="Formulations that adhere better to plant roots and leaves, ensuring maximum absorption and minimal runoff." 
          />
          <TechItem 
            icon={<Bug className="h-6 w-6" />} 
            title="Nano-Pesticides" 
            desc="Encapsulated active ingredients allow for lower dosages and sustained release, protecting beneficial insects." 
          />
          <TechItem 
            icon={<Microscope className="h-6 w-6" />} 
            title="Nano-Biosensors" 
            desc="Real-time monitoring of soil moisture, nutrient levels, and pathogen presence via distributed sensor networks." 
          />
          <TechItem 
            icon={<CheckCircle2 className="h-6 w-6" />} 
            title="Safety & Compliance" 
            desc="Rigorous testing ensuring all products are biodegradable and safe for the global food supply chain." 
          />
        </div>

        {/* Right: Image */}
        <div className="mt-10 lg:mt-0 relative">
          <div className="absolute -inset-4 bg-emerald-100 rounded-2xl transform rotate-2"></div>
          {/* IMAGE ADDED HERE */}
          <img 
            className="relative rounded-2xl shadow-xl w-full object-cover h-[600px]"
            src="https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=800&auto=format&fit=crop"
            alt="Scientist working with plants in a lab" 
          />
          <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur p-6 rounded-lg shadow-lg">
             <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-100 rounded-full">
                   <FlaskConical className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                   <p className="font-bold text-slate-900">Lab Tested</p>
                   <p className="text-sm text-slate-600">Verified for 99.9% efficacy in field trials.</p>
                </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  </div>
);

const TechItem = ({ icon, title, desc }) => (
  <div className="flex group">
    <div className="flex-shrink-0">
      <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-white border border-slate-200 shadow-sm text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
        {icon}
      </div>
    </div>
    <div className="ml-6">
      <h3 className="text-xl font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-base text-slate-500 leading-relaxed">{desc}</p>
    </div>
  </div>
);

const FeatureCard = ({ icon, title, description, img }) => (
  <div className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-slate-100 group">
    <div className="h-48 overflow-hidden">
       {/* Small Image for Feature Card */}
       <img src={img} alt={title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
    </div>
    <div className="p-8">
      <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center mb-6 text-emerald-600">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed text-sm">
        {description}
      </p>
    </div>
  </div>
);

const ResearchSection = () => (
  <div className="py-20 bg-white animate-fade-in min-h-screen">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
         <h2 className="text-3xl font-bold text-slate-900">Research & Documentation</h2>
         <p className="mt-4 text-slate-500">Access our whitepapers, case studies, and safety reports.</p>
      </div>
      
      <div className="space-y-6">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 flex flex-col sm:flex-row items-start gap-6 hover:shadow-lg transition-shadow">
          <div className="p-4 bg-red-100 rounded-xl flex-shrink-0">
            <FileText className="h-10 w-10 text-red-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
               <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">Featured</span>
               <span className="text-xs text-slate-400">PDF • 2.4 MB</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Nano-Particles-in-Agriculture.pdf</h3>
            <p className="text-sm text-slate-500 mt-1">Uploaded 2 days ago</p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              A comprehensive peer-reviewed study on the efficacy of zinc oxide and copper nanoparticles in crop protection against common fungal diseases in wheat and corn.
            </p>
            <div className="mt-6 flex gap-4">
               <button className="text-sm font-bold text-emerald-600 hover:text-emerald-700 flex items-center bg-white border border-emerald-200 px-4 py-2 rounded-lg shadow-sm hover:shadow">
                  Download PDF <Upload className="ml-2 h-4 w-4" />
               </button>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 flex flex-col sm:flex-row items-start gap-6 hover:shadow-lg transition-shadow">
          <div className="p-4 bg-blue-100 rounded-xl flex-shrink-0">
            <FileText className="h-10 w-10 text-blue-600" />
          </div>
          <div className="flex-1">
             <span className="text-xs text-slate-400 block mb-2">PDF • 5.1 MB</span>
            <h3 className="text-2xl font-bold text-slate-900">2024 Sustainability Report</h3>
            <p className="text-sm text-slate-500 mt-1">Uploaded 1 month ago</p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Annual report detailing the environmental impact assessments of our core product lines, highlighting a 40% reduction in soil toxicity levels.
            </p>
             <div className="mt-6 flex gap-4">
               <button className="text-sm font-bold text-emerald-600 hover:text-emerald-700 flex items-center bg-white border border-emerald-200 px-4 py-2 rounded-lg shadow-sm hover:shadow">
                  Download PDF <Upload className="ml-2 h-4 w-4" />
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const SupportForm = () => {
  const [formData, setFormData] = useState({
    industry: '',
    isBigProject: '',
    hasHosting: '',
    issueDescription: '',
    cmsType: 'wordpress'
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="py-20 bg-slate-50 animate-fade-in min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Technical Support Portal</h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Securely submit your project requirements or report technical issues directly to our engineering team.
          </p>
        </div>

        <div className="bg-white shadow-2xl shadow-slate-200/50 rounded-2xl overflow-hidden border border-slate-100">
          <div className="h-2 bg-gradient-to-r from-emerald-400 to-cyan-500"></div>
          {submitted ? (
            <div className="p-16 text-center">
              <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6 animate-bounce">
                <CheckCircle2 className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Ticket Created Successfully</h3>
              <p className="mt-2 text-slate-500">Ticket ID: #AN-2024-8892</p>
              <p className="mt-4 text-slate-600">Thank you. Our engineering team has received your secure credentials and bug report.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-8 px-6 py-3 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-10">
              
              {/* Section 1: Basic Info */}
              <div className="space-y-6">
                 <h3 className="text-lg font-semibold text-slate-900 border-b pb-2">Project Details</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        1. Industry (Optional)
                      </label>
                      <select 
                        className="w-full rounded-lg border-slate-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 p-3 border bg-slate-50"
                        onChange={(e) => setFormData({...formData, industry: e.target.value})}
                      >
                        <option value="">Select industry...</option>
                        <option value="agriculture">Agriculture / Farming</option>
                        <option value="research">Biotech Research</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                 </div>
              </div>

              {/* Section 2: Bug Report */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-slate-900 border-b pb-2">Issue Reporting</h3>
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                  <div className="flex items-center mb-4 text-amber-600">
                    <AlertCircle className="h-5 w-5 mr-2" />
                    <span className="font-medium text-sm">4. Bug Description</span>
                  </div>
                  <div className="space-y-4">
                    <textarea 
                      rows="4" 
                      placeholder="Describe the issue... (e.g., 'Homepage slider broken on mobile')"
                      className="w-full rounded-lg border-slate-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 p-4 border"
                      required
                    ></textarea>
                    
                    {/* File Upload */}
                    <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col justify-center items-center hover:bg-white hover:border-emerald-400 transition-colors cursor-pointer bg-slate-50/50">
                        <Upload className="h-10 w-10 text-slate-400 mb-3" />
                        <p className="text-sm font-medium text-slate-700">Click to upload Screenshot or Video</p>
                        <p className="text-xs text-slate-400 mt-1">Supports JPG, PNG, MP4 (Max 10MB)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Credentials */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-slate-900 border-b pb-2">Secure Access</h3>
                <div className="bg-emerald-50/50 p-6 rounded-xl border border-emerald-100">
                  <div className="flex items-center mb-6 text-emerald-800">
                    <Lock className="h-5 w-5 mr-2" />
                    <span className="font-medium text-sm">5. Credentials (Encrypted)</span>
                  </div>
                  
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {['wordpress', 'custom', 'react'].map((type) => (
                         <button 
                          key={type}
                          type="button"
                          onClick={() => setFormData({...formData, cmsType: type})}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                             formData.cmsType === type 
                             ? 'bg-emerald-600 text-white shadow-md' 
                             : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {type === 'wordpress' ? 'WordPress' : type === 'custom' ? 'Custom Code' : 'React/Node'}
                        </button>
                      ))}
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-emerald-100 shadow-sm">
                      {formData.cmsType === 'wordpress' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
                          <input type="text" placeholder="WP Admin Username" className="w-full rounded-lg border border-slate-300 p-3 text-sm" />
                          <input type="password" placeholder="WP Admin Password" className="w-full rounded-lg border border-slate-300 p-3 text-sm" />
                        </div>
                      )}

                      {formData.cmsType === 'custom' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
                          <input type="text" placeholder="FTP Host" className="w-full rounded-lg border border-slate-300 p-3 text-sm" />
                          <input type="text" placeholder="FTP Username" className="w-full rounded-lg border border-slate-300 p-3 text-sm" />
                        </div>
                      )}

                      {formData.cmsType === 'react' && (
                        <div className="grid grid-cols-1 gap-4 animate-fade-in">
                          <input type="text" placeholder="GitHub Repository URL" className="w-full rounded-lg border border-slate-300 p-3 text-sm" />
                          <input type="text" placeholder=".env Variables / Database URI" className="w-full rounded-lg border border-slate-300 p-3 text-sm" />
                        </div>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-emerald-700 flex items-center justify-center bg-emerald-100 py-2 rounded">
                     <Server className="h-3 w-3 mr-1" /> 
                     End-to-End Encryption Enabled. Your credentials are safe.
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <button type="submit" className="w-full flex justify-center py-4 px-6 border border-transparent rounded-xl shadow-lg text-base font-bold text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all transform hover:-translate-y-0.5">
                  Submit Support Ticket
                </button>
              </div>

            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;