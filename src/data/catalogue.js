import { ORIENT_FAN_PRODUCTS, ORIENT_FAN_FINISHES } from './orientFans';
import { LUKER_LED_PRODUCTS } from './lukerLed';
import { LUKER_DECO_PRODUCTS } from './lukerDeco';
import { SCHNEIDER_SWITCHGEAR_PRODUCTS, SCHNEIDER_SWITCHES_PRODUCTS } from './schneiderData';
import { LAURITZ_KNUDSEN_PRODUCTS } from './lauritzKnudsen';
import { VASURA_WIRES_PRODUCTS } from './vasuraWires';
import { KEI_WIRES_PRODUCTS } from './keiWires';
import { STURLITE_OUTDOOR_PRODUCTS, STURLITE_LED_PRODUCTS } from './sturliteLights';
import { STURLITE_DECORATIVE_PRODUCTS } from './sturliteDecorative';
import {
  GOLDMEDAL_PRODUCTS,
  GOLDMEDAL_SERIES_LIST,
  GOLDMEDAL_SWITCH_TYPES,
  GOLDMEDAL_MODULE_SIZES,
} from './goldmedal';

export const CONTACT_INFO = {
  company: 'SINDHU ELECTRICALS',
  fullCompanyName: 'Sindhu Electricals and Smart Home Solutions',
  tagline: '& SMART HOME SOLUTIONS',
  phone1: '+91 7386669513',
  whatsapp: '+91 7386014400',
  email: 'sindhuelectricals.5@gmail.com',
  address:
    '5-19/1, ANASURYA COMPLEX, WARANGAL X ROAD, near Central Bank, Khammam, Telangana 507003',
  shortLocation: 'Warangal X Road, Khammam, Telangana 507003',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=5-19%2F1%2C+Anasurya+Complex%2C+Warangal+X+Road%2C+near+Central+Bank%2C+Khammam%2C+Telangana+507003',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=5-19%2F1%2C+Anasurya+Complex%2C+Warangal+X+Road%2C+near+Central+Bank%2C+Khammam%2C+Telangana+507003&output=embed',
  freeDeliveryRadiusKm: 100,
  deliveryRuleSummary:
    'Free delivery within 100 km range from our Khammam showroom. After 100 km, free delivery is not available (standard transport charges apply).',
  hours: 'Mon – Sat: 9:30 AM – 8:30 PM',
};

const SUB_IMAGE_MAP = {
  // LED Lighting (LUKER USA PDF)
  'led-panel-lights': '/images/led/p03_f1.webp',
  'downlights': '/images/led/p05_2.webp',
  'cob-lights': '/images/led/p07_1.webp',
  'spot-lights': '/images/led/p09_1.webp',
  'track-lights': '/images/led/p09_3.webp',
  'cabinet-lights': '/images/led/p19_3.webp',
  'magnetic-lights': '/images/led/p10_2.webp',
  'led-bulbs': '/images/led/p01_f1.webp',
  'smart-led-bulbs': '/images/led/p01_1.webp',
  'rechargeable-bulbs': '/images/led/p02_4.webp',
  'led-tube-lights': '/images/led/p02_f2.webp',
  'led-battens': '/images/led/p01_f2.webp',
  'strip-lights': '/images/led/p12_1.webp',
  'rope-lights': '/images/led/p12_2.webp',
  'profile-lights': '/images/led/p17_1.webp',

  // Decorative Lighting (LUKER PDF)
  'chandeliers': '/images/deco/p06_1.webp',
  'pendant-lights': '/images/deco/p08_1.webp',
  'hanging-lights': '/images/deco/p07_1.webp',
  'crystal-lights': '/images/deco/p06_4.webp',
  'vintage-lights': '/images/deco/p05_4.webp',
  'festival-lights': '/images/deco/p07_2.webp',
  'wall-lights': '/images/deco/p03_2.webp',
  'ceiling-lights': '/images/deco/p07_1.webp',
  'table-lamps': '/images/deco/p03_3.webp',
  'floor-lamps': '/images/deco/p06_1.webp',
  'mirror-lights': '/images/deco/p01_1.webp',
  'picture-lights': '/images/deco/p02_f2.webp',

  // Outdoor & Industrial Lighting (LUKER USA PDF)
  'street-lights': '/images/led/p13_1.webp',
  'floodlights': '/images/led/p13_3.webp',
  'high-bay-lights': '/images/led/p15_2.webp',
  'low-bay-lights': '/images/led/p15_3.webp',
  'stadium-lights': '/images/led/p20_5.webp',
  'solar-street-lights': '/images/led/p16_3.webp',
  'solar-flood-lights': '/images/led/p16_3.webp',
  'gate-lights': '/images/led/p15_4.webp',
  'garden-lights': '/images/led/p15_5.webp',
  'bollard-lights': '/images/cat-outdoor.webp',
  'bulkhead-lights': '/images/cat-outdoor.webp',
  'flameproof-lights': '/images/cat-outdoor.webp',

  // Wires & Cables (Vasura + KEI)
  'fr-wires': '/images/kei/homecab-90m.webp',
  'frls-wires': '/images/kei/conflame-45m.webp',
  'hffr-wires': '/images/kei/banfire-90m.webp',
  'house-wires': '/images/vasura/fr-blue.webp',
  'single-core-wires': '/images/vasura/fr-yellow.webp',
  'multi-core-wires': '/images/vasura/multicore-flexible.webp',
  'power-cables': '/images/vasura/wptc-cable.webp',
  'armoured-power-cables': '/images/cat-cables.webp',
  'lt-power-cables': '/images/cat-cables.webp',
  'ht-power-cables': '/images/cat-cables.webp',
  'xlpe-cables': '/images/cat-cables.webp',
  'submersible-cables': '/images/vasura/submersible-flat.webp',
  'solar-cables': '/images/cat-cables.webp',
  'welding-cables': '/images/cat-cables.webp',
  'fire-survival-cables': '/images/cat-cables.webp',
  'control-cables': '/images/cat-cables-2.webp',
  'instrumentation-cables': '/images/cat-cables-2.webp',
  'coaxial-cables': '/images/cat-cables-2.webp',
  'lan-ethernet-cables': '/images/cat-cables-2.webp',
  'telephone-cables': '/images/cat-cables-2.webp',
  'fibre-optic-cables': '/images/cat-cables-2.webp',

  // Switchgear & Protection (Schneider Electric Easy9)
  'mcb': '/images/schneider_sg/p01_1.webp',
  'mccb': '/images/schneider_sg/p08_3.webp',
  'rccb': '/images/schneider_sg/p02_1.webp',
  'isolators': '/images/schneider_sg/p02_3.webp',
  'surge-protection-devices': '/images/schneider_sg/p03_1.webp',
  'relays': '/images/schneider_sg/p04_1.webp',
  'distribution-boards': '/images/schneider_sg/p06_1.webp',
  'changeover-switches': '/images/schneider_sg/p07_1.webp',
  'industrial-panels': '/images/schneider_sg/p08_3.webp',

  // Switches & Electrical Fittings (Schneider Electric + Goldmedal Curve & Air)
  'modular-switches': '/images/goldmedal/curve-101001.webp',
  'smart-switches': '/images/schneider_sw/p45_1.webp',
  'switch-plates': '/images/goldmedal/curve-bella-30201.webp',
  'fan-regulators': '/images/goldmedal/curve-102049.webp',
  'light-dimmers': '/images/goldmedal/curve-102046.webp',
  'dimmers': '/images/schneider_sw/p46_1.webp',
  'sockets': '/images/goldmedal/curve-102041.webp',
  'usb-sockets': '/images/goldmedal/curve-102170.webp',
  'power-sockets': '/images/schneider_sw/p03_1.webp',
  'junction-boxes': '/images/schneider_sw/p40_1.webp',
};

