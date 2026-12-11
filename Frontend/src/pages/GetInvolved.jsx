import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import SeoHead from '../components/common/SeoHead';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schema';
import Breadcrumb from '../components/common/Breadcrumb';
import PageHero from '../components/common/PageHero';
import Button from '../components/common/Button';
import {
  HeartHandshake,
  UserCheck,
  CheckCircle2,
  AlertCircle,
  Send,
  Heart,
  ArrowRight,
  ArrowLeft,
  GraduationCap,
  HeartPulse,
  Users,
  Megaphone,
  Award,
  Sparkles
} from 'lucide-react';

const volunteerAreas = [
  { id: 'Education', label: 'Educational Awareness & Mentorship', icon: GraduationCap },
  { id: 'Healthcare', label: 'Healthcare & Public Health Drives', icon: HeartPulse },
  { id: 'Community Welfare', label: 'Community Welfare & Relief', icon: Users },
  { id: 'Events & Outreach', label: 'Events, Media & Coordination', icon: Megaphone }
];

const membershipCategories = [
  { id: 'Active Community Member', label: 'Active General Member', icon: UserCheck },
  { id: 'Academic Contributor', label: 'Academic & Education Advisor', icon: GraduationCap },
  { id: 'Healthcare Volunteer', label: 'Healthcare & Medical Contributor', icon: HeartPulse },
  { id: 'Youth Council', label: 'Youth Welfare Wing', icon: Award }
];

