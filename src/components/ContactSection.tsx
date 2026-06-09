import React, { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessDetails: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert('Please fill out your Name and Email Address.');
      return;
    }
    setStatus('submitting');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          businessDetails: '',
        });
      } else {
        alert('Failed to submit inquiry: ' + (data.error || 'Unknown error'));
        setStatus('idle');
      }
    } catch (err) {
      alert('An error occurred. Please try again.');
      setStatus('idle');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-20 px-4 md:px-8 max-w-[1300px] mx-auto">
      <div className="bg-gradient-to-br from-[#D50000] to-[#450000] rounded-[40px] p-8 md:p-16 lg:p-20 text-center max-w-5xl mx-auto shadow-2xl relative overflow-hidden">
        
        {status === 'success' ? (
          <div className="py-12 md:py-16 text-center animate-fade-in relative z-10">
            <div className="w-16 h-16 bg-white text-[#D50000] rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-black">
              ✓
            </div>
            <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
              Thank You!
            </h3>
            <p className="text-white/90 text-base md:text-lg max-w-md mx-auto mb-8 font-poppins">
              Your inquiry has been successfully submitted. Our elite dispatch team will contact you shortly.
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="bg-white text-[#D50000] font-bold px-8 py-3 rounded-xl hover:bg-white/90 transition-colors"
            >
              Submit Another Inquiry
            </button>
          </div>
        ) : (
          <>
            {/* Title & Copy */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6 relative z-10 font-poppins leading-tight">
              Ready To Grow Your Trucking<br />Business?
            </h2>
            <p className="text-white/80 text-sm sm:text-base md:text-lg mb-12 max-w-2xl mx-auto relative z-10 font-normal leading-relaxed font-poppins">
              Whether you need dispatching, training, logistics marketing, consultation, or website development — HM Truckers is ready to help you scale.
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-4 relative z-10 text-left">
              <div>
                <input
                  className="w-full bg-[#111111] border border-white/10 rounded-[15px] p-4 text-white focus:border-[#D50000] focus:ring-1 focus:ring-[#D50000] transition-colors outline-none placeholder:text-[#AAAAAA] font-poppins"
                  placeholder="Your Name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  disabled={status === 'submitting'}
                />
              </div>

              <div>
                <input
                  className="w-full bg-[#111111] border border-white/10 rounded-[15px] p-4 text-white focus:border-[#D50000] focus:ring-1 focus:ring-[#D50000] transition-colors outline-none placeholder:text-[#AAAAAA] font-poppins"
                  placeholder="Email Address"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  disabled={status === 'submitting'}
                />
              </div>

              <div>
                <input
                  className="w-full bg-[#111111] border border-white/10 rounded-[15px] p-4 text-white focus:border-[#D50000] focus:ring-1 focus:ring-[#D50000] transition-colors outline-none placeholder:text-[#AAAAAA] font-poppins"
                  placeholder="Phone Number"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  disabled={status === 'submitting'}
                />
              </div>

              <div>
                <textarea
                  className="w-full bg-[#111111] border border-white/10 rounded-[15px] p-4 text-white focus:border-[#D50000] focus:ring-1 focus:ring-[#D50000] transition-colors outline-none resize-none placeholder:text-[#AAAAAA] font-poppins"
                  placeholder="Tell us about your trucking business"
                  rows={4}
                  name="businessDetails"
                  value={formData.businessDetails}
                  onChange={handleInputChange}
                  disabled={status === 'submitting'}
                />
              </div>

              <button
                className="w-full bg-[#FF1E1E] text-white py-4 rounded-[15px] font-bold text-base hover:bg-white hover:text-[#D50000] transition-all duration-300 transform hover:-translate-y-1 shadow-lg cursor-pointer font-poppins text-center"
                type="submit"
                disabled={status === 'submitting'}
                aria-label="Submit inquiry form to contact HM Truckers"
              >
                {status === 'submitting' ? 'Submitting...' : 'Submit Inquiry'}
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
