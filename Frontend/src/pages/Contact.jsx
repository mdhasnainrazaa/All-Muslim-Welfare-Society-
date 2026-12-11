import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import SeoHead from '../components/common/SeoHead';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schema';
import Breadcrumb from '../components/common/Breadcrumb';
import PageHero from '../components/common/PageHero';
import Button from '../components/common/Button';
import { organisation } from '../data/organisation';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Building,
  Facebook,
  ArrowRight,
  ArrowLeft,
  GraduationCap,
  HeartPulse,
  HeartHandshake,
  Handshake,
  MessageSquare
} from 'lucide-react';

const inquiryTopics = [
  { id: 'Education & Scholarships', label: 'Education & Scholarships', icon: GraduationCap },
  { id: 'Healthcare Awareness', label: 'Healthcare Awareness', icon: HeartPulse },
  { id: 'Volunteer / Membership', label: 'Volunteer / Membership', icon: HeartHandshake },
  { id: 'Institutional Partnership', label: 'Partnership & Media', icon: Handshake },
  { id: 'General Inquiry', label: 'General Inquiry', icon: MessageSquare }
];

const Contact = () => {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const title = "Contact & Inquiries | AMWSI";
  const description = "Contact All Muslim Welfare Society India (AMWSI) for education, healthcare awareness, volunteer, partnership, and general welfare inquiries.";

  const handleTopicSelect = (topicLabel) => {
    setFormData((prev) => ({ ...prev, subject: topicLabel }));
    setErrorMsg('');
    setStep(2);
  };

  const handleNextFromStep2 = () => {
    if (!formData.subject.trim() || !formData.message.trim()) {
      setErrorMsg('Please enter a subject and a brief message before continuing.');
      return;
    }
    setErrorMsg('');
    setStep(3);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setErrorMsg('Please complete all required fields (Name, Email, Subject, and Message).');
      setStatus('error');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setErrorMsg('');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setStep(1);
    }, 700);
  };

  const progressWidth = step === 1 ? '33.33%' : step === 2 ? '66.66%' : '100%';

  return (
    <div className="bg-[#FBFCF7] min-h-screen">
      <SeoHead
        title={title}
        description={description}
        path="/contact"
        image="/images/community-night-outreach.jpg"
        jsonLd={[
          buildWebPageSchema({ type: "ContactPage", title, description, path: "/contact" }),
          buildBreadcrumbSchema([{ label: "Contact", path: "/contact" }])
        ]}
      />
      <Breadcrumb items={[{ label: t('nav.contact'), path: '/contact' }]} />

      <PageHero
        badge={t('pages.contact.badge')}
        title={t('pages.contact.title')}
        subtitle={t('pages.contact.subtitle')}
        backgroundImage="/images/community-night-outreach.jpg"
      />

      {/* Main Content */}
      <section className="py-14 sm:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 5 Cols: Contact Information */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-[24px] p-6 sm:p-8 border border-[#DCE8E0] shadow-[0_12px_36px_rgba(16,50,36,0.05)] space-y-6">
                <div>
                  <h2 className="text-xl font-extrabold font-heading text-[#10261D] mb-1">
                    Official Secretariat
                  </h2>
                  <p className="text-xs text-[#557366]">
                    All Muslim Welfare Society India (AMWSI)
                  </p>
                </div>

                <div className="space-y-5 text-xs text-[#476356]">
                  {/* Address */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EEF8F2] text-[#07694F] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="text-[#10261D] block text-xs mb-0.5">
                        Registered Office / Secretariat:
                      </strong>
                      <p className="leading-relaxed">
                        {organisation.contact.address.displayPlaceholder}
                      </p>
                      <span className="text-[10.5px] text-[#07694F] mt-1 block font-medium">
                        * Exact postal premise address undergoing formal compliance notification.
                      </span>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EEF8F2] text-[#07694F] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="text-[#10261D] block text-xs mb-0.5">
                        Electronic Correspondence:
                      </strong>
                      <p className="text-[#10261D] font-semibold">
                        {organisation.contact.email.primary}
                      </p>
                      <p className="text-[11px] text-[#557366]">
                        {organisation.contact.email.inquiries}
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EEF8F2] text-[#07694F] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="text-[#10261D] block text-xs mb-0.5">
                        Secretariat Telephony:
                      </strong>
                      <p className="leading-relaxed">
                        {organisation.contact.phone.displayPlaceholder}
                      </p>
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#EEF8F2] text-[#07694F] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="text-[#10261D] block text-xs mb-0.5">
                        Inquiry Desk Hours:
                      </strong>
                      <p className="leading-relaxed">
                        {organisation.contact.workingHours}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social channels */}
                <div className="pt-4 border-t border-[#E8F0EB]">
                  <span className="text-xs font-bold text-[#10261D] block mb-2.5">
                    Verified Social Channel:
                  </span>
                  <a
                    href={organisation.social.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F4FAF6] border border-[#DCE8E0] text-xs font-semibold text-[#10261D] hover:text-[#07694F] hover:border-[#07694F] transition-all"
                  >
                    <Facebook className="w-4 h-4 text-blue-600" />
                    <span>Official Facebook Page</span>
                  </a>
                </div>
              </div>

              {/* Geographical Outreach Map Card */}
              <div className="bg-white rounded-[24px] p-6 border border-[#DCE8E0] shadow-[0_12px_36px_rgba(16,50,36,0.05)] space-y-3">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#B08738] block">
                  Geographical Outreach Map
                </span>
                <div className="relative h-44 rounded-2xl bg-[#F4FAF6] border border-[#DCE8E0] overflow-hidden flex flex-col items-center justify-center text-center p-6">
                  <Building className="w-9 h-9 text-[#07694F]/70 mb-2" />
                  <span className="text-xs font-bold text-[#10261D]">
                    National Outreach Hub
                  </span>
                  <p className="text-[11px] text-[#476356] mt-1 max-w-xs">
                    New Delhi Secretariat & State Chapters (Bihar, UP, Eastern Zonal Coordination).
                  </p>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Interactive One-Question-At-A-Time Inquiry Flow */}
            <div className="lg:col-span-7 bg-[#F4FAF6] rounded-[28px] p-5 sm:p-9 border border-[#DCE8E0] shadow-[0_18px_48px_-12px_rgba(13,67,50,0.07)]">
              <p className="text-[10.5px] font-extrabold uppercase tracking-[0.22em] text-[#557366] text-center mb-5">
                One Question At A Time
              </p>

              <div className="bg-white rounded-[22px] p-6 sm:p-10 border border-[#DCE8E0] shadow-[0_12px_36px_rgba(16,50,36,0.06)]">
                {status === 'success' ? (
                  <div className="py-6 text-center space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#EEF8F2] border border-[#34D399]/50 text-[#07694F] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h2 className="text-2xl font-extrabold font-heading text-[#10261D]">
                      Inquiry Successfully Received
                    </h2>
                    <p className="text-sm text-[#476356] max-w-md mx-auto leading-relaxed">
                      Thank you for reaching out to All Muslim Welfare Society India. A secretariat representative will review your message and reply via your registered email address.
                    </p>
                    <div className="pt-2">
                      <Button
                        onClick={() => {
                          setStatus('idle');
                          setStep(1);
                        }}
                        variant="outline"
                        size="md"
                      >
                        Send Another Message
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-7">
                    {/* Step Counter & Progress Bar */}
                    <div className="text-center space-y-2.5">
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#557366] block">
                        Step {step} of 3
                      </span>
                      <div className="w-40 h-1.5 bg-[#E8F0EB] rounded-full mx-auto overflow-hidden">
                        <div
                          className="h-full bg-[#07694F] rounded-full transition-all duration-300"
                          style={{ width: progressWidth }}
                        />
                      </div>
                    </div>

                    {errorMsg && (
                      <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    {/* STEP 1: Topic Selection */}
                    {step === 1 && (
                      <div className="space-y-6 text-center">
                        <div>
                          <h2 className="text-2xl sm:text-[28px] font-extrabold font-heading text-[#10261D] tracking-[-0.025em]">
                            How can we help you today?
                          </h2>
                          <p className="text-xs sm:text-sm text-[#557366] mt-1.5">
                            Select a topic so we can route your inquiry to the right desk.
                          </p>
                        </div>

                        <div className="flex flex-wrap justify-center gap-3 pt-1">
                          {inquiryTopics.map((topic) => {
                            const Icon = topic.icon;
                            const isSelected = formData.subject === topic.label;
                            return (
                              <button
                                key={topic.id}
                                type="button"
                                onClick={() => handleTopicSelect(topic.label)}
                                className={`inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-bold border transition-all shadow-[0_4px_14px_rgba(16,50,36,0.04)] hover:-translate-y-0.5 ${
                                  isSelected
                                    ? 'bg-[#07694F] text-white border-[#07694F] shadow-[0_10px_24px_rgba(7,105,79,0.2)]'
                                    : 'bg-[#FBFCF7] text-[#10261D] border-[#DCE8E0] hover:bg-[#EEF8F2] hover:border-[#07694F]/40'
                                }`}
                              >
                                <Icon className={`w-4 h-4 ${isSelected ? 'text-[#34D399]' : 'text-[#07694F]'}`} />
                                <span>{topic.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* STEP 2: Subject & Message */}
                    {step === 2 && (
                      <div className="space-y-5">
                        <div className="text-center">
                          <h2 className="text-2xl sm:text-[28px] font-extrabold font-heading text-[#10261D] tracking-[-0.025em]">
                            Share your inquiry details
                          </h2>
                          <p className="text-xs sm:text-sm text-[#557366] mt-1">
                            Feel free to refine the subject or describe how we can assist.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                              Subject of Inquiry *
                            </label>
                            <input
                              type="text"
                              value={formData.subject}
                              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                              placeholder="e.g. Educational Scholarship Question"
                              className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                              required
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                              Message / Communication *
                            </label>
                            <textarea
                              rows={4}
                              value={formData.message}
                              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                              placeholder="Please share details regarding your inquiry..."
                              className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                              required
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <Button
                            type="button"
                            onClick={() => {
                              setErrorMsg('');
                              setStep(1);
                            }}
                            variant="ghost"
                            size="md"
                            icon={ArrowLeft}
                            iconPosition="left"
                          >
                            Back
                          </Button>

                          <Button
                            type="button"
                            onClick={handleNextFromStep2}
                            variant="primary"
                            size="md"
                            icon={ArrowRight}
                            iconPosition="right"
                          >
                            Continue
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* STEP 3: Contact Details */}
                    {step === 3 && (
                      <div className="space-y-5">
                        <div className="text-center">
                          <h2 className="text-2xl sm:text-[28px] font-extrabold font-heading text-[#10261D] tracking-[-0.025em]">
                            How should we reach you?
                          </h2>
                          <p className="text-xs sm:text-sm text-[#557366] mt-1">
                            Provide your contact details so our secretariat can respond.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                              Your Name *
                            </label>
                            <input
                              type="text"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              placeholder="Full Name"
                              className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                              required
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                                Email Address *
                              </label>
                              <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="name@example.com"
                                className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                                required
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                                Phone / WhatsApp (Optional)
                              </label>
                              <input
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                placeholder="+91 98765 43210"
                                className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <Button
                            type="button"
                            onClick={() => {
                              setErrorMsg('');
                              setStep(2);
                            }}
                            variant="ghost"
                            size="md"
                            icon={ArrowLeft}
                            iconPosition="left"
                          >
                            Back
                          </Button>

                          <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            disabled={status === 'submitting'}
                            icon={Send}
                            iconPosition="right"
                          >
                            {status === 'submitting' ? 'Transmitting Message...' : 'Transmit Inquiry'}
                          </Button>
                        </div>
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
