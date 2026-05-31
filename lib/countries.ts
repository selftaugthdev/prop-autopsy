// Country eligibility data for futures prop firms.
// Status key:
//   eligible   — confirmed accepted at the majority of reviewed firms
//   restricted — accepted but with limitations (e.g. reduced account sizes, payment restrictions)
//   ineligible — not accepted, typically due to OFAC sanctions or firm policy
//   verify     — unknown or varies by firm; trader should confirm directly before purchasing

export type EligibilityStatus = 'eligible' | 'restricted' | 'ineligible' | 'verify'

export interface Country {
  name: string
  code: string          // ISO 3166-1 alpha-2 (used for flag emoji: 🇺🇸 = US)
  region: string
  status: EligibilityStatus
  note?: string
}

// Region groupings for filtering
export const REGIONS = [
  'North America',
  'Europe',
  'Asia-Pacific',
  'Middle East & Africa',
  'Latin America',
  'Sanctioned / Ineligible',
] as const

export const countries: Country[] = [
  // ── North America ──────────────────────────────────────────────────────────
  {
    name: 'United States',
    code: 'US',
    region: 'North America',
    status: 'eligible',
    note: 'Fully eligible at all reviewed firms. Unlike many forex prop firms, futures prop is accessible to US residents. Some firms require SSN/EIN for tax documentation.',
  },
  {
    name: 'Canada',
    code: 'CA',
    region: 'North America',
    status: 'eligible',
    note: 'Eligible at the majority of reviewed firms. Confirm payout method availability — wire transfers are the most reliable option.',
  },
  {
    name: 'Mexico',
    code: 'MX',
    region: 'North America',
    status: 'eligible',
    note: 'Generally accepted. Crypto payouts are often the most accessible option.',
  },

  // ── Europe ─────────────────────────────────────────────────────────────────
  {
    name: 'United Kingdom',
    code: 'GB',
    region: 'Europe',
    status: 'eligible',
    note: 'Fully eligible. UK traders are among the most active user bases for US futures prop firms.',
  },
  {
    name: 'Germany',
    code: 'DE',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted. Verify with your specific firm as some EU regulations affect certain firm structures.',
  },
  {
    name: 'France',
    code: 'FR',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted. Same EU regulatory caveat applies — verify with your firm.',
  },
  {
    name: 'Netherlands',
    code: 'NL',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Spain',
    code: 'ES',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Italy',
    code: 'IT',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Sweden',
    code: 'SE',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Norway',
    code: 'NO',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Denmark',
    code: 'DK',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Switzerland',
    code: 'CH',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted. Not an EU member — no MiFID II complications.',
  },
  {
    name: 'Poland',
    code: 'PL',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Portugal',
    code: 'PT',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Ireland',
    code: 'IE',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Belgium',
    code: 'BE',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Austria',
    code: 'AT',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Czech Republic',
    code: 'CZ',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Romania',
    code: 'RO',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Hungary',
    code: 'HU',
    region: 'Europe',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Greece',
    code: 'GR',
    region: 'Europe',
    status: 'verify',
    note: 'Varies by firm. Verify before purchasing.',
  },
  {
    name: 'Russia',
    code: 'RU',
    region: 'Europe',
    status: 'ineligible',
    note: 'Ineligible at most US-based firms due to OFAC sanctions and financial restrictions imposed after 2022. Verify with individual firms.',
  },
  {
    name: 'Belarus',
    code: 'BY',
    region: 'Europe',
    status: 'ineligible',
    note: 'Ineligible or heavily restricted at most firms due to sanctions.',
  },
  {
    name: 'Ukraine',
    code: 'UA',
    region: 'Europe',
    status: 'verify',
    note: 'Eligibility varies by firm and payment method availability. Crypto payouts are typically the most accessible option if accepted.',
  },
  {
    name: 'Turkey',
    code: 'TR',
    region: 'Europe',
    status: 'verify',
    note: 'Some firms accept Turkish traders; others restrict. Verify with your specific firm.',
  },

  // ── Asia-Pacific ───────────────────────────────────────────────────────────
  {
    name: 'Australia',
    code: 'AU',
    region: 'Asia-Pacific',
    status: 'eligible',
    note: 'Eligible at the majority of reviewed firms. Active futures prop community.',
  },
  {
    name: 'New Zealand',
    code: 'NZ',
    region: 'Asia-Pacific',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Singapore',
    code: 'SG',
    region: 'Asia-Pacific',
    status: 'eligible',
    note: 'Eligible at most reviewed firms. Strong futures trading culture.',
  },
  {
    name: 'Japan',
    code: 'JP',
    region: 'Asia-Pacific',
    status: 'eligible',
    note: 'Generally accepted. Verify current status with your specific firm.',
  },
  {
    name: 'South Korea',
    code: 'KR',
    region: 'Asia-Pacific',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'India',
    code: 'IN',
    region: 'Asia-Pacific',
    status: 'eligible',
    note: 'Eligible at most firms. One of the largest trader bases for US futures prop firms. Wire transfers and crypto are the most reliable payout methods.',
  },
  {
    name: 'Philippines',
    code: 'PH',
    region: 'Asia-Pacific',
    status: 'eligible',
    note: 'Generally accepted. Crypto payouts commonly used.',
  },
  {
    name: 'Malaysia',
    code: 'MY',
    region: 'Asia-Pacific',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Indonesia',
    code: 'ID',
    region: 'Asia-Pacific',
    status: 'verify',
    note: 'Varies by firm. Verify before purchasing.',
  },
  {
    name: 'Thailand',
    code: 'TH',
    region: 'Asia-Pacific',
    status: 'verify',
    note: 'Varies by firm. Verify before purchasing.',
  },
  {
    name: 'Vietnam',
    code: 'VN',
    region: 'Asia-Pacific',
    status: 'verify',
    note: 'Varies by firm. Verify before purchasing.',
  },
  {
    name: 'Pakistan',
    code: 'PK',
    region: 'Asia-Pacific',
    status: 'verify',
    note: 'Varies by firm. Payout method access may be limited.',
  },
  {
    name: 'Bangladesh',
    code: 'BD',
    region: 'Asia-Pacific',
    status: 'verify',
    note: 'Varies by firm. Payout method access may be limited.',
  },
  {
    name: 'China',
    code: 'CN',
    region: 'Asia-Pacific',
    status: 'verify',
    note: 'Some firms accept Chinese traders; payment processing can be complex. Verify with your specific firm and confirm available payout methods.',
  },
  {
    name: 'Hong Kong',
    code: 'HK',
    region: 'Asia-Pacific',
    status: 'eligible',
    note: 'Generally accepted as a separate jurisdiction from mainland China.',
  },

  // ── Middle East & Africa ───────────────────────────────────────────────────
  {
    name: 'United Arab Emirates',
    code: 'AE',
    region: 'Middle East & Africa',
    status: 'eligible',
    note: 'Generally accepted. Strong trading community. Wire and crypto payouts both typically available.',
  },
  {
    name: 'Saudi Arabia',
    code: 'SA',
    region: 'Middle East & Africa',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Nigeria',
    code: 'NG',
    region: 'Middle East & Africa',
    status: 'verify',
    note: 'Some firms accept Nigerian traders; payout method availability varies significantly. Crypto is typically the most accessible payout option.',
  },
  {
    name: 'South Africa',
    code: 'ZA',
    region: 'Middle East & Africa',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Kenya',
    code: 'KE',
    region: 'Middle East & Africa',
    status: 'verify',
    note: 'Varies by firm. Crypto payouts are the most common option where accepted.',
  },
  {
    name: 'Ghana',
    code: 'GH',
    region: 'Middle East & Africa',
    status: 'verify',
    note: 'Varies by firm. Verify before purchasing.',
  },
  {
    name: 'Egypt',
    code: 'EG',
    region: 'Middle East & Africa',
    status: 'verify',
    note: 'Varies by firm. Verify before purchasing.',
  },
  {
    name: 'Israel',
    code: 'IL',
    region: 'Middle East & Africa',
    status: 'eligible',
    note: 'Generally accepted.',
  },

  // ── Latin America ──────────────────────────────────────────────────────────
  {
    name: 'Brazil',
    code: 'BR',
    region: 'Latin America',
    status: 'eligible',
    note: 'Generally accepted. One of the largest non-US trader bases. Crypto payouts are widely used.',
  },
  {
    name: 'Colombia',
    code: 'CO',
    region: 'Latin America',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Argentina',
    code: 'AR',
    region: 'Latin America',
    status: 'verify',
    note: 'Varies by firm. Currency controls can complicate payout receipt. Crypto is typically the most practical option.',
  },
  {
    name: 'Chile',
    code: 'CL',
    region: 'Latin America',
    status: 'eligible',
    note: 'Generally accepted.',
  },
  {
    name: 'Peru',
    code: 'PE',
    region: 'Latin America',
    status: 'verify',
    note: 'Varies by firm. Verify before purchasing.',
  },

  // ── Sanctioned / Ineligible ────────────────────────────────────────────────
  {
    name: 'Iran',
    code: 'IR',
    region: 'Sanctioned / Ineligible',
    status: 'ineligible',
    note: 'Ineligible at all reviewed firms. OFAC-sanctioned country. US firms are legally prohibited from transacting with Iranian individuals or entities.',
  },
  {
    name: 'North Korea',
    code: 'KP',
    region: 'Sanctioned / Ineligible',
    status: 'ineligible',
    note: 'Ineligible at all reviewed firms. OFAC-sanctioned country.',
  },
  {
    name: 'Cuba',
    code: 'CU',
    region: 'Sanctioned / Ineligible',
    status: 'ineligible',
    note: 'Ineligible at all reviewed firms. OFAC-sanctioned country.',
  },
  {
    name: 'Syria',
    code: 'SY',
    region: 'Sanctioned / Ineligible',
    status: 'ineligible',
    note: 'Ineligible at all reviewed firms. OFAC-sanctioned country.',
  },
  {
    name: 'Venezuela',
    code: 'VE',
    region: 'Sanctioned / Ineligible',
    status: 'ineligible',
    note: 'Ineligible or heavily restricted at most US-based firms due to OFAC sanctions on certain Venezuelan entities. Verify with individual firms.',
  },
]

export function getStatusLabel(status: EligibilityStatus): string {
  const labels: Record<EligibilityStatus, string> = {
    eligible: 'Eligible',
    restricted: 'Restricted',
    ineligible: 'Ineligible',
    verify: 'Verify with firm',
  }
  return labels[status]
}

// Flag emoji from ISO alpha-2 code
export function flagEmoji(code: string): string {
  return code
    .toUpperCase()
    .split('')
    .map((c) => String.fromCodePoint(c.charCodeAt(0) + 127397))
    .join('')
}
