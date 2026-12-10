import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  Copy,
  Check,
  Sparkles,
  MessageSquare,
  ArrowUpRight,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import Tilt3DCard from './3d/Tilt3DCard';
import Reveal3D from './3d/Reveal3D';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [responseMsg, setResponseMsg] = useState<string>('');

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('loading');
    setResponseMsg('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setResponseMsg(
          data.message || 'Thank you! Your message has been sent directly to Vikash.'
        );
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setResponseMsg(
          data.error || 'Unable to deliver message right now. Please try emailing directly.'
        );
      }
    } catch {
      setStatus('error');
      setResponseMsg(
        'Flask backend is offline or unreachable. Please reach out directly to vikashbhardwaj430@gmail.com!'
      );
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactCards = [
    {
      icon: Mail,
      title: 'Email Address',
      value: 'vikashbhardwaj430@gmail.com',
      actionText: 'Copy Email',
      actionUrl: 'mailto:vikashbhardwaj430@gmail.com',
      id: 'email',
    },
    {
      icon: Phone,
      title: 'Phone Number',
      value: '+91 7015283332',
      actionText: 'Copy Phone',
      actionUrl: 'tel:+917015283332',
      id: 'phone',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Palwal, Haryana, India',
      actionText: 'View Location',
      actionUrl: 'https://maps.google.com/?q=Palwal,Haryana,India',
      id: 'location',
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 relative bg-white text-[#050505] bg-grid-light border-t border-black/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal3D>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#050505] text-white text-xs font-mono font-semibold mb-3 shadow-md">
              <Sparkles size={12} className="text-emerald-400" />
              <span>LET&apos;S CONNECT</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#050505] tracking-tight">
              Get in{' '}
              <span className="underline decoration-emerald-500 decoration-[3px] underline-offset-8">
                Touch
              </span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-black/60">
              Have a project in mind, an opportunity, or just want to chat about AI/ML &amp; Data Analytics?
            </p>
          </div>
        </Reveal3D>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Direct Contact Info & Socials */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              {contactCards.map((card, idx) => {
                const Icon = card.icon;
                const isCopied = copiedField === card.id;

                return (
                  <Reveal3D key={card.title} delay={idx * 70}>
                    <Tilt3DCard
                      maxTilt={7}
                      scale={1.018}
                      glareTone="dark"
                      className="ivory-card rounded-2xl p-5 border border-black/15 hover:border-black/35 transition-colors flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-4 z-depth-20 min-w-0">
                        <div className="w-12 h-12 rounded-xl bg-[#050505] text-white flex items-center justify-center shrink-0 shadow-md">
                          <Icon size={20} />
                        </div>
                        <div className="min-w-0">
                          <span className="text-xs text-black/50 font-mono block">
                            {card.title}
                          </span>
                          <a
                            href={card.actionUrl}
                            className="text-sm sm:text-base font-bold text-[#050505] hover:underline truncate block"
                          >
                            {card.value}
                          </a>
                        </div>
                      </div>

                      {card.id !== 'location' ? (
                        <button
                          onClick={() => copyToClipboard(card.value, card.id)}
                          className="p-2.5 rounded-xl bg-neutral-100 border border-black/10 text-[#050505] hover:bg-[#050505] hover:text-white transition-all shrink-0 z-depth-20"
                          title={`Copy ${card.title}`}
                        >
                          {isCopied ? (
                            <Check size={16} className="text-emerald-500" />
                          ) : (
                            <Copy size={16} />
                          )}
                        </button>
                      ) : (
                        <a
                          href={card.actionUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2.5 rounded-xl bg-neutral-100 border border-black/10 text-[#050505] hover:bg-[#050505] hover:text-white transition-all shrink-0 z-depth-20"
                        >
                          <ArrowUpRight size={16} />
                        </a>
                      )}
                    </Tilt3DCard>
                  </Reveal3D>
                );
              })}
            </div>

            {/* Social Connection Cards */}
            <Reveal3D delay={230}>
              <Tilt3DCard
                maxTilt={6}
                scale={1.015}
                glareTone="dark"
                className="ivory-card rounded-3xl p-6 border border-black/15 space-y-4"
              >
                <h4 className="text-base font-bold text-[#050505] z-depth-20">
                  Connect Across Platforms
                </h4>
                <p className="text-xs text-black/60 leading-relaxed z-depth-10">
                  Feel free to check out my latest code repositories or connect on LinkedIn for career opportunities.
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2 z-depth-20">
                  <a
                    href="https://github.com/vikash893"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#050505] hover:bg-neutral-800 text-white flex items-center gap-2.5 text-xs font-bold transition-all group shadow-md"
                  >
                    <Github size={17} className="group-hover:scale-110 transition-transform" />
                    <span>GitHub Profile</span>
                  </a>

                  <a
                    href="https://linkedin.com/in/vikash-bhardwaj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-neutral-100 hover:bg-[#050505] border border-black/15 text-[#050505] hover:text-white flex items-center gap-2.5 text-xs font-bold transition-all group"
                  >
                    <Linkedin size={17} className="group-hover:scale-110 transition-transform" />
                    <span>LinkedIn Profile</span>
                  </a>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          </div>

          {/* Right Column: Obsidian Black 3D Interactive Contact Form */}
          <div className="lg:col-span-7">
            <Reveal3D direction="right" delay={100}>
              <Tilt3DCard
                maxTilt={3.5}
                scale={1.006}
                glareTone="white"
                className="obsidian-card rounded-3xl p-6 sm:p-10 text-white border border-black shadow-[0_28px_70px_-16px_rgba(0,0,0,0.45)] relative overflow-hidden"
              >
                <div className="flex items-center gap-3 mb-6 z-depth-20">
                  <div className="p-2.5 rounded-xl bg-white text-[#050505] shadow-md">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Send a Message</h3>
                    <p className="text-xs text-white/60">
                      Direct notification sent to Vikash&apos;s inbox via Python Flask
                    </p>
                  </div>
                </div>

                {status === 'success' ? (
                  <div className="p-8 rounded-2xl bg-white/5 border border-white/20 text-center space-y-3 animate-fadeIn z-depth-20">
                    <div className="w-12 h-12 rounded-full bg-white text-[#050505] flex items-center justify-center mx-auto">
                      <Check size={24} className="text-emerald-600" />
                    </div>
                    <h4 className="text-lg font-bold text-white">Message Delivered!</h4>
                    <p className="text-xs sm:text-sm text-white/80">{responseMsg}</p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-4 px-5 py-2.5 rounded-xl bg-white hover:bg-neutral-200 text-[#050505] text-xs font-bold transition-all"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 z-depth-20">
                    {status === 'error' && (
                      <div className="p-4 rounded-xl bg-white/10 border border-white/25 flex items-center gap-3 text-xs text-white">
                        <AlertCircle size={18} className="text-emerald-400 shrink-0" />
                        <span>{responseMsg}</span>
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-semibold text-white/80">
                          Your Name <span className="text-emerald-400">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          disabled={status === 'loading'}
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className="w-full px-4 py-3 rounded-xl bg-[#0e0e0e] border border-white/15 focus:border-white focus:ring-1 focus:ring-white text-sm text-white placeholder-white/30 outline-none transition-all disabled:opacity-50"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-semibold text-white/80">
                          Your Email <span className="text-emerald-400">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          disabled={status === 'loading'}
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#0e0e0e] border border-white/15 focus:border-white focus:ring-1 focus:ring-white text-sm text-white placeholder-white/30 outline-none transition-all disabled:opacity-50"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-white/80">
                        Subject / Topic
                      </label>
                      <input
                        type="text"
                        name="subject"
                        disabled={status === 'loading'}
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Data Analytics / ML Project / Collaboration"
                        className="w-full px-4 py-3 rounded-xl bg-[#0e0e0e] border border-white/15 focus:border-white focus:ring-1 focus:ring-white text-sm text-white placeholder-white/30 outline-none transition-all disabled:opacity-50"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-white/80">
                        Message <span className="text-emerald-400">*</span>
                      </label>
                      <textarea
                        name="message"
                        rows={5}
                        required
                        disabled={status === 'loading'}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Hi Vikash, I came across your portfolio and would like to discuss..."
                        className="w-full px-4 py-3 rounded-xl bg-[#0e0e0e] border border-white/15 focus:border-white focus:ring-1 focus:ring-white text-sm text-white placeholder-white/30 outline-none transition-all resize-none disabled:opacity-50"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full py-3.5 px-6 rounded-xl bg-white hover:bg-neutral-200 text-[#050505] font-extrabold text-sm shadow-[0_12px_30px_rgba(255,255,255,0.16)] transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <Send size={15} className="text-emerald-600" />
                          <span>Send Message (Flask API)</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </Tilt3DCard>
            </Reveal3D>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