const SUB_CATEGORY_IMAGE_LOOKUP = {};

export const getSubImage = (subId) =>
  SUB_IMAGE_MAP[subId] || SUB_CATEGORY_IMAGE_LOOKUP[subId] || '/images/cat-led.webp';

const RAW_CATEGORIES = [
  {
    id: 'fans',
    name: 'Fans',
    shortName: 'Fans',
    image: '/images/fans/p07_1.webp',
    description: 'Orient Electric Aero Series, Energy Efficient BLDC, Vintage, Decorative, Classic, TPW, Exhaust & Industrial Fans.',
    specsCollect: 'Sweep (mm), Air Delivery (CMM), RPM, Power (W), Motor Tech, Control, Finish, Warranty',
    subcategories: [
      { id: 'aero-series', name: 'Aero Series', desc: 'Aerodynamic BLDC & whisper-quiet ceiling fans', image: '/images/fans/p01_1.webp' },
      { id: 'energy-efficient-bldc', name: 'Energy Efficient BLDC Fans', desc: 'Up to 50% energy saving across 120V–280V', image: '/images/fans/p01_2.webp' },
      { id: 'vintage-fans', name: 'Vintage Fans', desc: 'Wooden blades, glass shades & electroplated finishes', image: '/images/fans/p01_3.webp' },
      { id: 'decorative-fans', name: 'Decorative Fans', desc: 'Bold designs, anti-dust & wide-blade high-speed fans', image: '/images/fans/p01_6.webp' },
      { id: 'classic-fans', name: 'Classic Fans', desc: 'Time-tested high-speed & 100% copper motor fans', image: '/images/fans/p01_7.webp' },
      { id: 'tpw-fans', name: 'TPW Fans', desc: 'Table, Pedestal & Wall fans for versatile cooling', image: '/images/fans/p01_4.webp' },
      { id: 'exhaust-fans', name: 'Exhaust Fans', desc: 'Ventilation & stale indoor air extraction', image: '/images/fans/p01_5.webp' },
      { id: 'industrial-fans', name: 'Industrial Fans', desc: 'Heavy-duty industrial air circulators', image: '/images/fans/p01_4.webp' },
    ],
  },
  {
    id: 'led-lighting',
    name: 'LED Lighting',
    shortName: 'LED Lighting',
    image: '/images/cat-led.webp',
    description: 'Energy-efficient and durable lighting solutions for every space.',
    specsCollect: 'Wattage, lumens, CCT, voltage, beam angle, mounting, lifespan',
    subcategories: [
      { id: 'led-bulbs', name: 'LED Bulbs', desc: 'General indoor illumination', image: '/images/cat-led.webp' },
      { id: 'smart-led-bulbs', name: 'Smart LED Bulbs', desc: 'Connected lighting controls', image: '/images/cat-led.webp' },
      { id: 'rechargeable-bulbs', name: 'Rechargeable Bulbs', desc: 'Backup lighting during outages', image: '/images/cat-led.webp' },
      { id: 'led-tube-lights', name: 'LED Tube Lights', desc: 'Linear room illumination', image: '/images/cat-led.webp' },
      { id: 'led-battens', name: 'LED Battens', desc: 'Integrated linear fixture', image: '/images/cat-led.webp' },
      { id: 'led-panel-lights', name: 'Panel Lights', desc: 'Uniform area lighting', image: '/images/cat-led.webp' },
      { id: 'downlights', name: 'Downlights', desc: 'Focused ceiling illumination', image: '/images/cat-led.webp' },
      { id: 'cob-lights', name: 'COB Lights', desc: 'Compact high-intensity light source', image: '/images/cat-led.webp' },
      { id: 'spot-lights', name: 'Spotlights', desc: 'Accent lighting', image: '/images/cat-led.webp' },
      { id: 'track-lights', name: 'Track Lights', desc: 'Adjustable rail-mounted lighting', image: '/images/cat-led.webp' },
      { id: 'strip-lights', name: 'Strip Lights', desc: 'Flexible accent lighting', image: '/images/cat-led.webp' },
      { id: 'rope-lights', name: 'Rope Lights', desc: 'Decorative flexible lighting', image: '/images/cat-led.webp' },
      { id: 'profile-lights', name: 'Profile Lights', desc: 'Linear architectural lighting', image: '/images/cat-led.webp' },
      { id: 'cabinet-lights', name: 'Cabinet Lights', desc: 'Task lighting under cabinets', image: '/images/cat-led.webp' },
      { id: 'magnetic-lights', name: 'Magnetic Lights', desc: 'Repositionable magnetic track fixtures', image: '/images/cat-led.webp' },
    ],
  },
  {
    id: 'decorative-lighting',
    name: 'Decorative Lighting',
    shortName: 'Decorative Lighting',
    image: '/images/cat-decorative.webp',
    description: 'Chandeliers, pendant lights, wall sconces, lamps, and architectural accent fixtures.',
    specsCollect: 'Material, finish, dimensions, bulb type, wattage, mounting',
    subcategories: [
      { id: 'chandeliers', name: 'Chandeliers', desc: 'Statement ceiling fixture', image: '/images/cat-decorative.webp' },
      { id: 'pendant-lights', name: 'Pendant Lights', desc: 'Suspended focused lighting', image: '/images/cat-decorative.webp' },
      { id: 'hanging-lights', name: 'Hanging Lights', desc: 'Decorative suspended fixtures', image: '/images/cat-decorative.webp' },
      { id: 'wall-lights', name: 'Wall Lights', desc: 'Ambient wall illumination', image: '/images/cat-decorative.webp' },
      { id: 'ceiling-lights', name: 'Ceiling Lights', desc: 'Decorative overhead lighting', image: '/images/cat-decorative.webp' },
      { id: 'crystal-lights', name: 'Crystal Lights', desc: 'Crystal accent illumination', image: '/images/cat-decorative.webp' },
      { id: 'table-lamps', name: 'Table Lamps', desc: 'Portable tabletop lighting', image: '/images/cat-decorative.webp' },
      { id: 'floor-lamps', name: 'Floor Lamps', desc: 'Freestanding ambient lighting', image: '/images/cat-decorative.webp' },
      { id: 'mirror-lights', name: 'Mirror Lights', desc: 'Mirror task illumination', image: '/images/cat-decorative.webp' },
      { id: 'picture-lights', name: 'Picture Lights', desc: 'Artwork accent lighting', image: '/images/cat-decorative.webp' },
      { id: 'vintage-lights', name: 'Vintage Lights', desc: 'Classic-inspired styling', image: '/images/cat-decorative.webp' },
      { id: 'festival-lights', name: 'Festival Lights', desc: 'Seasonal decorative illumination', image: '/images/cat-decorative.webp' },
    ],
  },
  {
    id: 'outdoor-industrial-lighting',
    name: 'Outdoor & Industrial Lighting',
    shortName: 'Outdoor & Industrial',
    image: '/images/cat-outdoor.webp',
    description: 'Weatherproof IP65/IP66 street lights, floodlights, solar fixtures, and high-bay luminaires.',
    specsCollect: 'Watts, lumens, IP/IK rating, beam angle, voltage, mounting, certification',
    subcategories: [
      { id: 'street-lights', name: 'Street Lights', desc: 'Road and pathway illumination', image: '/images/cat-outdoor.webp' },
      { id: 'floodlights', name: 'Flood Lights', desc: 'Broad-area illumination', image: '/images/cat-outdoor.webp' },
      { id: 'highbay-lights', name: 'High Bay Lights', desc: 'High-ceiling industrial spaces', image: '/images/cat-outdoor.webp' },
      { id: 'lowbay-lights', name: 'Low Bay Lights', desc: 'Lower-ceiling workspaces', image: '/images/cat-outdoor.webp' },
      { id: 'industrial-lights', name: 'Industrial Lights', desc: 'Factory and workshop lighting', image: '/images/cat-outdoor.webp' },
      { id: 'stadium-lights', name: 'Stadium Lights', desc: 'Sports-area illumination', image: '/images/cat-outdoor.webp' },
      { id: 'garden-lights', name: 'Garden Lights', desc: 'Landscape accents', image: '/images/cat-outdoor.webp' },
      { id: 'gate-lights', name: 'Gate Lights', desc: 'Entrance illumination', image: '/images/cat-outdoor.webp' },
      { id: 'bollard-lights', name: 'Bollard Lights', desc: 'Low-level pathway lighting', image: '/images/cat-outdoor.webp' },
      { id: 'solar-street-lights', name: 'Solar Street Lights', desc: 'Solar-powered road lighting', image: '/images/cat-outdoor.webp' },
      { id: 'solar-flood-lights', name: 'Solar Flood Lights', desc: 'Solar-powered area lighting', image: '/images/cat-outdoor.webp' },
      { id: 'flameproof-lights', name: 'Flameproof Lights', desc: 'Hazardous-area lighting when certified', image: '/images/cat-outdoor.webp' },
    ],
  },
  {
    id: 'wires-cables',
    name: 'Wires & Cables',
    shortName: 'Wires & Cables',
    image: '/images/cat-wires.webp',
    description: 'FR, FRLS, HFFR copper house wires, submersible flat cables, multicore flexible cables, WPTC, LT/HT armoured power and control cables.',
    specsCollect: 'Conductor, core count, cross-section, insulation, armour, voltage grade, coil length, standards',
    subcategories: [
      { id: 'fr-wires', name: 'FR Single-Core Wires', desc: '1100V bright annealed copper IS-694', image: '/images/vasura/fr-red.webp' },
      { id: 'house-wires', name: 'House Wires', desc: 'Building wiring', image: '/images/vasura/fr-blue.webp' },
      { id: 'single-core-wires', name: 'Single-Core Wires', desc: 'Single conductor wiring', image: '/images/vasura/fr-yellow.webp' },
      { id: 'multi-core-wires', name: 'Multicore Flexible Cables', desc: '2C / 3C / 4C flexible round cables', image: '/images/vasura/multicore-flexible.webp' },
      { id: 'submersible-cables', name: 'Submersible Flat Cables', desc: '3-core borewell & pump flat cables', image: '/images/vasura/submersible-flat.webp' },
      { id: 'power-cables', name: 'WPTC & Power Cables', desc: 'Weatherproof service & power transmission', image: '/images/vasura/wptc-cable.webp' },
      { id: 'copper-wires', name: 'Copper Wires', desc: 'Copper conductor wiring', image: '/images/cat-wires.webp' },
      { id: 'aluminium-wires', name: 'Aluminium Wires', desc: 'Aluminium conductor wiring', image: '/images/cat-wires.webp' },
      { id: 'flexible-wires', name: 'Flexible Wires', desc: 'Stranded flexible connections', image: '/images/cat-wires.webp' },
      { id: 'frls-wires', name: 'FRLS Wires', desc: 'Flame-retardant low-smoke insulation', image: '/images/cat-wires.webp' },
      { id: 'hffr-wires', name: 'HFFR Wires', desc: 'Halogen-free flame-retardant insulation', image: '/images/cat-wires.webp' },
      { id: 'earthing-wires', name: 'Earthing Wires', desc: 'Protective grounding connections', image: '/images/cat-wires.webp' },
      { id: 'control-cables', name: 'Control Cables', desc: 'Equipment control signals', image: '/images/cat-cables.webp' },
      { id: 'armoured-power-cables', name: 'Armoured Cables', desc: 'Mechanical protection layer', image: '/images/cat-cables.webp' },
      { id: 'lt-cables', name: 'LT Cables', desc: 'Low-voltage distribution', image: '/images/cat-cables.webp' },
      { id: 'ht-cables', name: 'HT Cables', desc: 'High-voltage distribution', image: '/images/cat-cables.webp' },
      { id: 'xlpe-cables', name: 'XLPE Cables', desc: 'Cross-linked polyethylene insulation', image: '/images/cat-cables.webp' },
      { id: 'solar-cables', name: 'Solar Cables', desc: 'Photovoltaic DC connections', image: '/images/cat-cables.webp' },
      { id: 'lan-cables', name: 'LAN Cables', desc: 'Network data connections', image: '/images/cat-cables.webp' },
      { id: 'coaxial-cables', name: 'Coaxial Cables', desc: 'Shielded RF signal transmission', image: '/images/cat-cables.webp' },
      { id: 'fibre-optic-cables', name: 'Fibre Optic Cables', desc: 'Optical data transmission', image: '/images/cat-cables.webp' },
      { id: 'instrumentation-cables', name: 'Instrumentation Cables', desc: 'Measurement and control signals', image: '/images/cat-cables.webp' },
      { id: 'welding-cables', name: 'Welding Cables', desc: 'Welding power connections', image: '/images/cat-cables.webp' },
      { id: 'fire-survival-cables', name: 'Fire Survival Cables', desc: 'Circuit integrity under specified fire tests', image: '/images/cat-cables.webp' },
    ],
  },
  {
    id: 'switchgear-protection',
    name: 'Switchgear & Protection',
    shortName: 'Switchgear',
    image: '/images/cat-switchgear.webp',
    description: 'MCBs, MCCBs, RCCBs, ACBs, distribution boards, contactors, and control panels.',
    specsCollect: 'Rated current, voltage, poles, breaking capacity, mounting, standards',
    subcategories: [
      { id: 'mcb', name: 'MCB', desc: 'Overload and short-circuit protection', image: '/images/cat-switchgear.webp' },
      { id: 'mccb', name: 'MCCB', desc: 'Higher-capacity circuit protection', image: '/images/cat-switchgear.webp' },
      { id: 'rccb', name: 'RCCB', desc: 'Residual current protection', image: '/images/cat-switchgear.webp' },
      { id: 'rcbo', name: 'RCBO', desc: 'Combined residual and overcurrent protection', image: '/images/cat-switchgear.webp' },
      { id: 'acb', name: 'ACB', desc: 'Air circuit interruption', image: '/images/cat-switchgear.webp' },
      { id: 'vcb', name: 'VCB', desc: 'Vacuum circuit interruption', image: '/images/cat-switchgear.webp' },
      { id: 'isolators', name: 'Isolators', desc: 'Circuit isolation', image: '/images/cat-switchgear.webp' },
      { id: 'fuses', name: 'Fuses', desc: 'Overcurrent protection by fusible element', image: '/images/cat-switchgear.webp' },
      { id: 'surge-protectors', name: 'Surge Protectors', desc: 'Transient surge protection', image: '/images/cat-switchgear.webp' },
      { id: 'distribution-boards', name: 'Distribution Boards', desc: 'Circuit distribution and organization', image: '/images/cat-switchgear.webp' },
      { id: 'contactors', name: 'Contactors', desc: 'Electrically operated switching', image: '/images/cat-switchgear.webp' },
      { id: 'overload-relays', name: 'Overload Relays', desc: 'Motor overload protection', image: '/images/cat-switchgear.webp' },
      { id: 'motor-starters', name: 'Motor Starters', desc: 'Motor starting and control', image: '/images/cat-switchgear.webp' },
      { id: 'changeover-switches', name: 'Changeover Switches', desc: 'Selection between power sources', image: '/images/cat-switchgear.webp' },
      { id: 'control-panels', name: 'Control Panels', desc: 'Central equipment control', image: '/images/cat-switchgear.webp' },
    ],
  },
  {
    id: 'switches-fittings',
    name: 'Switches & Electrical Fittings',
    shortName: 'Switches & Fittings',
    image: '/images/modular-switch.webp',
    description: 'Modular switches, sockets, USB outlets, conduit pipes, cable accessories, and fittings.',
    specsCollect: 'Material, colour, current, voltage, module size, dimensions, mounting',
    subcategories: [
      { id: 'modular-switches', name: 'Modular Switches', desc: 'Modular wall switching', image: '/images/cat-switches.svg' },
      { id: 'non-modular-switches', name: 'Non-Modular Switches', desc: 'Traditional wall switching', image: '/images/cat-switches.svg' },
      { id: 'smart-switches', name: 'Smart Switches', desc: 'Connected switching', image: '/images/cat-switches.svg' },
      { id: 'fan-regulators', name: 'Fan Regulators', desc: 'Fan speed adjustment', image: '/images/cat-switches.svg' },
      { id: 'light-dimmers', name: 'Light Dimmers', desc: 'Compatible light intensity control', image: '/images/cat-switches.svg' },
      { id: 'sockets', name: 'Sockets', desc: 'Electrical plug connection', image: '/images/cat-switches.svg' },
      { id: 'usb-sockets', name: 'USB Sockets', desc: 'USB device charging', image: '/images/cat-switches.svg' },
      { id: 'switch-plates', name: 'Switch Plates', desc: 'Decorative module mounting', image: '/images/cat-switches.svg' },
      { id: 'plug-tops', name: 'Plug Tops', desc: 'Appliance plug connection', image: '/images/cat-switches.svg' },
      { id: 'extension-boards', name: 'Extension Boards', desc: 'Multiple outlet access', image: '/images/cat-switches.svg' },
      { id: 'conduit-pipes', name: 'Conduit Pipes', desc: 'Wiring routing and protection', image: '/images/cat-switches.svg' },
      { id: 'junction-boxes', name: 'Junction Boxes', desc: 'Enclosed wiring connections', image: '/images/cat-switches.svg' },
      { id: 'bulb-holders', name: 'Bulb Holders', desc: 'Lamp mounting and connection', image: '/images/cat-switches.svg' },
      { id: 'cable-glands', name: 'Cable Glands', desc: 'Cable entry and retention', image: '/images/cat-switches.svg' },
      { id: 'cable-lugs', name: 'Cable Lugs', desc: 'Conductor termination', image: '/images/cat-switches.svg' },
      { id: 'insulation-tapes', name: 'Insulation Tapes', desc: 'Electrical insulation wrapping', image: '/images/cat-switches.svg' },
      { id: 'cable-ties', name: 'Cable Ties', desc: 'Cable bundling', image: '/images/cat-switches.svg' },
      { id: 'doorbells', name: 'Doorbells', desc: 'Entrance audible notification', image: '/images/cat-switches.svg' },
    ],
  },
  {
    id: 'home-appliances',
    name: 'Home Appliances',
    shortName: 'Home Appliances',
    image: '/images/cat-appliances.webp',
    description: 'Water heaters, air coolers, air conditioners, kitchen appliances, and voltage stabilizers.',
    specsCollect: 'Capacity, wattage, voltage, dimensions, features, energy rating, warranty',
    subcategories: [
      { id: 'instant-water-heaters', name: 'Instant Water Heaters', desc: 'On-demand water heating', image: '/images/cat-appliances.webp' },
      { id: 'storage-water-heaters', name: 'Storage Water Heaters', desc: 'Stored hot water supply', image: '/images/cat-appliances.webp' },
      { id: 'immersion-rods', name: 'Immersion Rods', desc: 'Immersion water heating', image: '/images/cat-appliances.webp' },
      { id: 'air-coolers', name: 'Air Coolers', desc: 'Evaporative air cooling', image: '/images/cat-appliances.webp' },
      { id: 'air-conditioners', name: 'Air Conditioners', desc: 'Indoor temperature control', image: '/images/cat-appliances.webp' },
      { id: 'room-heaters', name: 'Room Heaters', desc: 'Indoor space heating', image: '/images/cat-appliances.webp' },
      { id: 'air-purifiers', name: 'Air Purifiers', desc: 'Air filtration', image: '/images/cat-appliances.webp' },
      { id: 'mixer-grinders', name: 'Mixer Grinders', desc: 'Kitchen mixing and grinding', image: '/images/cat-appliances.webp' },
      { id: 'juicers', name: 'Juicers', desc: 'Fruit juice extraction', image: '/images/cat-appliances.webp' },
      { id: 'wet-grinders', name: 'Wet Grinders', desc: 'Wet ingredient grinding', image: '/images/cat-appliances.webp' },
      { id: 'electric-kettles', name: 'Electric Kettles', desc: 'Water boiling', image: '/images/cat-appliances.webp' },
      { id: 'induction-cooktops', name: 'Induction Cooktops', desc: 'Induction-compatible cooking', image: '/images/cat-appliances.webp' },
      { id: 'rice-cookers', name: 'Rice Cookers', desc: 'Automatic rice cooking', image: '/images/cat-appliances.webp' },
      { id: 'toasters', name: 'Toasters', desc: 'Bread toasting', image: '/images/cat-appliances.webp' },
      { id: 'air-fryers', name: 'Air Fryers', desc: 'Hot-air cooking', image: '/images/cat-appliances.webp' },
      { id: 'electric-irons', name: 'Electric Irons', desc: 'Garment pressing', image: '/images/cat-appliances.webp' },
      { id: 'vacuum-cleaners', name: 'Vacuum Cleaners', desc: 'Dust and debris removal', image: '/images/cat-appliances.webp' },
      { id: 'voltage-stabilizers', name: 'Voltage Stabilizers', desc: 'Voltage regulation', image: '/images/cat-appliances.webp' },
    ],
  },
];

