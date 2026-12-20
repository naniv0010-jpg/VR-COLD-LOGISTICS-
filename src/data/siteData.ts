export const SITE_CONFIG = {
  brandPrefix: 'VR',
  brandSuffix: 'Cold Logistics',
  brandFull: 'VR Cold Logistics',
  primaryPhone: '9916373585',
  primaryPhoneIntl: '+919916373585',
  secondaryPhone: '9515509104',
  secondaryPhoneIntl: '+919515509104',
  whatsappNumber: '919916373585',
  secondaryWhatsappNumber: '919515509104',
  location: 'Bangalore, Karnataka',
  serviceScope: 'Local and outstation deliveries',
  logoImage: '/assets/aistudio/IMG-20260921-WA0000_d5bde84c.jpg',
  heroImage: '/assets/aistudio/IMG-20260921-WA0000_d5bde84c.jpg',
};

export const SERVICES = [
  {
    number: '01',
    id: 'local',
    title: 'Local Deliveries',
    description:
      'Chilled and frozen deliveries across Bangalore to shops, restaurants, hotels and distributors.',
    iconName: 'MapPin' as const,
  },
  {
    number: '02',
    id: 'outstation',
    title: 'Outstation Transport',
    description:
      'Non-local trips to other cities and towns with the cold chain kept intact.',
    iconName: 'Route' as const,
  },
  {
    number: '03',
    id: 'vehicles',
    title: 'Refrigerated Vehicles',
    description:
      'Cold storage trucks that keep your products at the right temperature throughout the trip.',
    iconName: 'Truck' as const,
  },
  {
    number: '04',
    id: 'booking',
    title: 'Booking on Call',
    description:
      'Call or WhatsApp us, tell us your load and route, and we will arrange the vehicle.',
    iconName: 'PhoneCall' as const,
  },
];

export const REASONS = [
  {
    title: 'Unbroken cold chain',
    description:
      'Pre-cooled vehicles and temperature checks at every handover.',
    iconName: 'Snowflake' as const,
  },
  {
    title: 'Hygiene first',
    description:
      'Regularly sanitised vehicles and storage to protect product quality.',
    iconName: 'ShieldCheck' as const,
  },
  {
    title: 'Trained crew',
    description:
      'Drivers and handlers who understand perishable cargo.',
    iconName: 'Users' as const,
  },
  {
    title: 'Transparent pricing',
    description:
      'Clear quotes with no surprises, flexible for regular and one-off loads.',
    iconName: 'FileCheck2' as const,
  },
];

export const INDUSTRIES = [
  {
    name: 'Dairy & Beverages',
    iconName: 'Milk' as const,
    presetNote: 'Dairy & Beverages — chilled transport',
  },
  {
    name: 'Meat & Seafood',
    iconName: 'Fish' as const,
    presetNote: 'Meat & Seafood — frozen / chilled transport',
  },
  {
    name: 'Frozen Foods & Ice Cream',
    iconName: 'IceCreamCone' as const,
    presetNote: 'Frozen Foods & Ice Cream — deep-freeze transport',
  },
  {
    name: 'Pharma & Healthcare',
    iconName: 'Pill' as const,
    presetNote: 'Pharma & Healthcare — temperature-controlled transport',
  },
  {
    name: 'Fruits & Vegetables',
    iconName: 'Leaf' as const,
    presetNote: 'Fruits & Vegetables — fresh chilled transport',
  },
  {
    name: 'Flowers & Plants',
    iconName: 'Flower2' as const,
    presetNote: 'Flowers & Plants — cool transport',
  },
];

export const PROCESS_STEPS = [
  {
    step: '1',
    title: 'Tell us your needs',
    description: 'Product, temperature range, route and schedule.',
  },
  {
    step: '2',
    title: 'Get a quote',
    description: 'A clear price and plan, quickly.',
  },
  {
    step: '3',
    title: 'Pickup & transit',
    description: 'Pre-cooled vehicle, monitored throughout.',
  },
  {
    step: '4',
    title: 'Safe delivery',
    description: 'On-time handover with confirmation.',
  },
];

export const SERVICE_OPTIONS = [
  'Outstation delivery',
  'Local delivery (Bangalore)',
  'Regular contract logistics',
  'One-off refrigerated load',
];
