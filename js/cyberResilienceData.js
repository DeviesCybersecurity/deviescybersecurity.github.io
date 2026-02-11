export const qualificationQuestions = [
  {
    id: 'q_organization_role',
    category: 'scope',
    question: 'What is your primary role in the digital products market?',
    description: 'This helps determine your CRA responsibilities.',
    type: 'multiple',
    options: [
      'Manufacturer (develop/design hardware or software products)',
      'System Integrator (integrate components into systems)',
      'Distributor (sell/distribute products unchanged)',
      'Critical Infrastructure Operator (energy, water, transport, health)',
      'Digital Service Provider (cloud, SaaS, online marketplaces)',
      'Public Authority/Government',
      'Other',
    ],
  },
  {
    id: 'q_develop_products',
    category: 'scope',
    question: 'Do you develop or manufacture products with digital elements?',
    description:
      'Products with digital elements include hardware, software, or both that connect to networks or devices.',
    type: 'multiple',
    options: [
      'Yes, we develop or manufacture such products',
      'No, we only distribute/resell products',
      'We do both - develop and distribute',
      'Uncertain',
    ],
  },
  {
    id: 'q_market_availability',
    category: 'scope',
    question: 'Are your products made available on the market?',
    description:
      'This means supplied for distribution or use in commercial activity (sold, licensed, offered as service, even free with monetization).',
    type: 'multiple',
    options: [
      'Yes, sold or distributed commercially',
      'Yes, offered as a service (SaaS, cloud, etc.)',
      'Yes, free but we monetize through other means',
      'No, internal or private use only',
      'Uncertain',
    ],
  },
  {
    id: 'q_product_exemption',
    category: 'scope',
    question: 'Are your products already covered by any of these sector-specific regulatory areas?',
    description:
      'CRA typically does not apply to the same scope when equivalent sector-specific rules already govern cybersecurity. Select all that apply.',
    type: 'multiple',
    allowMultiple: true,
    options: [
      'None of these - no overlapping sector-specific regulation applies',
      'Spare parts for replacing components in existing products',
      'Medical devices (covered by MDR/IVDR)',
      'Aircraft systems (covered by EU 2018/1139)',
      'Radio equipment (covered by RED 2014/53/EU)',
      'Products for national security or defence purposes',
      'Uncertain',
    ],
  },
  {
    id: 'q_company_size',
    category: 'scope',
    question: 'What is your approximate company size?',
    description: 'This determines eligibility for relief measures like simplified documentation.',
    type: 'multiple',
    options: [
      'Microenterprise (fewer than 10 employees AND <€2M revenue)',
      'Small enterprise (10-49 employees AND €2M-€10M revenue)',
      'Medium enterprise (50-249 employees AND €10M-€50M revenue)',
      'Large enterprise (250+ employees OR >€50M revenue)',
      'Uncertain',
    ],
  },
];
