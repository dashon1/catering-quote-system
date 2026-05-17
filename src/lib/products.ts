export interface Product {
  id: string
  name: string
  description: string
  price: number // in cents
  slug: string
  tier: 'starter' | 'professional' | 'agency'
  featured: boolean
  features: string[]
}

export const products: Product[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Essential templates to get started',
    price: 4700, // $47
    slug: 'starter',
    tier: 'starter',
    featured: false,
    features: [
      'Catering Intake Form',
      'Per-Person Pricing Worksheet',
      'Add-On Pricing Menu',
      'Delivery Fee Calculator',
      'Quote Email Template',
      'Deposit Policy Wording',
    ]
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Complete system for serious caterers',
    price: 9900, // $99
    slug: 'professional',
    tier: 'professional',
    featured: true,
    features: [
      'Everything in Starter',
      'Event Confirmation Checklist',
      'Upsell Script',
      'Invoice Prep Checklist',
      'Follow-Up Sequence',
      'Priority Email Support',
      'Lifetime Updates',
    ]
  },
  {
    id: 'agency',
    name: 'Agency',
    description: 'Full commercial rights and extras',
    price: 19900, // $199
    slug: 'agency',
    tier: 'agency',
    featured: false,
    features: [
      'Everything in Professional',
      'Commercial Rights (use for clients)',
      'Editable Canva Templates',
      'Pricing Calculator (Excel)',
      'Private Community Access',
      '1-on-1 Onboarding Call',
      'White-Label Rights',
    ]
  }
]