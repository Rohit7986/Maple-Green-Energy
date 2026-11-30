// Site-wide content: navigation, contact details, social links and footer copy.
// Update this file for yearly content changes.

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const site = {
  name: "Maple Green Energy",
  url: "https://maplegreenenergy.com",
  tagline: "Leading the Way to a Sustainable Future",
  description:
    "Maple Green Energy is a clean energy company focused on hydrogen, including hydrogen production from crop and forest residues through biomass gasification.",
  email: "info@maplegreenenergy.com",
  offices: [
    {
      label: "San Jose",
      lines: ["3750 McKee Road", "San Jose, CA, USA"],
      mapQuery: "3750 McKee Road, San Jose, CA",
    },
    {
      label: "Surrey",
      lines: ["201-13049 76 Avenue", "Surrey, BC, Canada"],
      mapQuery: "201-13049 76 Avenue, Surrey, BC",
    },
  ],
  social: {
    // TODO: confirm which LinkedIn URL is the real company page.
    linkedin: "https://www.linkedin.com/company/maplegreenenergy/",
    youtube: "https://www.youtube.com/@MapleGreenEnergy",
  },
  footerBlurb:
    "Maple Green Energy is where innovation meets sustainability. We're on a mission to change the way we interact with the environment and create a greener, brighter future for generations to come.",
  credit: { label: "Impeccable Technology Solutions Inc", href: "https://itsinc.ca/" },
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  {
    label: "News and Resources",
    href: "/news-and-resources/",
    children: [{ label: "FAQ", href: "/faq/" }],
  },
  {
    label: "Technology",
    href: "/technology/",
    children: [
      { label: "Hydrogen", href: "/hydrogen/" },
      {
        label: "Benefits of Hydrogen Vehicles over Battery",
        href: "/benefits-of-hydrogen-vehicles-over-battery/",
      },
    ],
  },
  { label: "Contact", href: "/contact/" },
];

export const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about/" },
      { label: "Technology", href: "/technology/" },
      { label: "Hydrogen", href: "/hydrogen/" },
      { label: "News and Resources", href: "/news-and-resources/" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "FAQ", href: "/faq/" },
      {
        label: "Benefits of Hydrogen Vehicles over Battery",
        href: "/benefits-of-hydrogen-vehicles-over-battery/",
      },
      { label: "Contact Us", href: "/contact/" },
    ],
  },
];