RAW_CATEGORIES.forEach((cat) => {
  cat.subcategories.forEach((sub) => {
    if (!SUB_IMAGE_MAP[sub.id]) {
      SUB_CATEGORY_IMAGE_LOOKUP[sub.id] = sub.image || cat.image;
    }
  });
});

export const CATEGORIES = RAW_CATEGORIES.map((cat) => ({
  ...cat,
  subcategories: cat.subcategories.map((sub) => ({
    ...sub,
    image: getSubImage(sub.id),
  })),
}));

export function findCategoryById(id) {
  if (!id) return null;
  if (id === 'wires' || id === 'cables' || id === 'wires-cables') {
    return CATEGORIES.find((c) => c.id === 'wires-cables') || null;
  }
  return CATEGORIES.find((c) => c.id === id) || null;
}

export function productMatchesCategory(prod, catId) {
  if (!prod || !catId) return false;
  if (catId === 'wires-cables') {
    return prod.categoryId === 'wires' || prod.categoryId === 'cables' || prod.categoryId === 'wires-cables';
  }
  return prod.categoryId === catId;
}

export const BRANDS = [
  { id: 'orient', name: 'Orient Electric', code: 'ORI', logo: '/images/brands/orient.webp', accent: '#E85A1B', tagline: 'Aero Series, BLDC Pro, Vintage, Decorative & Classic Fans', description: 'Aerodynamic BLDC, IoT voice-enabled, vintage, decorative, classic, TPW, exhaust, and industrial fans.', categories: ['fans'] },
  { id: 'schneider', name: 'Schneider Electric', code: 'SCH', logo: '/images/brands/schneider.webp', accent: '#16A34A', tagline: 'Industrial Switchgear, MCBs & Modular Ranges', description: 'Precision energy management and circuit protection.', categories: ['switchgear-protection', 'switches-fittings'] },
  { id: 'goldmedal', name: 'Goldmedal', code: 'GM', logo: '/images/brands/goldmedal.webp', accent: '#DC2626', tagline: 'Curve & Air Modular Switches, Sockets, USB Chargers & Cover Plates', description: 'Goldmedal Curve & Air range: modular switches (Aero, Arc, Aura, Artio, Arcos), power & USB fast-charging sockets, rotary fan regulators, dimmers, and cover plates (Bella, Cristallo, Quorra, Grazia, Glassio, Wega, A3, A5, A6 Wooden, A7).', categories: ['switches-fittings'] },
  { id: 'lauritz-knudsen', name: 'Lauritz Knudsen', code: 'LK', logo: '/images/brands/lauritz-knudsen.webp', accent: '#00569C', tagline: 'Tripper MCBs, Tripbox NXT DBs, DY MCCBs & Modular Ranges', description: 'Lauritz Knudsen Electrical & Automation (formerly L&T Switchgear) circuit protection, distribution boards, and wiring accessories.', categories: ['switchgear-protection', 'switches-fittings'] },
  { id: 'luker', name: 'LUKER', code: 'LUK', logo: '/images/brands/luker.webp', accent: '#0F4C81', tagline: 'Commercial, Decorative & Architectural LED Lighting', description: 'Complete range of LED Bulbs, Lumos Tubes, Iris/Elegant Panels, Corvus COBs, Fuoco Track, Strada Street, Alcor Flood, Avior High Bay & Soltero Solar Lights.', categories: ['led-lighting', 'decorative-lighting', 'outdoor-industrial-lighting'] },
  { id: 'sturlite', name: 'Sturlite', code: 'STU', logo: '/images/brands/sturlite.webp', accent: '#1E293B', tagline: 'LED, Decorative, Architectural, Flood, Street & Solar Lighting', description: 'August 2026 Sturlite range of LED Bulbs, Battens, Decorative COB & Track Lights, Profile/Rope/Strip Lights, Magnetic Track, Wall & Gate Lights, Solar Lights, Floodlights, Street Lights & High Bay.', categories: ['led-lighting', 'decorative-lighting', 'outdoor-industrial-lighting'] },
  { id: 'vasura', name: 'Vasura', code: 'VAS', logo: '/images/brands/vasura.webp', accent: '#005A8D', tagline: 'FR Single-Core Wires, Submersible Flat, Multicore Flexible & WPTC Cables', description: 'IS-694:1990 bright annealed electrolytic bare copper FR wires, submersible flat cables, multicore flexible cables, and WPTC service cables.', categories: ['wires-cables'] },
  { id: 'kei', name: 'KEI Wires & Cables', code: 'KEI', logo: '/images/brands/kei.webp', accent: '#0D6EB8', tagline: 'Banfire HFFR, Conflame FR-LSH, Conflame Green+ & Homecab-FR Wires', description: 'Up to 1100V bright annealed electrolytic bare copper single-core multistrand wires conforming to IS-694:2010 & IS-17048 across 45m, 90m, 180m, 200m & 300m packs.', categories: ['wires-cables'] },
];

