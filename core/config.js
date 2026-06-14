/* ============================================================
   CONFIG ENGINE — config.js
   ALL customizable content lives here.
   Change this file to rebrand the entire template.
   Clients fill this out, you drop it in, site is 80% done.
   ============================================================ */

const CONFIG = {

  // --- BUSINESS INFO ---
  business: {
    name: "ProFlow Services",
    tagline: "Your Neighborhood Experts — Fast, Reliable, Guaranteed",
    phone: "(555) 234-5678",
    email: "hello@proflowservices.com",
    address: "123 Main Street, Springfield, IL 62701",
    license: "LIC #SW-9876543",
    hours: "Mon–Fri 7AM–7PM • Sat 8AM–4PM • 24/7 Emergency",
    founded: 2012,
    serviceArea: ["Springfield", "Oakwood", "Riverside", "Maple Grove", "Fairview"]
  },

  // --- HERO SECTION ---
  hero: {
    headline: "Quality Home Services,<br>Done Right the First Time",
    subheadline: "Licensed, insured professionals for plumbing, electrical, HVAC, and more. Same-day service available.",
    ctaPrimary: { text: "Get a Free Estimate", href: "#contact" },
    ctaSecondary: { text: "Call Now: (555) 234-5678", href: "tel:+15552345678" },
    heroImage: "assets/images/hero-bg.jpg",
    trustBadges: ["Licensed & Insured", "5-Star Rated", "Same-Day Service", "Upfront Pricing"]
  },

  // --- SERVICES ---
  services: {
    headline: "Everything Your Home Needs",
    subheadline: "One call solves it all. We handle the jobs other companies turn down.",
    list: [
      {
        icon: "🔧",
        title: "Plumbing",
        description: "Leak repair, drain cleaning, water heaters, pipe installation, and emergency plumbing.",
        link: "#contact"
      },
      {
        icon: "⚡",
        title: "Electrical",
        description: "Panel upgrades, rewiring, lighting installation, outlet repair, and safety inspections.",
        link: "#contact"
      },
      {
        icon: "❄️",
        title: "HVAC",
        description: "AC repair, furnace installation, duct cleaning, heat pumps, and seasonal maintenance.",
        link: "#contact"
      },
      {
        icon: "🔨",
        title: "General Repairs",
        description: "Drywall, painting, flooring, carpentry, deck repair, and home maintenance.",
        link: "#contact"
      },
      {
        icon: "🏠",
        title: "Roofing",
        description: "Leak repair, shingle replacement, gutter cleaning, inspection, and storm damage.",
        link: "#contact"
      },
      {
        icon: "🚿",
        title: "Remodeling",
        description: "Kitchen, bathroom, basement finishing — full renovation from design to cleanup.",
        link: "#contact"
      }
    ]
  },

  // --- WHY CHOOSE US ---
  whyUs: {
    headline: "Why Homeowners Choose Us",
    subheadline: "We're not the biggest — we're the best at what matters.",
    points: [
      { icon: "⏱️", title: "Same-Day Service", description: "We show up when we say we will. 97% on-time rate." },
      { icon: "💬", title: "Upfront Pricing", description: "You know the price before we start. No surprises, no hidden fees." },
      { icon: "🛡️", title: "Licensed & Insured", description: "Fully licensed, bonded, and insured for your peace of mind." },
      { icon: "⭐", title: "5-Star Rated", description: "350+ reviews averaging 4.9 stars across Google and Yelp." },
      { icon: "🏅", title: "12+ Years Experience", description: "Serving Springfield families since 2012 with pride." },
      { icon: "🔒", title: "Satisfaction Guaranteed", description: "Not happy? We'll make it right or your money back." }
    ]
  },

  // --- TESTIMONIALS ---
  testimonials: {
    headline: "What Our Customers Say",
    subheadline: "Real reviews from real homeowners in your neighborhood.",
    list: [
      {
        quote: "Fixed our burst pipe in under an hour on a Sunday night. Saved us thousands in water damage. Absolute lifesavers.",
        name: "Maria Gonzalez",
        location: "Springfield, IL",
        rating: 5,
        service: "Emergency Plumbing"
      },
      {
        quote: "Upgraded our entire electrical panel. Clean work, fair price, and they cleaned up every speck of dust after.",
        name: "James & Linda Carter",
        location: "Oakwood, IL",
        rating: 5,
        service: "Electrical"
      },
      {
        quote: "New HVAC system installed in one day. Our energy bill dropped 30% the next month. Couldn't be happier.",
        name: "Robert Chen",
        location: "Riverside, IL",
        rating: 5,
        service: "HVAC Installation"
      }
    ]
  },

  // --- PRICING / ESTIMATE ---
  pricing: {
    headline: "Simple, Transparent Pricing",
    subheadline: "No surprises. No hidden fees. Just honest work at fair prices.",
    note: "*Final pricing depends on scope. We always provide a written estimate before starting work.",
    tiers: [
      { name: "Diagnostic Visit", price: "$49", desc: "We diagnose the issue and give you a written quote. Fee credited toward any repair." },
      { name: "Standard Service", price: "$149+", desc: "Most common repairs. Includes parts, labor, and cleanup. 1-year warranty." },
      { name: "Major Installation", price: "Custom Quote", desc: "New systems, remodels, large projects. Detailed proposal with timeline." }
    ]
  },

  // --- CONTACT / CTA ---
  contact: {
    headline: "Ready to Get Started?",
    subheadline: "Fill out the form or call us. We typically respond within 15 minutes during business hours.",
    formspreeEndpoint: "https://formspree.io/f/your-form-id" // Replace with your Formspree endpoint
  },

  // --- FOOTER ---
  footer: {
    columns: [
      {
        title: "Services",
        links: ["Plumbing", "Electrical", "HVAC", "Roofing", "Remodeling", "General Repairs"]
      },
      {
        title: "Company",
        links: ["About Us", "Careers", "Service Area", "Blog", "Reviews"]
      },
      {
        title: "Support",
        links: ["Contact", "FAQ", "Warranty", "Privacy Policy", "Terms of Service"]
      }
    ],
    copyright: "ProFlow Services",
    social: {
      facebook: "#",
      instagram: "#",
      yelp: "#",
      google: "#"
    }
  },

  // --- SEO / META ---
  seo: {
    title: "ProFlow Services — Plumbing, Electrical & HVAC | Springfield, IL",
    description: "Licensed home services in Springfield, IL — plumbing, electrical, HVAC, roofing, and remodeling. Same-day service, upfront pricing. Call (555) 234-5678.",
    keywords: "plumber springfield, electrician springfield, hvac springfield, home repair, roofing, remodeling",
    ogImage: "assets/images/og-image.jpg"
  }
};

// Export for use in components
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
