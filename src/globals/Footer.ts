import type { GlobalConfig } from 'payload'

// MINIMAL footer per CLAUDE.md: footer contact only.
// No floating CTA, no forms, no phone-header, no Zalo.
export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
  },
  admin: {
    description:
      'Footer content shown site-wide. Localized fields (🌐) have separate Vietnamese / English values — switch locale top-right. Leave a field blank to fall back to the built-in default.',
  },
  fields: [
    {
      name: 'description',
      type: 'textarea',
      localized: true,
      label: 'Disclaimer line',
      admin: {
        description:
          'The small italic legal disclaimer under the law.org.vn mark. Blank → built-in default.',
      },
    },
    {
      name: 'contactBlock',
      type: 'group',
      label: 'Contact block',
      fields: [
        {
          name: 'organizationName',
          type: 'text',
          localized: true,
          label: 'Organisation name (heading)',
          defaultValue: 'Jurion & Partners',
          admin: { description: 'Bold heading above the address. Blank → built-in short name.' },
        },
        {
          name: 'address1',
          type: 'text',
          localized: true,
          label: 'Address',
          admin: { description: 'Head office address. Blank → official head-office address in the site constants. The branch address always comes from the site constants.' },
        },
        {
          name: 'address2',
          type: 'text',
          localized: true,
          label: 'Address line 2 (optional)',
        },
        {
          name: 'phone',
          type: 'text',
          label: 'Phone line (optional, shared)',
          admin: {
            description:
              'Optional override for the HEAD OFFICE Tel line only, e.g. "(028) 66 701 709 | 0908 043 086". Separate numbers with " | ". It is shared by both languages, so leave it blank to use the per-language Tel numbers in the site constants. Hotlines, the branch and the Tổng đài 0903 419 479 always come from the site constants.',
          },
        },
        {
          name: 'email',
          type: 'email',
          admin: { description: 'Contact email. Blank → contact@jurion.com.vn (vi) / contact@jurionpartners.com (en).' },
        },
      ],
    },
    {
      name: 'ecosystemLinks',
      type: 'array',
      labels: { singular: 'Ecosystem link', plural: 'Ecosystem links' },
      admin: {
        description: 'Internal-linking strategy: law.pro.vn (authority cascade), jurion.com.vn (brand VN), jurionpartners.com (brand EN). DO NOT add practice-area conversion sites here.',
      },
      fields: [
        { name: 'label', type: 'text', required: true, localized: true },
        { name: 'href', type: 'text', required: true },
        { name: 'description', type: 'text', localized: true },
      ],
    },
    {
      name: 'copyright',
      type: 'text',
      localized: true,
    },
  ],
}