// Products are sourced exclusively from uploaded manufacturer PDF catalogues.

const HOME_WIRE_PRODUCTS = [
  {
    id: 'wire-fire-zero-plus-1-5-90',
    name: 'Fire Zero+ FR-LSH House Wire 1.50 SQMM',
    modelNumber: 'SIN-FZ-1590',
    categoryId: 'wires',
    subcategoryId: 'frls-wires',
    collectionCategory: 'Home Wires',
    productType: 'Fire Zero+',
    cableSize: '1.50 SQMM',
    cableLength: '90 MTR',
    color: 'Red',
    inStock: true,
    rating: 4.9,
    bestSeller: true,
    createdAt: 20261201,
    image: '/images/cat-wires.webp',
    images: ['/images/cat-wires.webp', '/images/cat-wires.webp', '/images/cat-wires.webp'],
    wattage: '1100V Grade',
    wattageOptions: '1.50 SQMM • 90 MTR',
    powerConsumption: 'Max Current: 14A @ 1100V',
    dimensions: '90 MTR Coil • 1.50 SQMM',
    warranty: '1-Year Manufacturer Warranty',
    variants: ['Red', 'Blue', 'Yellow', 'Black', 'Green'],
    standards: 'IS 694 • RoHS & Flame Retardant',
    shape: '90 MTR Coil',
    mountingType: 'Concealed Conduit',
    beamAngle: '99.97% Electrolytic Copper',
    application: 'Residential & Commercial Building Wiring',
    overview: 'Fire Zero+ low-smoke halogen-controlled copper house wire engineered for superior fire safety and high conductivity.',
  },
  {
    id: 'wire-eco-green-plus-2-5-90',
    name: 'Eco Green+ Lead-Free Wire 2.50 SQMM',
    modelNumber: 'SIN-EGP-2590',
    categoryId: 'wires',
    subcategoryId: 'hffr-wires',
    collectionCategory: 'Home Wires',
    productType: 'Eco Green+',
    cableSize: '2.50 SQMM',
    cableLength: '90 MTR',
    color: 'Green',
    inStock: true,
    rating: 4.8,
    bestSeller: true,
    createdAt: 20261202,
    image: '/images/cat-wires.webp',
    images: ['/images/cat-wires.webp', '/images/cat-wires.webp', '/images/cat-wires.webp'],
    wattage: '1100V Grade',
    wattageOptions: '2.50 SQMM • 90 MTR',
    powerConsumption: 'Max Current: 18A @ 1100V',
    dimensions: '90 MTR Coil • 2.50 SQMM',
    warranty: '1-Year Manufacturer Warranty',
    variants: ['Green', 'Blue', 'White'],
    standards: 'IS 694 • HFFR Eco Certified',
    shape: '90 MTR Coil',
    mountingType: 'Concealed Conduit',
    beamAngle: 'Halogen-Free Flame Retardant',
    application: 'Green Buildings / Homes / Hospitals',
    overview: 'Eco Green+ halogen-free flame-retardant copper wire with zero toxic smoke emission.',
  },
  {
    id: 'wire-fire-zero-4-0-180',
    name: 'Fire Zero Heavy-Duty Copper Wire 4.00 SQMM',
    modelNumber: 'SIN-FZ-4018',
    categoryId: 'wires',
    subcategoryId: 'fr-wires',
    collectionCategory: 'Home Wires',
    productType: 'Fire Zero',
    cableSize: '4.00 SQMM',
    cableLength: '180 MTR',
    color: 'Blue',
    inStock: true,
    rating: 4.7,
    bestSeller: false,
    createdAt: 20261128,
    image: '/images/cat-wires.webp',
    images: ['/images/cat-wires.webp', '/images/cat-wires.webp', '/images/cat-wires.webp'],
    wattage: '1100V Grade',
    wattageOptions: '4.00 SQMM • 180 MTR',
    powerConsumption: 'Max Current: 26A @ 1100V',
    dimensions: '180 MTR Coil • 4.00 SQMM',
    warranty: '1-Year Manufacturer Warranty',
    variants: ['Blue', 'Yellow', 'Black', 'Red'],
    standards: 'IS 694 • FR Grade',
    shape: '180 MTR Project Pack',
    mountingType: 'Conduit / Trunking',
    beamAngle: 'High Oxygen Index > 29%',
    application: 'AC, Geyser & Main Sub-Mains',
    overview: 'Fire Zero 4.00 SQMM project-length 180 MTR coil built for high-load residential and commercial appliances.',
  },
  {
    id: 'wire-eco-green-1-0-45',
    name: 'Eco Green Flexible House Wire 1.00 SQMM',
    modelNumber: 'SIN-EG-1045',
    categoryId: 'wires',
    subcategoryId: 'flexible-wires',
    collectionCategory: 'Home Wires',
    productType: 'Eco Green',
    cableSize: '1.00 SQMM',
    cableLength: '45 MTR',
    color: 'Yellow',
    inStock: true,
    rating: 4.6,
    bestSeller: false,
    createdAt: 20261125,
    image: '/images/cat-wires.webp',
    images: ['/images/cat-wires.webp', '/images/cat-wires.webp', '/images/cat-wires.webp'],
    wattage: '1100V Grade',
    wattageOptions: '1.00 SQMM • 45 MTR',
    powerConsumption: 'Max Current: 11A @ 1100V',
    dimensions: '45 MTR Coil • 1.00 SQMM',
    warranty: '1-Year Manufacturer Warranty',
    variants: ['Yellow', 'White', 'Grey'],
    standards: 'IS 694 • RoHS Compliant',
    shape: '45 MTR Compact Coil',
    mountingType: 'Lighting & Control Circuits',
    beamAngle: 'Multi-Strand Flexible Copper',
    application: 'Lighting Circuits & Internal Panels',
    overview: 'Eco Green 45 MTR compact coil for lighting points, fans, and modular switchboard wiring.',
  },
  {
    id: 'wire-fire-zero-plus-6-0-90',
    name: 'Fire Zero+ Main Feeder Wire 6.00 SQMM',
    modelNumber: 'SIN-FZ-6090',
    categoryId: 'wires',
    subcategoryId: 'single-core-wires',
    collectionCategory: 'Home Wires',
    productType: 'Fire Zero+',
    cableSize: '6.00 SQMM',
    cableLength: '90 MTR',
    color: 'Black',
    inStock: false,
    rating: 4.8,
    bestSeller: true,
    createdAt: 20261204,
    image: '/images/cat-wires.webp',
    images: ['/images/cat-wires.webp', '/images/cat-wires.webp', '/images/cat-wires.webp'],
    wattage: '1100V Grade',
    wattageOptions: '6.00 SQMM • 90 MTR',
    powerConsumption: 'Max Current: 34A @ 1100V',
    dimensions: '90 MTR Coil • 6.00 SQMM',
    warranty: '1-Year Manufacturer Warranty',
    variants: ['Black', 'Red', 'Gray'],
    standards: 'IS 694 • FRLS',
    shape: '90 MTR Coil',
    mountingType: 'Main DB Feeder',
    beamAngle: 'Ultra-Low Smoke Density',
    application: 'Main Distribution & Inverter Lines',
    overview: 'Fire Zero+ 6.00 SQMM heavy-gauge copper feeder wire for main distribution boards and backup inverters.',
  },
  {
    id: 'wire-eco-green-plus-1-5-180',
    name: 'Eco Green+ Project Coil 1.50 SQMM',
    modelNumber: 'SIN-EGP-1518',
    categoryId: 'wires',
    subcategoryId: 'house-wires',
    collectionCategory: 'Home Wires',
    productType: 'Eco Green+',
    cableSize: '1.50 SQMM',
    cableLength: '180 MTR',
    color: 'White',
    inStock: true,
    rating: 4.7,
    bestSeller: false,
    createdAt: 20261205,
    image: '/images/cat-wires.webp',
    images: ['/images/cat-wires.webp', '/images/cat-wires.webp', '/images/cat-wires.webp'],
    wattage: '1100V Grade',
    wattageOptions: '1.50 SQMM • 180 MTR',
    powerConsumption: 'Max Current: 14A @ 1100V',
    dimensions: '180 MTR Coil • 1.50 SQMM',
    warranty: '1-Year Manufacturer Warranty',
    variants: ['White', 'Grey', 'Blue'],
    standards: 'IS 694 • HFFR',
    shape: '180 MTR Coil',
    mountingType: 'Concealed Conduit',
    beamAngle: 'Zero Halogen Emission',
    application: 'Apartments & Commercial Projects',
    overview: 'Eco Green+ 180 MTR project coil engineered for rapid, eco-safe residential wiring.',
  },
];

