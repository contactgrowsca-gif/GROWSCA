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
    <footer className="border-t border-slate-200 bg-slate-50 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <GrowscaLogo heightClass="h-9 sm:h-10" />
            </Link>
            <p className="text-sm font-bold text-gradient">{CONTACT_INFO.tagline}</p>
            <p className="text-sm leading-relaxed text-slate-600 max-w-sm">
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
                className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp Us
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                Email Us
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleAnchor(e, link.href)}
                    className="text-slate-600 hover:text-brand-blue transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900">
              Contact Information
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-700">
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-brand-blue shrink-0 mt-1" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-brand-blue transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-brand-blue shrink-0 mt-1" />
                <div className="flex flex-wrap gap-x-4 gap-y-1 font-medium">
                  <a
                    href={`tel:+91${CONTACT_INFO.primaryPhoneRaw}`}
                    className="hover:text-brand-blue transition-colors"
                  >
                    {CONTACT_INFO.primaryPhoneRaw}
                  </a>
                  <span className="text-slate-300">|</span>
                  <a
                    href={`tel:+91${CONTACT_INFO.secondaryPhoneRaw}`}
                    className="hover:text-brand-blue transition-colors"
                  >
                    {CONTACT_INFO.secondaryPhoneRaw}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-brand-purple shrink-0 mt-1" />
                <div className="space-y-1.5">
                  <p className="text-slate-600 leading-relaxed">{CONTACT_INFO.address}</p>
                  <a
                    href={CONTACT_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:text-brand-violet transition-colors"
                  >
                    Google Maps Directions
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} GROWSCA. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-slate-900 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-slate-900 transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
