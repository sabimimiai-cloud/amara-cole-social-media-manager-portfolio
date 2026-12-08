import React, { useState, useEffect, useRef } from 'react';
import { ArrowDown, CheckCircle2, Send, Check, AlertCircle, Copy } from 'lucide-react';

interface InquirySectionProps {
  selectedServicePreset?: string;
}

const VALID_SERVICE_OPTIONS = [
  'Social Media Management',
  'Content Strategy',
  'Social Media Strategy',
  'Social Media Audit',
  'Other Inquiry'
];

export const InquirySection: React.FC<InquirySectionProps> = ({ selectedServicePreset }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    brand: '',
    serviceNeed:
      selectedServicePreset && VALID_SERVICE_OPTIONS.includes(selectedServicePreset)
        ? selectedServicePreset
        : 'Social Media Management',
    platforms: ['Instagram'] as string[],
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<typeof formData | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (selectedServicePreset && VALID_SERVICE_OPTIONS.includes(selectedServicePreset)) {
      setFormData((prev) => ({ ...prev, serviceNeed: selectedServicePreset }));
    }
  }, [selectedServicePreset]);

  const platformOptions = [
    'Instagram',
    'Facebook',
    'TikTok',
    'LinkedIn',
    'X',
    'YouTube',
    'Other'
  ];

  const togglePlatform = (p: string) => {
    setFormData((prev) => {
      const exists = prev.platforms.includes(p);
      return {
        ...prev,
        platforms: exists ? prev.platforms.filter((item) => item !== p) : [...prev.platforms, p]
      };
    });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address (for example, name@business.com).';
    }
    if (!formData.brand.trim()) {
      newErrors.brand = 'Please enter your business or brand name.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please tell me a little about your business.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionError(null);
    setCopiedDraft(false);

    if (!validate()) {
      return;
    }

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim();

    if (!endpoint) {
      setSubmissionError(
        'Your message could not be sent because no email or backend form endpoint is connected to this concept portfolio yet. None of the details you entered were cleared. To enable live submissions, configure VITE_FORM_ENDPOINT with a real form handler or backend route.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setSubmittedData({ ...formData });
    } catch {
      setSubmissionError(
        'Something went wrong while sending your enquiry. Please check your connection and try again — your information has been kept in the form.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyDraft = async () => {
    const summary = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Business / Brand: ${formData.brand}`,
      `Service Needed: ${formData.serviceNeed}`,
      `Platforms: ${formData.platforms.length > 0 ? formData.platforms.join(', ') : 'None selected'}`,
      `About the business: ${formData.message}`
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 3000);
    } catch {
      setCopiedDraft(false);
    }
  };

  const resetForm = () => {
    setSubmittedData(null);
    setSubmissionError(null);
    setFormData({
      name: '',
      email: '',
      brand: '',
      serviceNeed: 'Social Media Management',
      platforms: ['Instagram'],
      message: ''
    });
    setErrors({});
  };

  const scrollToForm = () => {
    const formElement = document.getElementById('contact-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-16 sm:py-20 lg:py-28 bg-[#FAF7F2] border-t border-[#171717]/10">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* FINAL CTA SECTION */}
        <div className="bg-[#171717] text-white p-6 sm:p-10 lg:p-12 mb-14 sm:mb-16 shadow-lg border-l-4 border-[#B43A32]">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B43A32] block mb-2">
              LET’S WORK TOGETHER
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
              DOES YOUR SOCIAL MEDIA NEED HELP?
            </h2>

            <div className="space-y-2.5 text-base sm:text-lg text-white/85 font-normal leading-relaxed mb-6">
              <p>Maybe you struggle to know what to post each week.</p>
              <p>Maybe your page feels inconsistent or doesn’t show the quality of your business.</p>
              <p>Maybe you don’t have time to manage your content while running day-to-day operations.</p>
              <p>Or maybe you simply want your business to look more professional and trustworthy online.</p>
            </div>

            <p className="text-xl sm:text-2xl font-bold text-white mb-7">
              Let’s fix it.
            </p>

            <button
              type="button"
              onClick={scrollToForm}
              className="w-full sm:w-auto min-h-[48px] px-8 py-4 bg-[#B43A32] hover:bg-[#9B2F28] active:bg-[#9B2F28] text-white font-bold text-sm tracking-wide uppercase transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <span>START A CONVERSATION</span>
              <ArrowDown className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>

        {/* CONTACT SECTION */}
        <div id="contact-form" className="scroll-mt-24">
          <div className="mb-7">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B43A32] block mb-1">
              CONTACT
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171717]">
              TELL ME ABOUT YOUR BUSINESS.
            </h3>
            <p className="text-sm text-[#171717]/75 mt-1.5">
              Fill out the details below so we can look at what your business needs.
            </p>
          </div>

          {submittedData ? (
            <div className="bg-white border-2 border-[#171717] p-6 sm:p-10 shadow-xl text-center max-w-xl mx-auto">
              <div className="w-12 h-12 bg-[#171717] text-[#B43A32] flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <h4 className="text-2xl font-extrabold text-[#171717] mb-2">
                Enquiry Sent, {submittedData.name}.
              </h4>

              <p className="text-sm text-[#171717]/80 leading-relaxed mb-6 font-normal">
                Thank you for reaching out about <strong className="text-[#171717]">{submittedData.brand}</strong>.
                Your project details have been submitted.
              </p>

              <div className="bg-[#FAF7F2] border border-[#171717]/10 p-4 text-left text-xs space-y-2 mb-6">
                <div className="flex justify-between gap-4 border-b border-[#171717]/10 pb-2">
                  <span className="font-bold text-[#171717]/60 uppercase">Selected Help</span>
                  <span className="font-bold text-[#171717] text-right">{submittedData.serviceNeed}</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#171717]/10 pb-2">
                  <span className="font-bold text-[#171717]/60 uppercase">Platforms</span>
                  <span className="font-bold text-[#171717] text-right">
                    {submittedData.platforms.length > 0 ? submittedData.platforms.join(', ') : 'None selected'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-bold text-[#171717]/60 uppercase">Email</span>
                  <span className="font-bold text-[#171717] text-right break-all">{submittedData.email}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={resetForm}
                className="min-h-[44px] px-6 py-3 bg-[#171717] hover:bg-[#B43A32] text-white text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-[#171717]/15 p-5 sm:p-8 lg:p-10 shadow-xs space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                {/* NAME */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-2">
                    NAME <span className="text-[#B43A32]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    ref={nameInputRef}
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                    }}
                    placeholder="Your name"
                    className={`w-full min-h-[48px] px-4 py-3 bg-[#EDE6DC]/50 border text-sm text-[#171717] placeholder-[#171717]/45 focus:bg-white focus:outline-none transition-colors ${
                      errors.name ? 'border-[#B43A32]' : 'border-[#171717]/15 focus:border-[#171717]'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-[#B43A32] mt-1.5 font-semibold">{errors.name}</p>}
                </div>

                {/* EMAIL */}
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-2">
                    EMAIL <span className="text-[#B43A32]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    placeholder="you@yourbusiness.com"
                    className={`w-full min-h-[48px] px-4 py-3 bg-[#EDE6DC]/50 border text-sm text-[#171717] placeholder-[#171717]/45 focus:bg-white focus:outline-none transition-colors ${
                      errors.email ? 'border-[#B43A32]' : 'border-[#171717]/15 focus:border-[#171717]'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-[#B43A32] mt-1.5 font-semibold">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                {/* BUSINESS / BRAND */}
                <div>
                  <label htmlFor="contact-brand" className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-2">
                    BUSINESS / BRAND <span className="text-[#B43A32]">*</span>
                  </label>
                  <input
                    id="contact-brand"
                    type="text"
                    value={formData.brand}
                    onChange={(e) => {
                      setFormData({ ...formData, brand: e.target.value });
                      if (errors.brand) setErrors((prev) => ({ ...prev, brand: '' }));
                    }}
                    placeholder="Your business or brand name"
                    className={`w-full min-h-[48px] px-4 py-3 bg-[#EDE6DC]/50 border text-sm text-[#171717] placeholder-[#171717]/45 focus:bg-white focus:outline-none transition-colors ${
                      errors.brand ? 'border-[#B43A32]' : 'border-[#171717]/15 focus:border-[#171717]'
                    }`}
                  />
                  {errors.brand && <p className="text-xs text-[#B43A32] mt-1.5 font-semibold">{errors.brand}</p>}
                </div>

                {/* WHAT DO YOU NEED HELP WITH? */}
                <div>
                  <label htmlFor="contact-service" className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-2">
                    WHAT DO YOU NEED HELP WITH?
                  </label>
                  <select
                    id="contact-service"
                    value={formData.serviceNeed}
                    onChange={(e) => setFormData({ ...formData, serviceNeed: e.target.value })}
                    className="w-full min-h-[48px] px-4 py-3 bg-[#EDE6DC]/50 border border-[#171717]/15 text-sm text-[#171717] focus:bg-white focus:outline-none focus:border-[#171717] transition-colors font-medium cursor-pointer"
                  >
                    <option value="Social Media Management">Social Media Management</option>
                    <option value="Content Strategy">Content Strategy</option>
                    <option value="Social Media Strategy">Social Media Strategy</option>
                    <option value="Social Media Audit">Social Media Audit</option>
                    <option value="Other Inquiry">Other Inquiry</option>
                  </select>
                </div>
              </div>

              {/* WHAT PLATFORMS ARE YOU CURRENTLY USING? */}
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-2">
                  WHAT PLATFORMS ARE YOU CURRENTLY USING?
                </span>
                <p className="text-xs text-[#171717]/65 mb-3">
                  Select all that apply.
                </p>
                <div className="flex flex-wrap gap-2">
                  {platformOptions.map((platform) => {
                    const isChecked = formData.platforms.includes(platform);
                    return (
                      <button
                        type="button"
                        key={platform}
                        onClick={() => togglePlatform(platform)}
                        aria-pressed={isChecked}
                        className={`min-h-[44px] px-4 py-2 text-xs font-bold border transition-colors flex items-center gap-1.5 cursor-pointer ${
                          isChecked
                            ? 'bg-[#171717] text-white border-[#171717]'
                            : 'bg-[#EDE6DC]/50 text-[#171717]/85 border-[#171717]/15 hover:border-[#171717]'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5 text-[#B43A32]" />}
                        <span>{platform}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* TELL ME ABOUT YOUR BUSINESS */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-2">
                  TELL ME ABOUT YOUR BUSINESS. <span className="text-[#B43A32]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                  }}
                  placeholder="What does your business sell or offer? What is your biggest challenge with social media right now?"
                  className={`w-full px-4 py-3 bg-[#EDE6DC]/50 border text-sm text-[#171717] placeholder-[#171717]/45 focus:bg-white focus:outline-none transition-colors ${
                    errors.message ? 'border-[#B43A32]' : 'border-[#171717]/15 focus:border-[#171717]'
                  }`}
                />
                {errors.message && <p className="text-xs text-[#B43A32] mt-1.5 font-semibold">{errors.message}</p>}
              </div>

              {/* Honest Submission Error / Missing Endpoint Notice */}
              {submissionError && (
                <div
                  role="alert"
                  className="p-4 sm:p-5 bg-[#E6D2CE]/55 border border-[#B43A32] text-[#171717] space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 text-[#B43A32] shrink-0 mt-0.5" />
                    <div className="space-y-1 text-xs sm:text-sm">
                      <p className="font-extrabold text-[#B43A32]">
                        Message Not Sent — Submission Endpoint Required
                      </p>
                      <p className="text-[#171717]/90 leading-relaxed">
                        {submissionError}
                      </p>
                    </div>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 bg-white border border-[#171717]/20 hover:border-[#171717] text-xs font-bold text-[#171717] cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5 text-[#B43A32]" />
                      <span>{copiedDraft ? 'Copied your message summary' : 'Copy my enquiry summary'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto min-h-[48px] px-8 py-4 bg-[#B43A32] hover:bg-[#9B2F28] active:bg-[#9B2F28] text-white font-extrabold text-sm uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>SENDING INQUIRY...</span>
                  ) : (
                    <>
                      <span>SEND INQUIRY</span>
                      <Send className="w-4 h-4 shrink-0" />
                    </>
                  )}
                </button>
                <span className="text-xs text-[#171717]/65 font-medium">
                  Concept site: live form delivery requires configuring an email or backend endpoint.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