const COLLECTION_CATEGORY_MAP = {
  fans: 'Fans',
  'led-lighting': 'Lights',
  'decorative-lighting': 'Lights',
  'outdoor-industrial-lighting': 'Lights',
  'wires-cables': 'Home Wires',
  wires: 'Home Wires',
  cables: 'Home Wires',
  'switchgear-protection': 'Switch Gears',
  'switches-fittings': 'Switch Gears',
  'home-appliances': 'Water Heater',
};

const EXTRA_FAN_PRODUCTS = ORIENT_FAN_PRODUCTS;

const PALETTE_COLORS = ['White', 'Black', 'Blue', 'Red', 'Grey', 'Gray', 'Green', 'Yellow'];
const WIRE_TYPES = ['Fire Zero+', 'Eco Green+', 'Fire Zero', 'Eco Green'];
const WIRE_SIZES = ['1.00 SQMM', '1.50 SQMM', '2.50 SQMM', '4.00 SQMM', '6.00 SQMM'];
const WIRE_LENGTHS = ['45 MTR', '90 MTR', '180 MTR'];

export const FAN_FINISHES = ORIENT_FAN_FINISHES;
const FAN_SWEEPS = ['1200 mm', 'Below 1200 mm', 'Above 1200 mm'];
const FAN_MOTORS = ['BLDC', 'Regular'];
const FAN_CONTROLLERS = ['Remote', 'Regulator'];
const FAN_SPEEDS = ['5', '5 + Boost Mode', '6 + Boost Mode'];
const FAN_SEGMENTS = ['New Launch', 'Super Premium', 'Designer', 'Sleek', 'Decorative', 'Economy'];
const FAN_USES = ['Multipurpose', 'Personal', 'Cabin'];

