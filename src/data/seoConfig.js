// SEO Metadata Configuration for SINDHU Electricals & Smart Home Solutions

export const DEFAULT_SEO = {
  title: 'Sindhu Electricals & Smart Home Solutions | Wholesale & Retail Electricals in Khammam',
  description:
    'Sindhu Electricals & Smart Home Solutions in Khammam offers ceiling & BLDC fans, LED & decorative lighting, outdoor industrial lights, house wires, power cables, switchgear, and modular switches.',
  keywords:
    'Sindhu Electricals, Khammam electricals, wholesale electrical suppliers, BLDC fans, LED lighting, wires and cables, switchgear, modular switches',
};

export const CATEGORY_SEO = {
  fans: {
    url: '/products/fans',
    title: 'Ceiling Fans, BLDC & Exhaust Fans in Khammam | Sindhu Electricals',
    description:
      'Explore ceiling fans, BLDC fans, exhaust fans, pedestal fans and energy-efficient fans for residential and commercial spaces at Sindhu Electricals.',
    keywords:
      'Ceiling fans, BLDC fans, exhaust fans, pedestal fans, energy-efficient fans, fan dealers in Khammam, wholesale fan suppliers.',
  },
  'led-lighting': {
    url: '/products/led-lighting',
    title: 'LED Lights & Lighting Solutions in Khammam | Sindhu Electricals',
    description:
      'Discover LED bulbs, tube lights, panel lights, downlights, spotlights and energy-efficient lighting solutions for homes, offices and commercial spaces.',
    keywords:
      'LED lights, LED bulbs, panel lights, downlights, tube lights, spotlights, LED lighting dealers, LED wholesale suppliers.',
  },
  'decorative-lighting': {
    url: '/products/decorative-lighting',
    title: 'Decorative Lights & Chandeliers in Khammam | Sindhu Electricals',
    description:
      'Enhance your interiors with chandeliers, pendant lights, wall lights, hanging lights and decorative lighting solutions from Sindhu Electricals.',
    keywords:
      'Decorative lights, chandeliers, pendant lights, hanging lights, wall lights, designer lighting, decorative lighting showroom in Khammam.',
  },
  'outdoor-industrial-lighting': {
    url: '/products/outdoor-industrial-lighting',
    title: 'Outdoor & Industrial LED Lighting | Sindhu Electricals',
    description:
      'Explore street lights, floodlights, high bay lights, garden lights and industrial lighting solutions for commercial, outdoor and industrial applications.',
    keywords:
      'LED street lights, floodlights, high bay lights, industrial lighting, outdoor lighting, garden lights, factory lighting suppliers.',
  },
  wires: {
    url: '/products/wires',
    title: 'Electrical Wires & House Wiring Solutions | Sindhu Electricals',
    description:
      'Explore electrical house wires, flexible wires, flame-retardant wires and copper wiring solutions for residential and commercial electrical installations.',
    keywords:
      'Electrical wires, house wiring wires, copper wires, FR wires, FRLS wires, HRFR wires, electrical wire dealers in Khammam.',
  },
  cables: {
    url: '/products/cables',
    title: 'Power & Industrial Electrical Cables | Sindhu Electricals',
    description:
      'Discover power cables, armoured cables, control cables, flexible cables and electrical cable solutions for commercial and industrial applications.',
    keywords:
      'Electrical cables, power cables, armoured cables, control cables, aluminium cables, copper cables, industrial cable suppliers.',
  },
  'switchgear-protection': {
    url: '/products/switchgear-protection',
    title: 'Electrical Switchgear, MCB & RCCB | Sindhu Electricals',
    description:
      'Explore electrical protection devices, MCBs, MCCBs, RCCBs, RCBOs, distribution boards, contactors and switchgear for electrical installations.',
    keywords:
      'Electrical switchgear, MCB, MCCB, RCCB, RCBO, SPD, distribution boards, contactors, electrical protection devices, switchgear dealers.',
  },
  'switches-electrical-fittings': {
    url: '/products/switches-electrical-fittings',
    title: 'Modular Switches & Electrical Fittings in Khammam',
    description:
      'Discover modular switches, sockets, switch plates, regulators, electrical boxes and electrical fitting accessories for residential and commercial spaces.',
    keywords:
      'Modular switches, electrical switches, sockets, switch plates, fan regulators, electrical fittings, electrical accessories, switch dealers.',
  },
  'home-appliances': {
    url: '/products/home-appliances',
    title: 'Electrical Home Appliances in Khammam | Sindhu Electricals',
    description:
      'Explore electrical home appliances, water heaters, air coolers and everyday electrical appliances for comfortable and convenient living.',
    keywords:
      'Home appliances, electrical appliances, water heaters, geysers, air coolers, home appliance dealers in Khammam.',
  },
};

export function resolveSeoForPath(pathname, search = '') {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);
  const queryCategory = (params.get('category') || '').toLowerCase();

  // Direct /products/<slug> or /categories/<slug>
  const match = clean.match(/^\/(?:products|categories)\/([^/]+)/);
  if (match) {
    const slug = match[1];
    if (slug === 'switches-fittings') return CATEGORY_SEO['switches-electrical-fittings'];
    if (slug === 'wires-cables') return CATEGORY_SEO.wires;
    if (CATEGORY_SEO[slug]) return CATEGORY_SEO[slug];
  }

  if (clean === '/fans' || queryCategory === 'fans') return CATEGORY_SEO.fans;
  if (clean === '/lights' || queryCategory === 'lights') return CATEGORY_SEO['led-lighting'];
  if (clean === '/switch-gears' || queryCategory === 'switch gears') return CATEGORY_SEO['switchgear-protection'];
  if (queryCategory === 'home wires') return CATEGORY_SEO.wires;
  if (queryCategory === 'water heater') return CATEGORY_SEO['home-appliances'];
  if (clean === '/company') {
    return {
      ...DEFAULT_SEO,
      title: 'Company Profile & Business Divisions | Sindhu Electricals',
      description:
        'Explore Sindhu Electricals retail smart home solutions and wholesale power distribution divisions serving Khammam and across India.',
      url: '/company',
    };
  }
  if (clean === '/about') {
    return {
      ...DEFAULT_SEO,
      title: 'About Us | Sindhu Electricals & Smart Home Solutions',
      description:
        'Learn about Sindhu Electricals: our story, vision, mission, customers we serve, and retail & wholesale divisions.',
      url: '/about',
    };
  }
  if (clean === '/cart' || clean === '/rfq') {
    return {
      ...DEFAULT_SEO,
      title: 'Enquiry Cart & Quotation Details | Sindhu Electricals',
      description:
        'Review selected electrical products in your enquiry cart, enter your customer contact details, download the quotation PDF, or send directly via WhatsApp.',
      url: '/cart',
    };
  }
  if (clean.startsWith('/policies')) {
    return {
      ...DEFAULT_SEO,
      title: 'Customer Policies & Business Terms | Sindhu Electricals',
      description:
        'Delivery Policy, Return & Replacement, Warranty, Cancellation, Installation & Service, Terms & Conditions, Privacy, Quotation, Bulk Order, Payment & Credit Policies for Sindhu Electricals.',
      url: clean,
    };
  }

  return { ...DEFAULT_SEO, url: clean };
}
