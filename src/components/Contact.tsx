import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Globe,
  Copy,
  Check,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import MagneticButton from './ui/MagneticButton';
import Reveal3D from './3d/Reveal3D';

const Contact: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const contactItems = [
    {
      icon: Mail,
      title: 'Email',
      value: 'vikashbhardwaj430@gmail.com',
      actionUrl: 'mailto:vikashbhardwaj430@gmail.com',
      id: 'email',
      copyable: true,
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+91 7015283332',
      actionUrl: 'tel:+917015283332',
      id: 'phone',
      copyable: true,
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Palwal, Haryana, India',
      actionUrl: 'https://maps.google.com/?q=Palwal,Haryana,India',
      id: 'location',
      copyable: false,
    },
  ];

  const socialProfiles = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      handle: 'linkedin.com/in/vikash-bhardwaj',
      url: 'https://www.linkedin.com/in/vikash-bhardwaj/',
      accent: 'text-[#477BFF]',
    },
    {
      icon: Github,
      label: 'GitHub',
      handle: 'github.com/vikash893',
      url: 'https://github.com/vikash893/',
      accent: 'text-[#F4F7FF]',
    },
    {
      icon: Globe,
      label: 'Portfolio',
      handle: 'myportfolio2403.netlify.app',
      url: 'https://myportfolio2403.netlify.app/',
      accent: 'text-[#56D9FF]',
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 relative border-t border-white/[0.06] overflow-hidden"
    >
      {/* Soft ambient glow behind final CTA */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[680px] h-[340px] rounded-full blur-[140px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(71,123,255,0.18) 0%, rgba(32,217,160,0.10) 55%, transparent 80%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          index="08"
          eyebrow="GET IN TOUCH"
          title="Have an idea? Let's build something"
          highlight="extraordinary."
          handwrittenNote="my inbox is always open."
          subtitle="Open to full-stack engineering, AI/ML roles, data analytics opportunities, and impactful software collaborations."
        />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            {contactItems.map((item, idx) => {
              const Icon = item.icon;
              const isCopied = copiedField === item.id;
              return (
                <Reveal3D key={item.id} delay={idx * 65}>
                  <div className="studio-solid-card p-5 sm:p-6 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-[#477BFF]/10 border border-[#477BFF]/25 flex items-center justify-center shrink-0">
                        <Icon size={18} className="text-[#56D9FF]" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#667085] block">
                          {item.title}
                        </span>
                        <a
                          href={item.actionUrl}
                          target={item.id === 'location' ? '_blank' : undefined}
                          rel={item.id === 'location' ? 'noopener noreferrer' : undefined}
                          className="text-sm sm:text-base font-medium text-[#F4F7FF] hover:text-[#56D9FF] transition-colors truncate block mt-0.5"
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>

                    {item.copyable ? (
                      <button
                        type="button"
                        onClick={() => copyToClipboard(item.value, item.id)}
                        className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#A1AABC] hover:text-[#F4F7FF] hover:border-[#477BFF]/50 transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#477BFF]"
                        aria-label={`Copy ${item.title}`}
                        title={`Copy ${item.title}`}
                      >
                        {isCopied ? (
                          <Check size={16} className="text-[#20D9A0]" />
                        ) : (
                          <Copy size={16} />
                        )}
                      </button>
                    ) : (
                      <a
                        href={item.actionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#A1AABC] hover:text-[#F4F7FF] hover:border-[#477BFF]/50 transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#477BFF]"
                        aria-label="Open location on map"
                      >
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </Reveal3D>
              );
            })}
          </div>

          {/* Right Column: Glass Collaboration Spotlight & Direct Links */}
          <div className="lg:col-span-7">
            <Reveal3D direction="right" delay={90} className="h-full">
              <div className="glass-panel rounded-[24px] p-6 sm:p-9 h-full flex flex-col justify-between gap-7 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)]">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#20D9A0]/10 border border-[#20D9A0]/25 text-[11px] font-mono text-[#20D9A0]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#20D9A0]" />
                    <span>Direct Communication</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F4F7FF]">
                    Let&apos;s connect directly.
                  </h3>
                  <p className="text-[15px] text-[#A1AABC] leading-[1.7] max-w-xl">
                    Whether you&apos;re hiring for Data Analytics, AI/ML, or Full-Stack
                    Development — or want to collaborate on scalable products — reach out directly
                    via email or connect on LinkedIn and GitHub.
                  </p>
                </div>

                {/* Social Profile Cards */}
                <div className="grid sm:grid-cols-3 gap-3">
                  {socialProfiles.map((profile) => {
                    const Icon = profile.icon;
                    return (
                      <a
                        key={profile.label}
                        href={profile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 rounded-2xl bg-[#080B12]/70 border border-white/10 hover:border-[#477BFF]/45 hover:bg-[#0D111B] transition-all group flex flex-col justify-between gap-3"
                      >
                        <div className="flex items-center justify-between">
                          <Icon size={18} className={profile.accent} />
                          <ArrowUpRight
                            size={15}
                            className="text-[#667085] group-hover:text-[#F4F7FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                          />
                        </div>
                        <div>
                          <span className="text-xs font-semibold text-[#F4F7FF] block">
                            {profile.label}
                          </span>
                          <span className="text-[11px] font-mono text-[#667085] truncate block mt-0.5">
                            {profile.handle}
                          </span>
                        </div>
                      </a>
                    );
                  })}
                </div>

                {/* Magnetic Primary Email CTA */}
                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <MagneticButton
                    as="a"
                    href="mailto:vikashbhardwaj430@gmail.com?subject=Portfolio%20Inquiry"
                    strength={0.18}
                    className="btn-primary group"
                  >
                    <Mail size={16} />
                    <span>Email Vikash Directly</span>
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </MagneticButton>

                  <a
                    href="https://www.linkedin.com/in/vikash-bhardwaj/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary group"
                  >
                    <Sparkles size={15} className="text-[#56D9FF]" />
                    <span>Message on LinkedIn</span>
                  </a>
                </div>
              </div>
            </Reveal3D>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