const EXTRA_LIGHT_PRODUCTS = LUKER_LED_PRODUCTS;

export const LIGHTING_PRODUCT_TYPES = [
  'Bulb',
  'Candle Bulb',
  'Panel Light',
  'Tube Light',
  'Spotlight',
  'Track Light',
  'LED Strip',
  'Linear Light',
  'Street Light',
  'Flood Light',
  'High Bay Light',
  'Low Bay Light',
  'Solar Garden Light',
  'Solar Post Light',
  'Solar Street Light',
  'Solar Wall Light',
];
export const LIGHTING_WATTAGES = ['5W', '9W', '12W', '15W', '20W', '30W', '50W', '100W', '150W'];
export const LIGHTING_IP_RATINGS = ['IP20', 'IP54', 'IP65', 'IP66'];
export const LIGHTING_APPLICATIONS = ['Indoor', 'Outdoor'];

const SUB_TO_LIGHTING_TYPE = {
  'led-bulbs': 'Bulb',
  'smart-led-bulbs': 'Bulb',
  'rechargeable-bulbs': 'Bulb',
  floodlights: 'Flood Light',
  'solar-flood-lights': 'Flood Light',
  'highbay-lights': 'High Bay Light',
  'lowbay-lights': 'Low Bay Light',
  'garden-lights': 'Solar Garden Light',
  'gate-lights': 'Solar Post Light',
  'bollard-lights': 'Solar Post Light',
  'solar-street-lights': 'Solar Street Light',
  'street-lights': 'Solar Street Light',
  'spot-lights': 'Spotlight',
  'cob-lights': 'Spotlight',
  'track-lights': 'Spotlight',
};

