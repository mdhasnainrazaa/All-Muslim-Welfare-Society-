/**
 * Structured FAQ data for All Muslim Welfare Society India (AMWSI).
 * Used for both visible FAQ accordions and FAQPage JSON-LD so text matches 100%.
 * Strictly grounded in organisation.js, programmes.js, and campaigns.js.
 */

export const amwsiFaqs = [
  {
    id: "what-is-amwsi",
    question: "What is All Muslim Welfare Society India (AMWSI)?",
    answer:
      "All Muslim Welfare Society India (AMWSI) is a social welfare organisation in India committed to supporting communities through education, healthcare awareness, and community-focused welfare initiatives aimed at uplifting underprivileged sections of society."
  },
  {
    id: "what-programmes",
    question: "What programmes does AMWSI run?",
    answer:
      "AMWSI focuses on three core areas: Educational Access & Learning Opportunity Initiative (mentorship, career guidance, and literacy awareness), Public Health Awareness & Preventative Care Campaign (hygiene education, disease prevention, and public health scheme awareness), and Community Upliftment & Humanitarian Welfare (community solidarity, civic awareness, and seasonal relief support)."
  },
  {
    id: "how-to-volunteer-or-donate",
    question: "How can I volunteer or support AMWSI's mission?",
    answer:
      "You can apply as a volunteer or community member through the Get Involved page (/get-involved) across Education, Healthcare, Community Welfare, or Events & Outreach. Domestic contribution guidance and category options are available on the Support Our Mission page (/donate)."
  },
  {
    id: "foreign-donations-80g",
    question: "Does AMWSI accept foreign donations or offer 80G tax exemption?",
    answer:
      "No. Under AMWSI's statutory compliance disclosures, foreign donations are not accepted (FCRA status is not active; domestic contributions only, subject to verified procedures). Tax exemption under Section 80G is currently pending statutory confirmation, and no 80G tax-deduction claim is made at this time."
  },
  {
    id: "amu-kishanganj-involvement",
    question: "What was AMWSI's involvement in the AMU Kishanganj Centre?",
    answer:
      "The establishment of the Aligarh Muslim University (AMU) Kishanganj Centre in Seemanchal, Bihar (2011–2014) was carried out by public authorities and university administrations. AMWSI documents this campaign for historical context and public awareness, noting that associated community representatives participated in public rallies, symposiums, and awareness conventions advocating for higher education in the region."
  },
  {
    id: "how-to-contact",
    question: "How can I contact All Muslim Welfare Society India (AMWSI)?",
    answer:
      "You can submit inquiries through the official Contact & Inquiries portal (/contact). Secretariat working hours are Monday to Saturday, 10:00 AM – 5:00 PM IST (closed on Sundays and national holidays)."
  }
];

export const homeFaqIds = [
  "what-is-amwsi",
  "what-programmes",
  "how-to-volunteer-or-donate",
  "foreign-donations-80g",
  "amu-kishanganj-involvement",
  "how-to-contact"
];

export const aboutFaqIds = [
  "what-is-amwsi",
  "what-programmes",
  "amu-kishanganj-involvement",
  "how-to-contact"
];

export const donateFaqIds = [
  "foreign-donations-80g",
  "how-to-volunteer-or-donate",
  "what-programmes",
  "how-to-contact"
];

export const transparencyFaqIds = [
  "foreign-donations-80g",
  "what-is-amwsi",
  "amu-kishanganj-involvement",
  "how-to-contact"
];

export function getFaqsByIds(ids) {
  const set = new Set(ids);
  return amwsiFaqs.filter((item) => set.has(item.id));
}
