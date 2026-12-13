import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { GrowscaLogo } from './GrowscaLogo';

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Who We Help', href: '#who-we-help' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const scrollTarget = () => {
      const el = document.getElementById(href.replace('#', ''));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(scrollTarget, 120);
    } else {
      scrollTarget();
    }
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#040407] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <GrowscaLogo heightClass="h-9 sm:h-10" />
            </Link>
            <p className="text-sm font-semibold text-gradient">{CONTACT_INFO.tagline}</p>
            <p className="text-sm leading-relaxed text-zinc-400 max-w-sm">
              A modern business growth and digital strategy agency helping businesses establish
              credibility, attract customers, and scale sustainably.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={buildWhatsAppUrl(
                  'Hello GROWSCA, I visited growsca.in and would like to connect.',
                  CONTACT_INFO.primaryWhatsApp
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp Us
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/10 transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                Email Us
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleAnchor(e, link.href)}
                    className="text-zinc-400 hover:text-brand-cyan transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h3>
            <ul className="space-y-3.5 text-sm text-zinc-300">
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-brand-cyan shrink-0 mt-1" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-brand-cyan transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-brand-cyan shrink-0 mt-1" />
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <a
                    href={`tel:+91${CONTACT_INFO.primaryPhoneRaw}`}
                    className="hover:text-brand-cyan transition-colors"
                  >
                    {CONTACT_INFO.primaryPhoneRaw}
                  </a>
                  <span className="text-zinc-600">|</span>
                  <a
                    href={`tel:+91${CONTACT_INFO.secondaryPhoneRaw}`}
                    className="hover:text-brand-cyan transition-colors"
                  >
                    {CONTACT_INFO.secondaryPhoneRaw}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-brand-purple shrink-0 mt-1" />
                <div className="space-y-1.5">
                  <p className="text-zinc-400 leading-relaxed">{CONTACT_INFO.address}</p>
                  <a
                    href={CONTACT_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-cyan hover:text-white transition-colors"
                  >
                    Google Maps Directions
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>&copy; {new Date().getFullYear()} GROWSCA. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