const EXTRA_SWITCHGEAR_PRODUCTS = SCHNEIDER_SWITCHGEAR_PRODUCTS;

export const SWITCHGEAR_PRODUCT_TYPES = [
  'Distribution Board (DB)',
  'Manual Phase Selector Distribution Board',
  'TP&N',
];
export const SWITCHGEAR_WAYS = ['4', '6', '8', '12', '16'];
export const SWITCHGEAR_POLES = ['4 poles', '6 poles', 'Distribution Board (DB)', 'SP&N', 'TP&N'];
export const SWITCHGEAR_PHASES = ['Single Phase', 'Three Phase', 'Three Phase + Neutral'];
export const SWITCHGEAR_VOLTAGES = ['240V AC', '415V AC'];
export const SWITCHGEAR_CURRENTS = ['63–100A', '100A', '100 A'];
export const SWITCHGEAR_SHORT_CIRCUIT = ['6 kA', '10 kA', '15 kA', '25 kA'];

export { GOLDMEDAL_SERIES_LIST, GOLDMEDAL_SWITCH_TYPES, GOLDMEDAL_MODULE_SIZES };

export const PRODUCTS = [...EXTRA_SWITCHGEAR_PRODUCTS, ...LAURITZ_KNUDSEN_PRODUCTS, ...SCHNEIDER_SWITCHES_PRODUCTS, ...GOLDMEDAL_PRODUCTS, ...EXTRA_LIGHT_PRODUCTS, ...LUKER_DECO_PRODUCTS, ...STURLITE_OUTDOOR_PRODUCTS, ...STURLITE_LED_PRODUCTS, ...STURLITE_DECORATIVE_PRODUCTS, ...EXTRA_FAN_PRODUCTS, ...VASURA_WIRES_PRODUCTS, ...KEI_WIRES_PRODUCTS].map(
  (prod, idx) => {
    const cat = CATEGORIES.find((c) => c.id === prod.categoryId);
    const collectionCategory =
      prod.collectionCategory || COLLECTION_CATEGORY_MAP[prod.categoryId] || 'Lights';
    const isWire = collectionCategory === 'Home Wires';
    const isFan = collectionCategory === 'Fans';
    const isLight = collectionCategory === 'Lights';
    const isPureSwitchgear = prod.categoryId === 'switchgear-protection';
    const isOutdoor = prod.categoryId === 'outdoor-industrial-lighting';

    return {
      ...prod,
      collectionCategory,
      inStock: typeof prod.inStock === 'boolean' ? prod.inStock : idx % 9 !== 8,
      sgProductType: prod.sgProductType || (isPureSwitchgear ? SWITCHGEAR_PRODUCT_TYPES[idx % SWITCHGEAR_PRODUCT_TYPES.length] : undefined),
      wayConfig: prod.wayConfig || (isPureSwitchgear ? SWITCHGEAR_WAYS[idx % SWITCHGEAR_WAYS.length] : undefined),
      poleType: prod.poleType || (isPureSwitchgear ? SWITCHGEAR_POLES[idx % SWITCHGEAR_POLES.length] : undefined),
      phase: prod.phase || (isPureSwitchgear ? SWITCHGEAR_PHASES[idx % SWITCHGEAR_PHASES.length] : undefined),
      ratedVoltage: prod.ratedVoltage || (isPureSwitchgear ? SWITCHGEAR_VOLTAGES[idx % SWITCHGEAR_VOLTAGES.length] : undefined),
      ratedCurrent: prod.ratedCurrent || (isPureSwitchgear ? SWITCHGEAR_CURRENTS[idx % SWITCHGEAR_CURRENTS.length] : undefined),
      shortCircuitCapacity: prod.shortCircuitCapacity || (isPureSwitchgear ? SWITCHGEAR_SHORT_CIRCUIT[idx % SWITCHGEAR_SHORT_CIRCUIT.length] : undefined),
      color: prod.color || (isWire ? PALETTE_COLORS[idx % PALETTE_COLORS.length] : undefined),
      cableSize: prod.cableSize || (isWire ? WIRE_SIZES[idx % WIRE_SIZES.length] : undefined),
      cableLength: prod.cableLength || (isWire ? WIRE_LENGTHS[idx % WIRE_LENGTHS.length] : undefined),
      wireType: prod.wireType || (isWire ? WIRE_TYPES[idx % WIRE_TYPES.length] : prod.productType),
      sweepSize: prod.sweepSize || (isFan ? FAN_SWEEPS[idx % FAN_SWEEPS.length] : undefined),
      motorTech: prod.motorTech || (isFan ? FAN_MOTORS[idx % FAN_MOTORS.length] : undefined),
      controllerType: prod.controllerType || (isFan ? FAN_CONTROLLERS[idx % FAN_CONTROLLERS.length] : undefined),
      speedCount: prod.speedCount || (isFan ? FAN_SPEEDS[idx % FAN_SPEEDS.length] : undefined),
      finish: prod.finish || (isFan ? FAN_FINISHES[idx % FAN_FINISHES.length] : undefined),
      fanFinishGroup: prod.fanFinishGroup || (isFan ? (idx % 2 === 0 ? 'Wooden' : 'Metallic') : undefined),
      fanSegment: prod.fanSegment || (isFan ? FAN_SEGMENTS[idx % FAN_SEGMENTS.length] : undefined),
      fanUse: prod.fanUse || (isFan ? FAN_USES[idx % FAN_USES.length] : undefined),
      fanFeatures: prod.fanFeatures || (isFan ? ['Regulator', 'ABS Blades'] : undefined),
      lightingType: prod.lightingType || (isLight ? (SUB_TO_LIGHTING_TYPE[prod.subcategoryId] || LIGHTING_PRODUCT_TYPES[idx % LIGHTING_PRODUCT_TYPES.length]) : undefined),
      wattageValue: prod.wattageValue || (isLight ? (LIGHTING_WATTAGES.includes(prod.wattage) ? prod.wattage : LIGHTING_WATTAGES[idx % LIGHTING_WATTAGES.length]) : undefined),
      ipRating: prod.ipRating || (isLight ? (isOutdoor ? (idx % 2 === 0 ? 'IP65' : 'IP66') : (idx % 3 === 0 ? 'IP54' : 'IP20')) : undefined),
      lightingApp: prod.lightingApp || (isLight ? (isOutdoor ? 'Outdoor' : 'Indoor') : undefined),
      rating: prod.rating || Number((4.3 + ((idx * 3) % 7) * 0.1).toFixed(1)),
      bestSeller: typeof prod.bestSeller === 'boolean' ? prod.bestSeller : idx % 4 === 0,
      createdAt: prod.createdAt || 20261100 + idx,
      images:
        prod.images && prod.images.length > 0
          ? prod.images
          : [prod.image, cat ? cat.image : prod.image, prod.image],
    };
  }
);

