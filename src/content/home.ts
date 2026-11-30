// Homepage copy. Text comes from the original site, tidied up.
// Sections marked "new" replace placeholder content that was on the old site.

export const home = {
  hero: {
    eyebrow: "Clean hydrogen energy",
    title: "Leading the Way to a Sustainable Future",
    text: "Powering sustainable communities together, building a greener future.",
    primary: { label: "Get Started", href: "/contact/" },
    secondary: { label: "Why Hydrogen?", href: "/hydrogen/" },
  },
  about: {
    eyebrow: "About us",
    title: "Empowering a Sustainable Future",
    lead: "Empowering Tomorrow with Sustainable Energy Today.",
    text: "At Maple Green Energy, we are committed to ushering in a new era of clean and sustainable energy solutions. Our passion lies in harnessing the power of nature to create a greener, more sustainable world for generations to come.",
    cta: { label: "Discover More", href: "/about/" },
  },
  story: {
    eyebrow: "Our story",
    title: "From Crop Burning to Clean Hydrogen",
    problem: {
      label: "The problem we saw",
      text: "Our founders live in California and have roots in the Punjab region, where crop and forest burning is a common concern. The air pollution it causes affects health, the environment and the economy, and hits vulnerable communities hardest.",
    },
    pathway: {
      label: "The pathway we champion",
      text: "Biomass gasification turns crop residues such as wheat straw and corn stover into hydrogen using heat, steam and oxygen, without combustion. Because growing biomass removes carbon dioxide from the atmosphere, net emissions can be low.",
    },
    cta: { label: "Explore the Technology", href: "/technology/" },
  },
  hydrogen: {
    eyebrow: "Green technology solutions",
    title: "Why Hydrogen?",
    paragraphs: [
      "Hydrogen, often referred to as the “fuel of the future,” is at the forefront of clean energy innovation. At Maple Green Energy, we believe in the potential of hydrogen to revolutionize the energy landscape.",
      "Its zero emissions at the point of use, versatility, efficient storage, scalability and global support make it a key player in building a sustainable, low-carbon future.",
    ],
    benefits: [
      "Zero emissions at point of use",
      "Versatility",
      "Energy storage",
      "Scalability",
      "Decentralization",
      "Global collaboration",
    ],
    cta: { label: "Read More", href: "/hydrogen/" },
  },
  whyUs: {
    eyebrow: "Why choose us",
    title: "Why Choose Maple Green Energy?",
    lead: "Lighting the way to a sustainable future.",
    text: "Choose Maple Green Energy for a greener, cost-efficient future. Expertise, innovation and eco-responsibility define us.",
    // new: values replace the placeholder testimonials
    values: [
      {
        title: "Innovation",
        text: "We harness technology to find cleaner, smarter ways to produce and use energy.",
      },
      {
        title: "Sustainability",
        text: "We work to reduce carbon footprints and protect the planet for future generations.",
      },
      {
        title: "Integrity",
        text: "We act with honesty and transparency in every project and partnership.",
      },
    ],
  },
  insights: {
    eyebrow: "Insight",
    title: "Latest from News and Resources",
    viewAll: { label: "View all resources", href: "/news-and-resources/" },
    items: [
      {
        title: "Benefits of Hydrogen Vehicles over Battery",
        text: "Why fuel cell electric vehicles can outperform battery EVs on range, refuelling time and cold-weather performance.",
        href: "/benefits-of-hydrogen-vehicles-over-battery/",
        image: "/images/ev-charging.jpg",
        imageAlt: "Electric vehicle charging at a green energy station",
        tag: "Vehicles",
      },
      {
        title: "Hydrogen Production via Biomass Gasification",
        text: "How heat, steam and oxygen convert crop and forest residues into hydrogen without combustion.",
        href: "/technology/",
        image: "/images/hydrogen-storage.jpg",
        imageAlt: "Hydrogen storage tanks beside solar panels and wind turbines",
        tag: "Technology",
      },
      {
        title: "Hydrogen as a Fuel: Your Questions Answered",
        text: "Clear answers on how hydrogen is produced, stored and used in fuel cells, and where it is heading.",
        href: "/faq/",
        image: "/images/hydrogen-pipeline-homes.jpg",
        imageAlt: "Hydrogen pipeline running past a row of homes",
        tag: "FAQ",
      },
    ],
  },
  cta: {
    title: "Join Us in Building a Sustainable Future",
    text: "Maple Green Energy invites you to join us in making a positive impact on the environment. Together, we can reduce carbon emissions, decrease reliance on fossil fuels, and create a sustainable future for all.",
    button: { label: "Get Started", href: "/contact/" },
  },
};
