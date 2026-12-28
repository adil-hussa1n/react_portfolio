import React, { useRef, useState } from 'react';
import emailjs from 'emailjs-com';
import { FaGithub, FaLinkedinIn, FaTwitter, FaFacebookF } from 'react-icons/fa';
import {
  FiCheck,
  FiCopy,
  FiDownload,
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
    `block w-full px-3.5 py-2.5 bg-white border ${
      errors[field]
        ? 'border-rose-500 focus:border-rose-500 focus:ring-2 focus:ring-rose-100'
        : 'border-slate-200 focus:border-[#7C4DE8] focus:ring-2 focus:ring-[#7C4DE8]/15'
    } rounded-xl text-base sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none transition-all duration-150`;

  const emailItems = [
    { label: 'Work Email', value: PROFILE.workEmail },
    { label: 'Personal Email', value: PROFILE.personalEmail },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#FAF9FF] border-t border-slate-200/75 py-14 sm:py-20 lg:py-24 overflow-x-clip"
    >
      {/* Subtle Architectural Grid Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-architectural opacity-60"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column */}
          <Reveal className="lg:col-span-5">
            <p className="ds-pill">Contact</p>
            <h2
              id="contact-heading"
              className="font-display section-title font-extrabold text-[#0F172A] mt-3.5"
            >
              Let&apos;s build something{' '}
              <span className="text-[#7C3AED]">meaningful.</span>
            </h2>
            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.72] text-[#475569]">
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
                download={PROFILE.resumeDownloadName}
                className="ds-btn-outline min-h-11 px-4 text-sm"
              >
                <FiDownload className="w-4 h-4" aria-hidden="true" />
                Resume
              </a>
            </div>

            {/* Elevated Contact Micro-Cards */}
            <dl className="mt-8 space-y-2.5">
              {emailItems.map((item) => {
                const isCopied = copiedEmail === item.value;
                return (
                  <div
                    key={item.value}
                    className="rounded-xl bg-white border border-slate-200/85 p-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.04)] hover:border-[#DDCCFF] transition-colors"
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
                            className="text-[14.5px] font-semibold text-[#0F172A] hover:text-[#6938D6] transition-colors break-all"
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
                      className={`flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors min-h-9 cursor-pointer ${
                        isCopied
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'bg-[#FAF9FF] border-slate-200 text-[#475569] hover:border-[#7C4DE8]/45 hover:text-[#6938D6]'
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

              <div className="rounded-xl bg-white border border-slate-200/85 p-3.5 flex items-center gap-3 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.04)] hover:border-[#DDCCFF] transition-colors">
                <span className="ds-tile w-9 h-9">
                  <FiPhone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="ds-label">Phone</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="text-[14.5px] font-semibold text-[#0F172A] hover:text-[#6938D6] transition-colors"
                    >
                      {PROFILE.phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-slate-200/85 p-3.5 flex items-center gap-3 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.04)] hover:border-[#DDCCFF] transition-colors">
                <span className="ds-tile w-9 h-9">
                  <FiMapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="ds-label">Location</dt>
                  <dd className="text-[14.5px] font-semibold text-[#0F172A] mt-0.5">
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
                    className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 inline-flex items-center justify-center text-[#475569] hover:text-[#7C4DE8] hover:border-[#DDCCFF] hover:bg-[#F7F3FF] transition-colors"
                  >
                    <Icon className="w-[16px] h-[16px]" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </Reveal>

          {/* Right Column — Elevated Form Card with Accent Edge */}
          <Reveal delay={0.05} className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-slate-200/85 overflow-hidden shadow-[0_24px_64px_-28px_rgba(124,77,232,0.18)]">
              <div
                className="h-[3px] w-full bg-gradient-to-r from-[#7C4DE8] via-[#915EFF] to-[#38BDF8]"
                aria-hidden="true"
              />
              <div className="p-5 sm:p-9">
                <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-[#0F172A]">
                  Send a message
                </h3>
                <p className="text-[14.5px] text-[#64748B] mt-1 mb-7">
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
                        className="block mb-1.5 text-sm font-semibold text-[#0F172A]"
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
                        <p className="mt-1.5 text-xs font-medium text-rose-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone-input"
                        className="block mb-1.5 text-sm font-semibold text-[#0F172A]"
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
                        <p className="mt-1.5 text-xs font-medium text-rose-600">
                          {errors.phoneNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email-input"
                      className="block mb-1.5 text-sm font-semibold text-[#0F172A]"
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
                      <p className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message-input"
                      className="block mb-1.5 text-sm font-semibold text-[#0F172A]"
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
                      <p className="mt-1.5 text-xs font-medium text-rose-600">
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
                          className="animate-spin h-4 w-4 text-white"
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
                      className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-sm font-medium flex items-center gap-2"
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
                      className="p-3.5 rounded-xl bg-rose-50 border border-rose-200/80 text-rose-700 text-sm font-medium"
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
