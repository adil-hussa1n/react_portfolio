import React, { useRef, useState } from 'react';
import emailjs from 'emailjs-com';
import { FaGithub, FaLinkedinIn, FaTwitter, FaFacebookF } from 'react-icons/fa';
import {
  FiCheck,
  FiCopy,
  FiFileText,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from 'react-icons/fi';
import Reveal from './Reveal';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';

const SOCIAL_ICONS = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  twitter: FaTwitter,
  facebook: FaFacebookF,
};

const Contact = () => {
  const formRef = useRef(null);
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required.';
    if (!formData.phoneNumber.trim())
      newErrors.phoneNumber = 'Phone number is required.';
    if (!formData.email.trim()) newErrors.email = 'Email address is required.';
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = 'Please enter a valid email address.';
    if (!formData.message.trim()) newErrors.message = 'Message is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (sendError) setSendError('');
  };

  const handleCopyEmail = async (email) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 2000);
    } catch {
      const input = document.createElement('input');
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 2000);
    }
  };

  const sendEmail = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSending(true);
    setSendError('');
    setIsSent(false);

    emailjs
      .sendForm(
        'service_pa2he78',
        'template_gqslsby',
        formRef.current,
        '_IH4Due-KhM-yNs9i'
      )
      .then(
        () => {
          setIsSent(true);
          formRef.current.reset();
          setFormData({
            fullName: '',
            phoneNumber: '',
            email: '',
            message: '',
          });
          setErrors({});
          setIsSending(false);
          setTimeout(() => setIsSent(false), 6000);
        },
        () => {
          setSendError(
            'Unable to send your message right now. Please reach out directly via email.'
          );
          setIsSending(false);
        }
      );
  };

  const inputClasses = (field) =>
    `block w-full px-3.5 py-2.5 bg-[#07080C] border ${
      errors[field]
        ? 'border-rose-500/70 focus:border-rose-400 focus:ring-2 focus:ring-rose-500/20'
        : 'border-white/[0.10] focus:border-[#818CF8] focus:ring-2 focus:ring-[#818CF8]/20'
    } rounded-xl text-base sm:text-sm text-[#F4F5F7] placeholder:text-[#6C7282] focus:outline-none transition-all duration-150`;

  const emailItems = [
    { label: 'Work Email', value: PROFILE.workEmail },
    { label: 'Personal Email', value: PROFILE.personalEmail },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#060608] border-t border-white/[0.07] py-14 sm:py-20 lg:py-24 overflow-x-clip"
    >
      {/* Subtle Architectural Grid Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-obsidian opacity-65"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column */}
          <Reveal className="lg:col-span-5">
            <p className="ds-pill">Contact</p>
            <h2
              id="contact-heading"
              className="font-display section-title font-bold text-[#F4F5F7] mt-4"
            >
              Let&apos;s build something{' '}
              <span className="text-[#818CF8]">meaningful.</span>
            </h2>
            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.72] text-[#A1A6B4]">
              Have a software engineering opportunity, SaaS project, or
              collaboration in mind? Reach out directly via email or use the
              message form.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.workEmail}`}
                className="ds-btn-primary min-h-11 px-5 text-sm"
              >
                <FiMail className="w-4 h-4" aria-hidden="true" />
                Email Me
              </a>
              <a
                href={PROFILE.resumeUrl}
                id="contact-resume-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Adil Hussain's resume PDF"
                className="ds-btn-outline min-h-11 px-4 text-sm"
              >
                <FiFileText className="w-4 h-4" aria-hidden="true" />
                View Resume
              </a>
            </div>

            {/* Obsidian Contact Micro-Cards */}
            <dl className="mt-8 space-y-2.5">
              {emailItems.map((item) => {
                const isCopied = copiedEmail === item.value;
                return (
                  <div
                    key={item.value}
                    className="rounded-xl bg-[#0C0D11] border border-white/[0.08] p-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 hover:border-white/[0.16] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="ds-tile w-9 h-9">
                        <FiMail className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <dt className="ds-label">{item.label}</dt>
                        <dd className="mt-0.5">
                          <a
                            href={`mailto:${item.value}`}
                            className="text-[14.5px] font-medium text-[#F4F5F7] hover:text-[#A5B4FC] transition-colors break-all"
                          >
                            {item.value}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyEmail(item.value)}
                      aria-label={`Copy ${item.label} ${item.value}`}
                      className={`flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-mono font-medium transition-colors min-h-9 cursor-pointer ${
                        isCopied
                          ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                          : 'bg-white/[0.04] border-white/[0.10] text-[#D4D8E3] hover:border-white/[0.24] hover:text-white'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <FiCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <FiCopy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                );
              })}

              <div className="rounded-xl bg-[#0C0D11] border border-white/[0.08] p-3.5 flex items-center gap-3 hover:border-white/[0.16] transition-colors">
                <span className="ds-tile w-9 h-9">
                  <FiPhone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="ds-label">Phone</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="text-[14.5px] font-medium text-[#F4F5F7] hover:text-[#A5B4FC] transition-colors"
                    >
                      {PROFILE.phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="rounded-xl bg-[#0C0D11] border border-white/[0.08] p-3.5 flex items-center gap-3 hover:border-white/[0.16] transition-colors">
                <span className="ds-tile w-9 h-9">
                  <FiMapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="ds-label">Location</dt>
                  <dd className="text-[14.5px] font-medium text-[#F4F5F7] mt-0.5">
                    {PROFILE.location}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 flex items-center gap-1.5">
              {SOCIAL_LINKS.map((item) => {
                const Icon = SOCIAL_ICONS[item.id];
                return (
                  <a
                    key={item.id}
                    id={`contact-social-${item.id}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={`Connect with Adil Hussain on ${item.label}`}
                    className="w-10 h-10 rounded-xl bg-[#0C0D11] border border-white/[0.08] inline-flex items-center justify-center text-[#A1A6B4] hover:text-white hover:border-white/[0.22] hover:bg-[#12141A] transition-colors"
                  >
                    <Icon className="w-[16px] h-[16px]" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </Reveal>

          {/* Right Column — Machined Obsidian Form Card */}
          <Reveal delay={0.05} className="lg:col-span-7">
            <div className="ds-card-flush shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_28px_72px_-28px_rgba(0,0,0,0.95)]">
              <div
                className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#818CF8]/75 to-transparent"
                aria-hidden="true"
              />
              <div className="p-5 sm:p-9">
                <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-[#F4F5F7]">
                  Send a message
                </h3>
                <p className="text-[14.5px] text-[#6C7282] mt-1 mb-7">
                  Fill out the form below and I will respond as soon as possible.
                </p>

                <form
                  ref={formRef}
                  onSubmit={sendEmail}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-fullname-input"
                        className="block mb-1.5 text-sm font-medium text-[#D4D8E3]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-fullname-input"
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className={inputClasses('fullName')}
                        placeholder="Your full name"
                        autoComplete="name"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs font-medium text-rose-400">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone-input"
                        className="block mb-1.5 text-sm font-medium text-[#D4D8E3]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone-input"
                        type="tel"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        className={inputClasses('phoneNumber')}
                        placeholder="+8801711223344"
                        autoComplete="tel"
                      />
                      {errors.phoneNumber && (
                        <p className="mt-1.5 text-xs font-medium text-rose-400">
                          {errors.phoneNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email-input"
                      className="block mb-1.5 text-sm font-medium text-[#D4D8E3]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email-input"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputClasses('email')}
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message-input"
                      className="block mb-1.5 text-sm font-medium text-[#D4D8E3]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message-input"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="5"
                      className={`${inputClasses('message')} resize-y`}
                      placeholder="Write your message here..."
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    id="contact-submit-btn"
                    disabled={isSending}
                    aria-label="Send message"
                    className="ds-btn-primary w-full min-h-12 px-6 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSending ? (
                      <>
                        <svg
                          className="animate-spin h-4 w-4 text-[#060608]"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <FiSend className="w-4 h-4" aria-hidden="true" />
                        Send Message
                      </>
                    )}
                  </button>

                  {isSent && (
                    <div
                      role="status"
                      className="p-3.5 rounded-xl bg-emerald-500/12 border border-emerald-500/30 text-emerald-300 text-sm font-medium flex items-center gap-2"
                    >
                      <FiCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        Message sent successfully. I will get back to you soon.
                      </span>
                    </div>
                  )}

                  {sendError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-rose-500/12 border border-rose-500/30 text-rose-300 text-sm font-medium"
                    >
                      {sendError}
                    </div>
                  )}
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
