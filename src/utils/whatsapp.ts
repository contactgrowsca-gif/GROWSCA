import { CONTACT_INFO } from '../data/siteData';

export function buildWhatsAppUrl(message: string, phone: string = CONTACT_INFO.primaryWhatsApp): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export interface AssessmentPayload {
  businessType: string;
  challenge: string;
  goal: string;
  name: string;
  phone: string;
  businessName: string;
  email?: string;
}

export function formatAssessmentWhatsAppMessage(data: AssessmentPayload): string {
  const lines = [
    'Hello GROWSCA Team, I completed the Growth Assessment on growsca.in.',
    '',
    '*Business Details*',
    `• Name: ${data.name.trim()}`,
    `• Business / Organization: ${data.businessName.trim()}`,
    `• Phone: ${data.phone.trim()}`,
    ...(data.email?.trim() ? [`• Email: ${data.email.trim()}`] : []),
    '',
    '*Assessment Responses*',
    `• Business Category: ${data.businessType}`,
    `• Biggest Challenge: ${data.challenge}`,
    `• Primary Goal: ${data.goal}`,
    '',
    'I would like to discuss a tailored growth strategy for my business.',
  ];
  return lines.join('\n');
}

export interface DirectContactPayload {
  name: string;
  phone: string;
  businessName: string;
  category: string;
  email?: string;
  message: string;
}

export function formatContactWhatsAppMessage(data: DirectContactPayload): string {
  const lines = [
    'Hello GROWSCA Team, I have a new enquiry from growsca.in.',
    '',
    `• Name: ${data.name.trim()}`,
    `• Phone: ${data.phone.trim()}`,
    `• Business / Organization: ${data.businessName.trim()}`,
    `• Business Category: ${data.category}`,
    ...(data.email?.trim() ? [`• Email: ${data.email.trim()}`] : []),
    '',
    `*Requirement:*`,
    data.message.trim() || 'Looking to explore growth strategy & digital solutions.',
  ];
  return lines.join('\n');
}