export const DOWNLOADS = [
  {
    id: 'fans-bldc-brochure',
    title: 'Fans Catalogue & Technical Brochure',
    type: 'Manufacturer Brochure',
    brand: 'SINDHU Catalogue',
    categoryId: 'fans',
    category: 'Fans',
    format: 'Brochure',
    size: '2.4 MB',
    updated: '2026',
    summary: 'Covers all 8 Orient Electric fan series (50 models): Aero Series, Energy Efficient BLDC, Vintage, Decorative, Classic, TPW, Exhaust & Industrial Fans.',
    highlights: [
      'Sweep (mm), Air Delivery (CMM), RPM & Power (W)',
      'BLDC / IoT Voice / Remote / Regulator & Warranty',
      '50 Fan Models Across 8 Series',
    ],
  },
  {
    id: 'led-panel-lights-datasheet',
    title: 'LED Lighting Technical Datasheet',
    type: 'Technical Datasheet',
    brand: 'SINDHU Catalogue',
    categoryId: 'led-lighting',
    category: 'LED Lighting',
    format: 'Datasheet',
    size: '1.8 MB',
    updated: '2026',
    summary: 'Covers all 15 LED lighting types including Bulbs, Battens, Panels, Downlights, COB, Track, Strip & Magnetic lights.',
    highlights: [
      'Wattage, Lumens, CCT & Voltage Specs',
      'Beam Angle, Mounting & Lifespan Data',
      '15 Proposed LED Lighting Types',
    ],
  },
  {
    id: 'decorative-lighting-catalogue',
    title: 'Decorative Lighting Catalogue',
    type: 'Product Catalogue',
    brand: 'SINDHU Catalogue',
    categoryId: 'decorative-lighting',
    category: 'Decorative Lighting',
    format: 'Catalogue',
    size: '3.1 MB',
    updated: '2026',
    summary: 'Covers all 12 decorative fixtures: Chandeliers, Pendants, Wall Lights, Crystal Lights, Table & Floor Lamps.',
    highlights: [
      'Material, Finish & Dimensions',
      'Bulb Type, Wattage & Mounting',
      '12 Proposed Decorative Lighting Types',
    ],
  },
  {
    id: 'outdoor-industrial-datasheet',
    title: 'Outdoor & Industrial Lighting Datasheet',
    type: 'Technical Datasheet',
    brand: 'SINDHU Catalogue',
    categoryId: 'outdoor-industrial-lighting',
    category: 'Outdoor & Industrial Lighting',
    format: 'Datasheet',
    size: '2.0 MB',
    updated: '2026',
    summary: 'Covers all 12 outdoor/industrial types: Street, Flood, High/Low Bay, Stadium, Solar & Flameproof lights.',
    highlights: [
      'Watts, Lumens & IP/IK Protection Ratings',
      'Beam Angle, Voltage & Certifications',
      '12 Proposed Outdoor & Industrial Types',
    ],
  },
  {
    id: 'frls-wires-datasheet',
    title: 'Wires Technical Datasheet',
    type: 'Technical Datasheet',
    brand: 'SINDHU Catalogue',
    categoryId: 'wires',
    category: 'Wires',
    format: 'Datasheet',
    size: '2.1 MB',
    updated: '2026',
    summary: 'Covers all 12 wire types: House, Copper, Aluminium, Flexible, FR, FRLS, HFFR, Earthing & Winding wires.',
    highlights: [
      'Conductor, Cross-Section & Insulation',
      'Voltage, Coil Length & IS Standards',
      '12 Proposed Wire Product Types',
    ],
  },
  {
    id: 'xlpe-armoured-cables-datasheet',
    title: 'Cables Technical Datasheet',
    type: 'Technical Datasheet',
    brand: 'SINDHU Catalogue',
    categoryId: 'cables',
    category: 'Cables',
    format: 'Datasheet',
    size: '2.6 MB',
    updated: '2026',
    summary: 'Covers all 15 cable types: Power, Control, Armoured, LT/HT, XLPE, Submersible, Solar, LAN & Fibre Optic.',
    highlights: [
      'Core Count, Size, Conductor & Armour',
      'Insulation, Voltage Grade & Length',
      '15 Proposed Cable Product Types',
    ],
  },
  {
    id: 'switchgear-mcb-db-catalogue',
    title: 'Switchgear & Protection Catalogue',
    type: 'Product Catalogue',
    brand: 'SINDHU Catalogue',
    categoryId: 'switchgear-protection',
    category: 'Switchgear & Protection',
    format: 'Catalogue',
    size: '3.5 MB',
    updated: '2026',
    summary: 'Covers all 15 switchgear types: MCB, MCCB, RCCB, RCBO, ACB, VCB, Isolators, Fuses, DBs, Contactors & Panels.',
    highlights: [
      'Rated Current, Voltage & Poles',
      'Breaking Capacity, Mounting & Standards',
      '15 Proposed Switchgear Types',
    ],
  },
  {
    id: 'modular-switches-brochure',
    title: 'Switches & Electrical Fittings Brochure',
    type: 'Manufacturer Brochure',
    brand: 'SINDHU Catalogue',
    categoryId: 'switches-fittings',
    category: 'Switches & Electrical Fittings',
    format: 'Brochure',
    size: '2.9 MB',
    updated: '2026',
    summary: 'Covers all 18 fitting types: Modular/Smart Switches, Regulators, Sockets, Conduits, Glands, Lugs & Doorbells.',
    highlights: [
      'Material, Colour, Current & Voltage',
      'Module Size, Dimensions & Mounting',
      '18 Proposed Switch & Fitting Types',
    ],
  },
  {
    id: 'home-appliances-brochure',
    title: 'Home Appliances Product Brochure',
    type: 'Manufacturer Brochure',
    brand: 'SINDHU Catalogue',
    categoryId: 'home-appliances',
    category: 'Home Appliances',
    format: 'Brochure',
    size: '2.3 MB',
    updated: '2026',
    summary: 'Covers all 18 appliance types: Water Heaters, Air Coolers, ACs, Kitchen Appliances, Irons & Stabilizers.',
    highlights: [
      'Capacity, Wattage, Voltage & Dimensions',
      'Energy Rating, Features & Warranty',
      '18 Proposed Home Appliance Types',
    ],
  },
];
