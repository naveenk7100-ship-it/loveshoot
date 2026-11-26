import React, { useState, useEffect } from 'react';
import { LOVESHOOT_CONFIG, SERVICES } from '../data';
import { saveNewEnquiry } from '../utils/storage';
import { Send, CheckCircle2, AlertCircle, ShieldAlert, ArrowRight } from 'lucide-react';
import { InstagramIcon, WhatsAppIcon } from './Icons';

export default function BookingForm({ preselectedService, preselectedPackage, onNavigateDashboard }) {
  const [formData, setFormData] = useState({
    service: '',
    name: '',
    phone: '',
    date: '',
    location: '',
    budget: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [whatsappWarning, setWhatsappWarning] = useState(false);

  // Today's date in YYYY-MM-DD for min date attribute
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
    if (preselectedPackage) {
      setFormData((prev) => ({
        ...prev,
        notes: prev.notes ? `${prev.notes} [Selected: ${preselectedPackage}]` : `Selected: ${preselectedPackage}`,
      }));
    }
  }, [preselectedService, preselectedPackage]);

  const validate = () => {
    const newErrors = {};

    if (!formData.service) {
      newErrors.service = 'Please select a shoot service';
    }

    if (!formData.name.trim()) {
      newErrors.name = 'Your name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Please enter a valid name';
    }

    // Indian 10-digit phone number check
    const cleanPhone = formData.phone.replace(/[\s\-\+]/g, '').replace(/^91/, '');
    if (!cleanPhone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      newErrors.phone = 'Enter a valid 10-digit Indian phone number (starts with 6-9)';
    }

    if (!formData.date) {
      newErrors.date = 'Please select a shoot date';
    } else if (formData.date < today) {
      newErrors.date = 'Date cannot be in the past';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Shoot location / city is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return; // Prevent double click

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setWhatsappWarning(false);

    try {
      const cleanPhone = formData.phone.replace(/[\s\-\+]/g, '').replace(/^91/, '');
      const uniqueId = `enq-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 5)}`;
      const timestamp = new Date().toISOString();

      const newEnquiry = {
        id: uniqueId,
        name: formData.name.trim(),
        phone: cleanPhone,
        service: formData.service,
        date: formData.date,
        location: formData.location.trim(),
        budget: formData.budget || 'Not specified',
        notes: formData.notes.trim() || 'No additional notes',
        status: 'New',
        createdAt: timestamp,
      };

      // 1. Save to localStorage
      saveNewEnquiry(newEnquiry);
      setSubmittedData(newEnquiry);

      // 2. Format pre-filled WhatsApp message
      const targetPhone = (LOVESHOOT_CONFIG.whatsappNumber || '').replace(/[^0-9]/g, '');

      const message = 
`⚡ *New Shoot Enquiry — Loveshoot*

• *Name:* ${newEnquiry.name}
• *Phone:* ${newEnquiry.phone}
• *Service:* ${newEnquiry.service}
• *Date:* ${newEnquiry.date}
• *Location:* ${newEnquiry.location}
• *Budget:* ${newEnquiry.budget}
${newEnquiry.notes !== 'No additional notes' ? `• *Notes:* ${newEnquiry.notes}\n` : ''}
_(Sent via Loveshoot Web Booking)_`;

      const encodedMessage = encodeURIComponent(message);

      // 3. Verify target WhatsApp number is configured
      if (!targetPhone || targetPhone === '919876543210' || targetPhone.length < 10) {
        setWhatsappWarning(true);
      } else {
        const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      }

      // Reset form
      setFormData({
        service: '',
        name: '',
        phone: '',
        date: '',
        location: '',
        budget: '',
        notes: '',
      });
    } catch (err) {
      console.error('Submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-32 border-b border-border bg-canvas">
      <div className="max-w-[1600px] w-full mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 pb-6 border-b border-border gap-4">
          <div>
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-amber">Direct Connect</span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-ink mt-2">Book Your Shoot</h2>
          </div>
          <p className="text-sm sm:text-lg text-ink-muted max-w-xl leading-relaxed">
            Fill the details below. It instantly logs to the owner dashboard and initiates a pre-filled WhatsApp chat for rapid booking.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Direct channels & Information */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-border rounded-lg p-8 sm:p-10 shadow-subtle">
              <h3 className="text-xl font-black text-ink mb-2">Direct Channels</h3>
              <p className="text-sm sm:text-base text-ink-muted mb-8 leading-relaxed">
                Prefer to chat directly? Reach out via WhatsApp or Instagram DM anytime.
              </p>

              <div className="space-y-5">
                {/* WhatsApp Item */}
                <div className="flex items-start gap-4 p-4 rounded-lg bg-canvas border border-border">
                  <div className="w-12 h-12 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-ink block">WhatsApp Direct</span>
                    <span className="text-sm sm:text-base text-ink-muted block mt-0.5 font-mono">
                      +{LOVESHOOT_CONFIG.whatsappNumber}
                    </span>
                    <span className="text-xs text-ink-subtle block mt-1">
                      Fastest response (Usually under 30 minutes)
                    </span>
                  </div>
                </div>

                {/* Instagram Item */}
                <a
                  href={LOVESHOOT_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-lg bg-canvas border border-border hover:border-ink/20 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-lg bg-neutral-100 border border-border text-ink flex items-center justify-center shrink-0 group-hover:bg-ink group-hover:text-white transition-colors">
                    <InstagramIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-ink block group-hover:text-amber transition-colors">
                      {LOVESHOOT_CONFIG.handle}
                    </span>
                    <span className="text-sm sm:text-base text-ink-muted block mt-0.5">
                      Instagram DM &amp; Portfolio
                    </span>
                    <span className="text-xs text-ink-subtle block mt-1">
                      Daily story drops &amp; recent reels
                    </span>
                  </div>
                </a>
              </div>

              {/* Service Region Notice */}
              <div className="mt-8 pt-6 border-t border-border text-sm text-ink-muted space-y-3">
                <div>
                  <strong className="text-ink font-bold">Service Region: </strong>
                  <span>{LOVESHOOT_CONFIG.serviceRegion}</span>
                </div>
                <div>
                  <strong className="text-ink font-bold">Turnaround: </strong>
                  <span>24–48 hours standard (same-day teaser available)</span>
                </div>
              </div>
            </div>

            {/* Demo Notice Box */}
            <div className="bg-amber-light border border-amber-border rounded-lg p-6 text-sm text-ink shadow-subtle">
              <div className="flex items-center gap-2 font-bold text-amber-hover mb-2 text-base">
                <ShieldAlert className="w-5 h-5 text-amber shrink-0" />
                <span>Demo Mode Lead Storage</span>
              </div>
              <p className="text-ink-muted leading-relaxed">
                When you submit this form, the enquiry is safely saved to your browser's <code className="text-ink font-mono bg-white px-1.5 py-0.5 rounded font-bold">localStorage</code> and displayed in the <button onClick={onNavigateDashboard} className="font-bold text-ink underline hover:text-amber">Owner View (Demo)</button>.
              </p>
            </div>
          </div>

          {/* Right Column: Clean Booking Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-border rounded-lg p-8 sm:p-12 shadow-subtle">
              {/* Success Message Banner */}
              {submittedData && (
                <div id="booking-success-banner" className="mb-8 p-6 rounded-lg bg-emerald-50 border border-emerald-200 text-ink">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="text-base font-bold text-emerald-900">Enquiry Logged Successfully!</h4>
                      <p className="text-sm text-emerald-800 mt-1.5 leading-relaxed">
                        Thanks <strong>{submittedData.name}</strong>. Your enquiry for <strong>{submittedData.service}</strong> on {submittedData.date} has been saved with status <span className="bg-emerald-200/60 px-2 py-0.5 rounded font-mono font-bold">New</span>.
                      </p>

                      {whatsappWarning && (
                        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded text-xs text-amber-900 flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-amber shrink-0 mt-0.5" />
                          <span>
                            WhatsApp configuration notice: The phone number in <code className="font-mono bg-white px-1">src/data.js</code> is currently set to demo placeholder (<code className="font-mono font-bold">{LOVESHOOT_CONFIG.whatsappNumber}</code>). Replace it with your actual number to auto-redirect.
                          </span>
                        </div>
                      )}

                      <div className="mt-4 flex items-center gap-4">
                        <button
                          onClick={onNavigateDashboard}
                          className="text-sm font-bold text-emerald-900 hover:text-emerald-700 underline flex items-center gap-1.5"
                        >
                          <span>View in Owner Dashboard</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setSubmittedData(null)}
                          className="text-xs text-emerald-800 hover:text-emerald-950 ml-auto font-medium"
                        >
                          Dismiss
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Service Type Selection */}
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-ink uppercase tracking-wider mb-2">
                    Service Type <span className="text-amber">*</span>
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={`w-full px-4 py-3.5 bg-canvas border rounded-md text-sm sm:text-base text-ink focus:outline-none focus:border-ink transition-colors ${
                      errors.service ? 'border-red-500' : 'border-border'
                    }`}
                  >
                    <option value="">Select a vertical...</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                  {errors.service && <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.service}</p>}
                </div>

                {/* Name & Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-ink uppercase tracking-wider mb-2">
                      Your Name <span className="text-amber">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="e.g. Vikramaditya Roy"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3.5 bg-canvas border rounded-md text-sm sm:text-base text-ink focus:outline-none focus:border-ink transition-colors ${
                        errors.name ? 'border-red-500' : 'border-border'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-ink uppercase tracking-wider mb-2">
                      Phone Number (WhatsApp) <span className="text-amber">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="e.g. 9845012345"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3.5 bg-canvas border rounded-md text-sm sm:text-base text-ink focus:outline-none focus:border-ink transition-colors ${
                        errors.phone ? 'border-red-500' : 'border-border'
                      }`}
                    />
                    {errors.phone && <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.phone}</p>}
                  </div>
                </div>

                {/* Date & Location Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-ink uppercase tracking-wider mb-2">
                      Shoot Date <span className="text-amber">*</span>
                    </label>
                    <input
                      type="date"
                      name="date"
                      min={today}
                      value={formData.date}
                      onChange={handleChange}
                      className={`w-full px-4 py-3.5 bg-canvas border rounded-md text-sm sm:text-base text-ink focus:outline-none focus:border-ink transition-colors ${
                        errors.date ? 'border-red-500' : 'border-border'
                      }`}
                    />
                    {errors.date && <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.date}</p>}
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-ink uppercase tracking-wider mb-2">
                      Location / Showroom <span className="text-amber">*</span>
                    </label>
                    <input
                      type="text"
                      name="location"
                      placeholder="e.g. Navnit Motors Hosur Rd / Whitefield"
                      value={formData.location}
                      onChange={handleChange}
                      className={`w-full px-4 py-3.5 bg-canvas border rounded-md text-sm sm:text-base text-ink focus:outline-none focus:border-ink transition-colors ${
                        errors.location ? 'border-red-500' : 'border-border'
                      }`}
                    />
                    {errors.location && <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.location}</p>}
                  </div>
                </div>

                {/* Budget Range */}
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-ink uppercase tracking-wider mb-2">
                    Budget Range (Optional)
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-canvas border border-border rounded-md text-sm sm:text-base text-ink focus:outline-none focus:border-ink transition-colors"
                  >
                    <option value="">Select approximate budget...</option>
                    <option value="₹5,000 – ₹10,000">₹5,000 – ₹10,000 (Essential Single Shoot)</option>
                    <option value="₹10,000 – ₹18,000">₹10,000 – ₹18,000 (Standard Event/Handover)</option>
                    <option value="₹20,000+">₹20,000+ (Full Day / Festival / Multi-Reel Retainer)</option>
                  </select>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-ink uppercase tracking-wider mb-2">
                    Shoot Notes &amp; Specific Requests
                  </label>
                  <textarea
                    name="notes"
                    rows={4}
                    placeholder="Tell me about the vehicle model, festival crowd expectations, or brand vibe..."
                    value={formData.notes}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-canvas border border-border rounded-md text-sm sm:text-base text-ink focus:outline-none focus:border-ink transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-ink hover:bg-black text-white font-bold py-4 px-8 rounded-md text-sm sm:text-base flex items-center justify-center gap-3 transition-all disabled:opacity-50 shadow-card hover:scale-[1.01] active:scale-[0.99]"
                  >
                    {isSubmitting ? (
                      <span>Processing...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-amber" />
                        <span>Submit Booking &amp; Open WhatsApp</span>
                      </>
                    )}
                  </button>
                  <p className="text-xs text-ink-subtle text-center mt-3 font-medium">
                    No spam. Your contact details are stored strictly in local browser storage for this demo.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
