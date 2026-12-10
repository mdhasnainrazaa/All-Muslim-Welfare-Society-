/**
 * Primary and Secondary Navigation structure for AMWSI
 */

export const navItems = [
  { label: "Home", labelKey: "nav.home", path: "/" },
  {
    label: "About Us",
    labelKey: "nav.about",
    path: "/about",
    children: [
      { label: "Overview & Mission", labelKey: "nav.aboutOverview", path: "/about" },
      { label: "Our Team & Leadership", labelKey: "nav.aboutTeam", path: "/team" },
      { label: "Trust & Transparency", labelKey: "nav.aboutTransparency", path: "/transparency" }
    ]
  },
  {
    label: "Programmes",
    labelKey: "nav.programmes",
    path: "/programmes",
    children: [
      { label: "All Programmes", labelKey: "nav.allProgrammes", path: "/programmes" },
      { label: "Education Initiative", labelKey: "nav.eduInitiative", path: "/programmes/education-initiative" },
      { label: "Healthcare Awareness", labelKey: "nav.healthInitiative", path: "/programmes/healthcare-awareness" },
      { label: "Community Welfare", labelKey: "nav.welfareInitiative", path: "/programmes/community-welfare" }
    ]
  },
  { label: "Campaigns", labelKey: "nav.campaigns", path: "/campaigns" },
  { label: "News & Events", labelKey: "nav.news", path: "/news" },
  { label: "Gallery", labelKey: "nav.gallery", path: "/gallery" },
  { label: "Get Involved", labelKey: "nav.getInvolved", path: "/get-involved" },
  { label: "Contact", labelKey: "nav.contact", path: "/contact" }
];

export const footerLinks = {
  about: [
    { label: "About Organisation", labelKey: "footer.links.aboutOrg", path: "/about" },
    { label: "Our Team & Leadership", labelKey: "footer.links.teamLeadership", path: "/team" },
    { label: "Mission & Core Values", labelKey: "footer.links.missionValues", path: "/about#mission" },
    { label: "Trust & Governance", labelKey: "footer.links.trustGovernance", path: "/transparency" }
  ],
  programmes: [
    { label: "Education Initiatives", labelKey: "footer.links.eduInitiatives", path: "/programmes/education-initiative" },
    { label: "Healthcare Awareness", labelKey: "footer.links.healthAwareness", path: "/programmes/healthcare-awareness" },
    { label: "Community Welfare", labelKey: "footer.links.communityWelfare", path: "/programmes/community-welfare" },
    { label: "AMU Kishanganj Campaign", labelKey: "footer.links.amuCampaign", path: "/campaigns/amu-kishanganj-centre" }
  ],
  involvement: [
    { label: "Volunteer Registration", path: "/get-involved#volunteer" },
    { label: "Membership Application", path: "/get-involved#membership" },
    { label: "Support Our Mission", path: "/donate" },
    { label: "Contact & Inquiries", path: "/contact" }
  ],
  legal: [
    { label: "Privacy Policy", path: "/privacy-policy" },
    { label: "Terms & Conditions", path: "/terms" },
    { label: "Donation & Refund Policy", path: "/refund-policy" },
    { label: "Compliance & Documents", path: "/transparency" }
  ]
};
