import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Linkedin, Github, Send, CheckCircle2, Download, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setError('Please complete all required fields.');
      return;
    }

    const subject = encodeURIComponent(formData.subject || 'Portfolio Contact');

    const body = encodeURIComponent(`Name: ${formData.name} Email: ${formData.email} Message: ${formData.message}`);

    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;

    // Reset the form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });

    setError(null);
    setSubmitted(true);
  };

  const whatsappNumber = '919724472079';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hi%20Smit,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect!`;

  return (
    <section id='contact' className='py-24 relative z-10'>
      <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16'>
        {/* Section Header */}
        <div className='text-center space-y-4 max-w-3xl mx-auto'>
          <div className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono'>
            <Mail className='w-3.5 h-3.5' />
            <span>Get In Touch</span>
          </div>
          <h2 className='text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight'>
            Let's Build Something{' '}
            <span className='bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent'>
              Exceptional
            </span>
          </h2>
          <p className='text-slate-400 font-light text-base sm:text-lg'>
            Whether you have a high-impact engineering role, freelance project, or collaboration inquiry, feel free to
            drop a message or reach out directly.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 items-start'>
          {/* Left Info Column */}
          <div className='lg:col-span-5 space-y-6'>
            <div className='p-8 rounded-3xl bg-slate-900/90 border border-slate-800 backdrop-blur-xl shadow-2xl space-y-6'>
              <div className='space-y-2'>
                <div className='inline-flex items-center gap-2 text-xs font-mono text-emerald-400 font-semibold'>
                  <span className='w-2 h-2 rounded-full bg-emerald-400 animate-ping' />
                  <span>Availability Status</span>
                </div>
                <h3 className='text-xl font-bold text-slate-100'>
                  Open for Full-Time Frontend & Full-Stack Engineering Roles
                </h3>
                <p className='text-xs text-slate-400 font-light leading-relaxed'>
                  Based in Ahmedabad / Anand, Gujarat, India. Open to remote or on-site opportunities worldwide.
                </p>
              </div>

              <div className='space-y-4 border-t border-slate-800/80 pt-6'>
                {/* Email Direct */}
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className='flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 transition-colors group'
                >
                  <div className='w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0'>
                    <Mail className='w-5 h-5' />
                  </div>
                  <div>
                    <div className='text-[10px] font-mono text-slate-400 uppercase'>Direct Email</div>
                    <div className='text-xs font-mono text-slate-200 group-hover:text-cyan-300 font-bold'>
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                </a>

                {/* Phone Numbers */}
                <div className='flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-950 border border-slate-800'>
                  <div className='w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0'>
                    <Phone className='w-5 h-5' />
                  </div>
                  <div>
                    <div className='text-[10px] font-mono text-slate-400 uppercase'>Phone Contact</div>
                    <div className='text-xs font-mono text-slate-200 font-semibold'>
                      {PERSONAL_INFO.phones.join(' / ')}
                    </div>
                  </div>
                </div>

                {/* WhatsApp Chat Link */}
                <a
                  href={whatsappUrl}
                  target='_blank'
                  rel='noreferrer'
                  className='flex items-center justify-between p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 hover:bg-emerald-900/40 transition-colors group'
                >
                  <div className='flex items-center gap-3.5'>
                    <div className='w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-bold text-lg'>
                      💬
                    </div>
                    <div>
                      <div className='text-[10px] font-mono text-emerald-300 uppercase'>Instant WhatsApp Chat</div>
                      <div className='text-xs font-mono text-emerald-200 font-bold'>Chat with Smit on WhatsApp</div>
                    </div>
                  </div>
                  <ExternalLink className='w-4 h-4 text-emerald-400 group-hover:translate-x-0.5 transition-transform' />
                </a>
              </div>

              {/* Social Links & Resume Button */}
              <div className='pt-4 border-t border-slate-800/80 flex items-center justify-between'>
                <div className='flex items-center gap-3'>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target='_blank'
                    rel='noreferrer'
                    className='p-3 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all'
                    title='LinkedIn Profile'
                  >
                    <Linkedin className='w-5 h-5' />
                  </a>
                  <a
                    href={PERSONAL_INFO.github}
                    target='_blank'
                    rel='noreferrer'
                    className='p-3 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-purple-400 hover:border-purple-500/40 transition-all'
                    title='GitHub Profile'
                  >
                    <Github className='w-5 h-5' />
                  </a>
                </div>

                <button
                  onClick={onOpenResume}
                  className='px-4 py-2.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs font-bold hover:bg-cyan-500/20 transition-colors flex items-center gap-1.5 cursor-pointer'
                >
                  <Download className='w-3.5 h-3.5' /> Resume PDF
                </button>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className='lg:col-span-7'>
            <div className='p-8 rounded-3xl bg-slate-900/90 border border-slate-800 backdrop-blur-xl shadow-2xl relative overflow-hidden'>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className='py-12 text-center space-y-4'
                >
                  <div className='w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto text-2xl'>
                    <CheckCircle2 className='w-10 h-10' />
                  </div>
                  <h3 className='text-2xl font-bold text-slate-100'>Message Delivered!</h3>
                  <p className='text-xs text-slate-300 font-mono max-w-md mx-auto leading-relaxed'>
                    Thank you for reaching out! Smit has received your message and will get back to you shortly at{' '}
                    <strong className='text-cyan-300'>{formData.email}</strong>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className='mt-4 px-6 py-2.5 rounded-xl bg-slate-800 text-slate-200 font-mono text-xs hover:bg-slate-700 transition-colors cursor-pointer'
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className='space-y-5'>
                  <div className='space-y-1'>
                    <h3 className='text-xl font-bold text-slate-100'>Send a Message</h3>
                    <p className='text-xs text-slate-400 font-light'>
                      Fill in the form below and it will send a direct inquiry to Smit Bhavsar.
                    </p>
                  </div>

                  {error && (
                    <div className='p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono'>
                      ⚠️ {error}
                    </div>
                  )}

                  <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                    <div className='space-y-1.5'>
                      <label className='text-xs font-mono text-slate-300'>Your Name *</label>
                      <input
                        type='text'
                        name='name'
                        value={formData.name}
                        onChange={handleChange}
                        placeholder='e.g. Alex Morgan'
                        className='w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs font-mono focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-600'
                        required
                      />
                    </div>

                    <div className='space-y-1.5'>
                      <label className='text-xs font-mono text-slate-300'>Email Address *</label>
                      <input
                        type='email'
                        name='email'
                        value={formData.email}
                        onChange={handleChange}
                        placeholder='e.g. alex@company.com'
                        className='w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs font-mono focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-600'
                        required
                      />
                    </div>
                  </div>

                  <div className='space-y-1.5'>
                    <label className='text-xs font-mono text-slate-300'>Subject</label>
                    <input
                      type='text'
                      name='subject'
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder='e.g. Frontend Engineering Opportunity / Project Discussion'
                      className='w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs font-mono focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-600'
                    />
                  </div>

                  <div className='space-y-1.5'>
                    <label className='text-xs font-mono text-slate-300'>Message *</label>
                    <textarea
                      name='message'
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder='Share details about your project, team, or opportunity...'
                      className='w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs font-mono focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-600 resize-none'
                      required
                    />
                  </div>

                  <button
                    type='submit'
                    disabled={loading}
                    className='w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-bold font-mono text-xs shadow-xl hover:shadow-cyan-500/20 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer'
                  >
                    {loading ? (
                      <>Sending Message...</>
                    ) : (
                      <>
                        <Send className='w-4 h-4' /> Send Direct Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