const GetInvolved = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('volunteer');
  const [vStep, setVStep] = useState(1);
  const [mStep, setMStep] = useState(1);

  useEffect(() => {
    if (location.hash === '#membership') {
      setActiveTab('membership');
    } else if (location.hash === '#volunteer') {
      setActiveTab('volunteer');
    }
  }, [location.hash]);

  const title = "Get Involved | AMWSI";
  const description = "Join All Muslim Welfare Society India (AMWSI) as a volunteer or community member to support education, healthcare awareness, and grassroots welfare.";

  // Volunteer Form State
  const [vFormData, setVFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    state: '',
    city: '',
    areaOfInterest: 'Education',
    skills: '',
    message: ''
  });
  const [vStatus, setVStatus] = useState('idle'); // idle | submitting | success | error
  const [vError, setVError] = useState('');

  // Membership Form State
  const [mFormData, setMFormData] = useState({
    fullName: '',
    dob: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    occupation: '',
    membershipInterest: 'Active Community Member'
  });
  const [mStatus, setMStatus] = useState('idle');
  const [mError, setMError] = useState('');

  const handleVolunteerSubmit = (e) => {
    e.preventDefault();
    if (!vFormData.fullName.trim() || !vFormData.email.trim() || !vFormData.phone.trim()) {
      setVError('Please complete all required fields (Full Name, Email, and Phone Number).');
      setVStatus('error');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(vFormData.email.trim())) {
      setVError('Please provide a valid email address.');
      setVStatus('error');
      return;
    }

    setVStatus('submitting');
    setTimeout(() => {
      setVStatus('success');
      setVError('');
      setVFormData({
        fullName: '',
        email: '',
        phone: '',
        state: '',
        city: '',
        areaOfInterest: 'Education',
        skills: '',
        message: ''
      });
      setVStep(1);
    }, 700);
  };

  const handleMembershipNext2 = () => {
    if (!mFormData.city.trim()) {
      setMError('Please enter your City / District before continuing.');
      return;
    }
    setMError('');
    setMStep(3);
  };

  const handleMembershipSubmit = (e) => {
    e.preventDefault();
    if (!mFormData.fullName.trim() || !mFormData.email.trim() || !mFormData.phone.trim() || !mFormData.city.trim()) {
      setMError('Please complete all mandatory fields marked with an asterisk (*).');
      setMStatus('error');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(mFormData.email.trim())) {
      setMError('Please provide a valid email address.');
      setMStatus('error');
      return;
    }

    setMStatus('submitting');
    setTimeout(() => {
      setMStatus('success');
      setMError('');
      setMFormData({
        fullName: '',
        dob: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        occupation: '',
        membershipInterest: 'Active Community Member'
      });
      setMStep(1);
    }, 700);
  };

  const vProgress = vStep === 1 ? '33.33%' : vStep === 2 ? '66.66%' : '100%';
  const mProgress = mStep === 1 ? '33.33%' : mStep === 2 ? '66.66%' : '100%';

  return (
    <div className="bg-[#FBFCF7] min-h-screen">
      <SeoHead
        title={title}
        description={description}
        path="/get-involved"
        jsonLd={[
          buildWebPageSchema({ type: "WebPage", title, description, path: "/get-involved" }),
          buildBreadcrumbSchema([{ label: "Get Involved", path: "/get-involved" }])
        ]}
      />
      <Breadcrumb items={[{ label: t('nav.getInvolved'), path: '/get-involved' }]} />

      <PageHero
        badge={t('pages.getInvolved.badge')}
        title={t('pages.getInvolved.title')}
        subtitle={t('pages.getInvolved.subtitle')}
        backgroundImage="/images/indian-community-welfare.jpg"
      />

      {/* Main Form Interface */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Tab Selector */}
          <div className="flex rounded-2xl bg-white p-1.5 border border-[#DCE8E0] shadow-sm mb-8">
            <button
              onClick={() => setActiveTab('volunteer')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'volunteer'
                  ? 'bg-[#07694F] text-white shadow-sm'
                  : 'text-[#476356] hover:text-[#10261D]'
              }`}
            >
              <HeartHandshake className="w-4 h-4" />
              <span>{t('pages.getInvolved.volunteerTab')}</span>
            </button>

            <button
              onClick={() => setActiveTab('membership')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'membership'
                  ? 'bg-[#07694F] text-white shadow-sm'
                  : 'text-[#476356] hover:text-[#10261D]'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>{t('pages.getInvolved.membershipTab')}</span>
            </button>
          </div>

          {/* TAB 1: VOLUNTEER 3-STEP FLOW */}
          {activeTab === 'volunteer' && (
            <div
              id="volunteer"
              className="bg-[#F4FAF6] rounded-[28px] p-5 sm:p-9 border border-[#DCE8E0] shadow-[0_18px_48px_-12px_rgba(13,67,50,0.07)]"
            >
              <p className="text-[10.5px] font-extrabold uppercase tracking-[0.22em] text-[#557366] text-center mb-5">
                One Question At A Time • Grassroots Action
              </p>

              <div className="bg-white rounded-[22px] p-6 sm:p-10 border border-[#DCE8E0] shadow-[0_12px_36px_rgba(16,50,36,0.06)]">
                {vStatus === 'success' ? (
                  <div className="py-6 text-center space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#EEF8F2] border border-[#34D399]/50 text-[#07694F] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h2 className="text-2xl font-extrabold font-heading text-[#10261D]">
                      Volunteer Application Received
                    </h2>
                    <p className="text-sm text-[#476356] max-w-md mx-auto leading-relaxed">
                      Thank you for volunteering with All Muslim Welfare Society India. Our regional coordination desk will review your interest and connect with you shortly.
                    </p>
                    <div className="pt-2">
                      <Button
                        onClick={() => {
                          setVStatus('idle');
                          setVStep(1);
                        }}
                        variant="outline"
                        size="md"
                      >
                        Submit Another Application
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleVolunteerSubmit} className="space-y-7">
                    {/* Step Counter & Progress Bar */}
                    <div className="text-center space-y-2.5">
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#557366] block">
                        Step {vStep} of 3
                      </span>
                      <div className="w-40 h-1.5 bg-[#E8F0EB] rounded-full mx-auto overflow-hidden">
                        <div
                          className="h-full bg-[#07694F] rounded-full transition-all duration-300"
                          style={{ width: vProgress }}
                        />
                      </div>
                    </div>

                    {vError && (
                      <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        <span>{vError}</span>
                      </div>
                    )}

                    {/* Volunteer Step 1 */}
                    {vStep === 1 && (
                      <div className="space-y-6 text-center">
                        <div>
                          <h2 className="text-2xl sm:text-[28px] font-extrabold font-heading text-[#10261D] tracking-[-0.025em]">
                            Which area would you like to volunteer in?
                          </h2>
                          <p className="text-xs sm:text-sm text-[#557366] mt-1.5">
                            Choose your primary focus area to join our grassroots volunteer corps.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-left">
                          {volunteerAreas.map((area) => {
                            const Icon = area.icon;
                            const isSelected = vFormData.areaOfInterest === area.id;
                            return (
                              <button
                                key={area.id}
                                type="button"
                                onClick={() => {
                                  setVFormData({ ...vFormData, areaOfInterest: area.id });
                                  setVError('');
                                  setVStep(2);
                                }}
                                className={`flex items-center gap-3 p-4 rounded-2xl text-xs sm:text-sm font-bold border transition-all shadow-[0_4px_14px_rgba(16,50,36,0.04)] hover:-translate-y-0.5 ${
                                  isSelected
                                    ? 'bg-[#07694F] text-white border-[#07694F] shadow-[0_10px_24px_rgba(7,105,79,0.2)]'
                                    : 'bg-[#FBFCF7] text-[#10261D] border-[#DCE8E0] hover:bg-[#EEF8F2] hover:border-[#07694F]/40'
                                }`}
                              >
                                <div
                                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                    isSelected ? 'bg-white/15 text-[#34D399]' : 'bg-[#EEF8F2] text-[#07694F]'
                                  }`}
                                >
                                  <Icon className="w-5 h-5" />
                                </div>
                                <span>{area.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Volunteer Step 2 */}
                    {vStep === 2 && (
                      <div className="space-y-5">
                        <div className="text-center">
                          <h2 className="text-2xl sm:text-[28px] font-extrabold font-heading text-[#10261D] tracking-[-0.025em]">
                            Tell us about your location &amp; skills
                          </h2>
                          <p className="text-xs sm:text-sm text-[#557366] mt-1">
                            Helps us connect you with nearby regional chapters and initiatives.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                              State
                            </label>
                            <input
                              type="text"
                              value={vFormData.state}
                              onChange={(e) => setVFormData({ ...vFormData, state: e.target.value })}
                              placeholder="e.g. Bihar / Delhi / UP"
                              className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                              City / District
                            </label>
                            <input
                              type="text"
                              value={vFormData.city}
                              onChange={(e) => setVFormData({ ...vFormData, city: e.target.value })}
                              placeholder="e.g. Kishanganj"
                              className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                            Relevant Skills / Profession
                          </label>
                          <input
                            type="text"
                            value={vFormData.skills}
                            onChange={(e) => setVFormData({ ...vFormData, skills: e.target.value })}
                            placeholder="e.g. Teaching, Healthcare, Social Work, Administration"
                            className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                            Additional Notes (Optional)
                          </label>
                          <textarea
                            rows={3}
                            value={vFormData.message}
                            onChange={(e) => setVFormData({ ...vFormData, message: e.target.value })}
                            placeholder="Share your motivation or availability..."
                            className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <Button
                            type="button"
                            onClick={() => {
                              setVError('');
                              setVStep(1);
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
                            onClick={() => {
                              setVError('');
                              setVStep(3);
                            }}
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

                    {/* Volunteer Step 3 */}
                    {vStep === 3 && (
                      <div className="space-y-5">
                        <div className="text-center">
                          <h2 className="text-2xl sm:text-[28px] font-extrabold font-heading text-[#10261D] tracking-[-0.025em]">
                            How should we reach you?
                          </h2>
                          <p className="text-xs sm:text-sm text-[#557366] mt-1">
                            Enter your contact details to complete your volunteer registration.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                              Full Name *
                            </label>
                            <input
                              type="text"
                              value={vFormData.fullName}
                              onChange={(e) => setVFormData({ ...vFormData, fullName: e.target.value })}
                              placeholder="e.g. Mohammad Arif"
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
                                value={vFormData.email}
                                onChange={(e) => setVFormData({ ...vFormData, email: e.target.value })}
                                placeholder="name@example.com"
                                className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                                required
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                                Phone Number *
                              </label>
                              <input
                                type="tel"
                                value={vFormData.phone}
                                onChange={(e) => setVFormData({ ...vFormData, phone: e.target.value })}
                                placeholder="+91 98765 43210"
                                className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                                required
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <Button
                            type="button"
                            onClick={() => {
                              setVError('');
                              setVStep(2);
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
                            disabled={vStatus === 'submitting'}
                            icon={Send}
                            iconPosition="right"
                          >
                            {vStatus === 'submitting' ? 'Submitting...' : 'Submit Volunteer Application'}
                          </Button>
                        </div>
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: MEMBERSHIP 3-STEP FLOW */}
          {activeTab === 'membership' && (
            <div
              id="membership"
              className="bg-[#F4FAF6] rounded-[28px] p-5 sm:p-9 border border-[#DCE8E0] shadow-[0_18px_48px_-12px_rgba(13,67,50,0.07)]"
            >
              <p className="text-[10.5px] font-extrabold uppercase tracking-[0.22em] text-[#557366] text-center mb-5">
                One Question At A Time • Institutional Membership
              </p>

              <div className="bg-white rounded-[22px] p-6 sm:p-10 border border-[#DCE8E0] shadow-[0_12px_36px_rgba(16,50,36,0.06)]">
                {mStatus === 'success' ? (
                  <div className="py-6 text-center space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#EEF8F2] border border-[#34D399]/50 text-[#07694F] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h2 className="text-2xl font-extrabold font-heading text-[#10261D]">
                      Membership Request Received
                    </h2>
                    <p className="text-sm text-[#476356] max-w-md mx-auto leading-relaxed">
                      Thank you for applying for AMWSI membership. Your application will be reviewed by our administrative committee per society bylaws.
                    </p>
                    <div className="pt-2">
                      <Button
                        onClick={() => {
                          setMStatus('idle');
                          setMStep(1);
                        }}
                        variant="outline"
                        size="md"
                      >
                        Submit Another Application
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleMembershipSubmit} className="space-y-7">
                    {/* Step Counter & Progress Bar */}
                    <div className="text-center space-y-2.5">
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#557366] block">
                        Step {mStep} of 3
                      </span>
                      <div className="w-40 h-1.5 bg-[#E8F0EB] rounded-full mx-auto overflow-hidden">
                        <div
                          className="h-full bg-[#07694F] rounded-full transition-all duration-300"
                          style={{ width: mProgress }}
                        />
                      </div>
                    </div>

                    {mError && (
                      <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        <span>{mError}</span>
                      </div>
                    )}

                    {/* Membership Step 1 */}
                    {mStep === 1 && (
                      <div className="space-y-6 text-center">
                        <div>
                          <h2 className="text-2xl sm:text-[28px] font-extrabold font-heading text-[#10261D] tracking-[-0.025em]">
                            Select your membership category
                          </h2>
                          <p className="text-xs sm:text-sm text-[#557366] mt-1.5">
                            Choose how you would like to participate in AMWSI&apos;s institutional network.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-left">
                          {membershipCategories.map((cat) => {
                            const Icon = cat.icon;
                            const isSelected = mFormData.membershipInterest === cat.id;
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => {
                                  setMFormData({ ...mFormData, membershipInterest: cat.id });
                                  setMError('');
                                  setMStep(2);
                                }}
                                className={`flex items-center gap-3 p-4 rounded-2xl text-xs sm:text-sm font-bold border transition-all shadow-[0_4px_14px_rgba(16,50,36,0.04)] hover:-translate-y-0.5 ${
                                  isSelected
                                    ? 'bg-[#07694F] text-white border-[#07694F] shadow-[0_10px_24px_rgba(7,105,79,0.2)]'
                                    : 'bg-[#FBFCF7] text-[#10261D] border-[#DCE8E0] hover:bg-[#EEF8F2] hover:border-[#07694F]/40'
                                }`}
                              >
                                <div
                                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                    isSelected ? 'bg-white/15 text-[#34D399]' : 'bg-[#EEF8F2] text-[#07694F]'
                                  }`}
                                >
                                  <Icon className="w-5 h-5" />
                                </div>
                                <span>{cat.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Membership Step 2 */}
                    {mStep === 2 && (
                      <div className="space-y-5">
                        <div className="text-center">
                          <h2 className="text-2xl sm:text-[28px] font-extrabold font-heading text-[#10261D] tracking-[-0.025em]">
                            Your background &amp; address
                          </h2>
                          <p className="text-xs sm:text-sm text-[#557366] mt-1">
                            Required for society membership registry records.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                              Date of Birth
                            </label>
                            <input
                              type="date"
                              value={mFormData.dob}
                              onChange={(e) => setMFormData({ ...mFormData, dob: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                              Occupation
                            </label>
                            <input
                              type="text"
                              value={mFormData.occupation}
                              onChange={(e) => setMFormData({ ...mFormData, occupation: e.target.value })}
                              placeholder="Profession"
                              className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                              City / District *
                            </label>
                            <input
                              type="text"
                              value={mFormData.city}
                              onChange={(e) => setMFormData({ ...mFormData, city: e.target.value })}
                              placeholder="e.g. Kishanganj"
                              className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                              required
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                              State
                            </label>
                            <input
                              type="text"
                              value={mFormData.state}
                              onChange={(e) => setMFormData({ ...mFormData, state: e.target.value })}
                              placeholder="e.g. Bihar"
                              className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                            Residential Address (Optional)
                          </label>
                          <input
                            type="text"
                            value={mFormData.address}
                            onChange={(e) => setMFormData({ ...mFormData, address: e.target.value })}
                            placeholder="Street, Locality, PIN Code"
                            className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <Button
                            type="button"
                            onClick={() => {
                              setMError('');
                              setMStep(1);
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
                            onClick={handleMembershipNext2}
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

                    {/* Membership Step 3 */}
                    {mStep === 3 && (
                      <div className="space-y-5">
                        <div className="text-center">
                          <h2 className="text-2xl sm:text-[28px] font-extrabold font-heading text-[#10261D] tracking-[-0.025em]">
                            How should we reach you?
                          </h2>
                          <p className="text-xs sm:text-sm text-[#557366] mt-1">
                            Enter your contact details to submit your membership application.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                              Full Name *
                            </label>
                            <input
                              type="text"
                              value={mFormData.fullName}
                              onChange={(e) => setMFormData({ ...mFormData, fullName: e.target.value })}
                              placeholder="Full Legal Name"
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
                                value={mFormData.email}
                                onChange={(e) => setMFormData({ ...mFormData, email: e.target.value })}
                                placeholder="name@example.com"
                                className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                                required
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-[#10261D] mb-1.5">
                                Phone Number *
                              </label>
                              <input
                                type="tel"
                                value={mFormData.phone}
                                onChange={(e) => setMFormData({ ...mFormData, phone: e.target.value })}
                                placeholder="+91 98765 43210"
                                className="w-full px-4 py-3 rounded-xl bg-[#FBFCF7] border border-[#DCE8E0] text-sm text-[#10261D] focus:ring-2 focus:ring-[#07694F] focus:bg-white focus:outline-none"
                                required
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <Button
                            type="button"
                            onClick={() => {
                              setMError('');
                              setMStep(2);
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
                            disabled={mStatus === 'submitting'}
                            icon={Send}
                            iconPosition="right"
                          >
                            {mStatus === 'submitting' ? 'Submitting Membership...' : 'Submit Membership Application'}
                          </Button>
                        </div>
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
          )}

          {/* Donation Callout Banner */}
          <div className="mt-12 bg-[#FFFAF0] rounded-[24px] p-7 sm:p-8 border border-[#E7C67A]/60 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#B08738] text-white flex items-center justify-center shrink-0">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-base text-[#10261D]">
                  Looking to Support Financially?
                </h4>
                <p className="text-xs text-[#476356] mt-0.5">
                  Learn about our transparent voluntary donation procedures and guidelines.
                </p>
              </div>
            </div>

            <Button
              to="/donate"
              variant="gold"
              size="md"
              className="shrink-0"
            >
              Donation Guidelines &amp; Interface
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GetInvolved;
