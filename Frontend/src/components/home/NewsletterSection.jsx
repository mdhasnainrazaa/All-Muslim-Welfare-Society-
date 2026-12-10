import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../common/Button';
import { Mail, CheckCircle2, AlertCircle, Send } from 'lucide-react';

const NewsletterSection = () => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      setStatus('error');
      setErrorMessage(t('newsletter.error'));
      return;
    }

    setStatus('success');
    setErrorMessage('');
    setEmail('');
  };

  return (
    <section className="py-14 sm:py-20 bg-[#FBFCF7]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="rounded-[32px] p-8 sm:p-14 text-white relative overflow-hidden bg-gradient-to-br from-[#043828] via-[#064B36] to-[#043828] border border-white/10 shadow-[0_24px_60px_rgba(4,56,40,0.22)]">
          {/* Ambient Decorative Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#34D399]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F59E0B]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl mx-auto relative z-10 text-center">
            <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#E7C67A] flex items-center justify-center mx-auto mb-5 border border-white/20">
              <Mail className="w-6 h-6" />
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold font-heading text-white tracking-[-0.03em] leading-[1.16] mb-3.5">
              {t('newsletter.heading')}
            </h2>

            <p className="text-base text-[#D9E7E0] max-w-xl mx-auto mb-8 leading-relaxed">
              {t('newsletter.text')}
            </p>

            {status === 'success' ? (
              <div className="p-4 rounded-2xl bg-white/10 border border-[#34D399]/50 max-w-lg mx-auto flex items-center justify-center gap-3 text-[#34D399]">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span className="text-sm font-medium text-white">{t('newsletter.success')}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-3">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder={t('newsletter.placeholder')}
                    aria-label="Email address for subscription"
                    className="flex-1 px-4 py-3 rounded-full bg-white text-[#10261D] placeholder-[#557366] text-sm focus:outline-none focus:ring-2 focus:ring-[#34D399] border-0 shadow-sm"
                  />
                  <Button
                    type="submit"
                    variant="white"
                    size="md"
                    icon={Send}
                    iconPosition="right"
                    className="shrink-0 rounded-full font-bold px-6"
                  >
                    {t('newsletter.button')}
                  </Button>
                </div>

                {status === 'error' && (
                  <div className="flex items-center justify-center gap-1.5 text-xs text-rose-200 mt-2">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <p className="text-[11px] text-[#94AAA0] mt-3">
                  {t('newsletter.privacyNote')}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
