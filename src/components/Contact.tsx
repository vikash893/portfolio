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
  AlertCircle
} from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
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
        setResponseMsg(data.message || 'Thank you! Your message has been sent directly to Vikash.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setResponseMsg(data.error || 'Unable to deliver message right now. Please try emailing directly.');
      }
    } catch (err: any) {
      // Fallback if backend server is not running
      setStatus('error');
      setResponseMsg(
        'Flask backend is offline or unreachable. Please reach out directly to vikashbhardwaj430@gmail.com!'
      );
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactCards = [
    {
      icon: Mail,
      title: 'Email Address',
      value: 'vikashbhardwaj430@gmail.com',
      actionText: 'Copy Email',
      actionUrl: 'mailto:vikashbhardwaj430@gmail.com',
      color: 'from-blue-500 to-indigo-500',
      textColor: 'text-indigo-400',
      id: 'email'
    },
    {
      icon: Phone,
      title: 'Phone Number',
      value: '+91 7015283332',
      actionText: 'Copy Phone',
      actionUrl: 'tel:+917015283332',
      color: 'from-emerald-500 to-teal-500',
      textColor: 'text-emerald-400',
      id: 'phone'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Palwal, Haryana, India',
      actionText: 'View Location',
      actionUrl: 'https://maps.google.com/?q=Palwal,Haryana,India',
      color: 'from-orange-500 to-amber-500',
      textColor: 'text-orange-400',
      id: 'location'
    }
  ];

  return (
    <section id="contact" className="py-24 relative bg-slate-950 glow-mesh border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono mb-3">
            <Sparkles size={13} />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400">Touch</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Have a project in mind, an opportunity, or just want to chat about AI/ML & Data Analytics?
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Contact Info & Socials */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              {contactCards.map((card) => {
                const Icon = card.icon;
                const isCopied = copiedField === card.id;

                return (
                  <div
                    key={card.title}
                    className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-slate-700 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} p-[1px]`}>
                        <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                          <Icon size={20} className={card.textColor} />
                        </div>
                      </div>
                      <div>
                        <span className="text-xs text-slate-400 font-mono block">{card.title}</span>
                        <a
                          href={card.actionUrl}
                          className="text-sm sm:text-base font-semibold text-white hover:text-indigo-400 transition-colors"
                        >
                          {card.value}
                        </a>
                      </div>
                    </div>

                    {card.id !== 'location' ? (
                      <button
                        onClick={() => copyToClipboard(card.value, card.id)}
                        className="p-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
                        title={`Copy ${card.title}`}
                      >
                        {isCopied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                      </button>
                    ) : (
                      <a
                        href={card.actionUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
                      >
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Social Connection Cards */}
            <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
              <h4 className="text-base font-bold text-white">Connect Across Platforms</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Feel free to check out my latest code repositories or connect on LinkedIn for career opportunities.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  href="https://github.com/vikash893"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 flex items-center gap-3 text-xs font-semibold text-slate-200 hover:text-white transition-all group"
                >
                  <Github size={18} className="text-indigo-400 group-hover:scale-110 transition-transform" />
                  <span>GitHub Profile</span>
                </a>

                <a
                  href="https://linkedin.com/in/vikash-bhardwaj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 flex items-center gap-3 text-xs font-semibold text-slate-200 hover:text-white transition-all group"
                >
                  <Linkedin size={18} className="text-blue-400 group-hover:scale-110 transition-transform" />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Send a Message</h3>
                  <p className="text-xs text-slate-400">Direct notification sent to Vikash's inbox via Python Flask</p>
                </div>
              </div>

              {status === 'success' ? (
                <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-center space-y-3 animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check size={24} />
                  </div>
                  <h4 className="text-lg font-bold text-white">Message Delivered!</h4>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {responseMsg}
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 hover:text-white transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {status === 'error' && (
                    <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/30 flex items-center gap-3 text-xs text-red-200">
                      <AlertCircle size={18} className="text-red-400 shrink-0" />
                      <span>{responseMsg}</span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-medium text-slate-300">
                        Your Name <span className="text-indigo-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        disabled={status === 'loading'}
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700/80 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm text-white placeholder-slate-500 outline-none transition-all disabled:opacity-50"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-medium text-slate-300">
                        Your Email <span className="text-indigo-400">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        disabled={status === 'loading'}
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700/80 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm text-white placeholder-slate-500 outline-none transition-all disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-medium text-slate-300">
                      Subject / Topic
                    </label>
                    <input
                      type="text"
                      name="subject"
                      disabled={status === 'loading'}
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Data Analytics / ML Project / Collaboration"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700/80 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm text-white placeholder-slate-500 outline-none transition-all disabled:opacity-50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-medium text-slate-300">
                      Message <span className="text-indigo-400">*</span>
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      required
                      disabled={status === 'loading'}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Hi Vikash, I came across your portfolio and would like to discuss..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700/80 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm text-white placeholder-slate-500 outline-none transition-all resize-none disabled:opacity-50"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-semibold text-sm shadow-xl shadow-indigo-600/20 hover:shadow-indigo-600/40 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Send Message (Flask API)</span>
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

export default Contact;