import type { Dictionary } from "@/i18n/dictionaries";

// English content — mirrors the German dictionary structure.
export const en: Dictionary = {
  meta: {
    localeLabel: "English",
    nav: {
      home: "Home",
      leistungen: "Services",
      preise: "Pricing",
      ueberUns: "About",
      team: "Team",
      faq: "FAQ",
      kontakt: "Contact",
      blog: "News",
      jobs: "Careers",
      impressum: "Imprint",
      datenschutz: "Privacy",
    },
    cta: {
      quote: "Request a quote",
      whatsapp: "WhatsApp",
      call: "Call us",
      contact: "Get in touch",
      more: "Learn more",
      allServices: "All services",
      toContact: "Go to contact",
    },
    labels: {
      phone: "Phone",
      email: "Email",
      address: "Address",
      hours: "Opening hours",
      monFri: "Mon – Fri",
      sat: "Sat",
      sun: "Sun",
      closed: "closed",
      menu: "Menu",
      close: "Close",
      openWhatsapp: "Open WhatsApp chat",
    },
  },

  home: {
    hero: {
      eyebrow: "Used tyre export worldwide – since 1988",
      title: "Inspected used tyres.\nExported worldwide.",
      subtitle:
        "TIREX is your reliable partner for the wholesale and export of inspected used tyres. 37 years of experience, a six-stage quality check and shipping to more than 100 countries.",
      ctaPrimary: "Request a quote",
      ctaWhatsapp: "Ask via WhatsApp",
      whatsappPrefill:
        "Hello TIREX, I'm interested in your used tyres. Could you send me a quote?",
    },
    stats: [
      { value: "1988", label: "Founded" },
      { value: "37+", label: "Years of experience" },
      { value: "100+", label: "Export countries" },
      { value: "6", label: "Quality check stages" },
    ],
    intro: {
      title: "Your wholesaler for inspected used tyres",
      text: "Since 1988, TIREX has specialised in sorting and exporting used tyres worldwide. We buy, inspect to a strict standard, classify into A, B and C grades and load them ready for shipment into containers. Dealers and buyers in more than 100 countries receive reliable goods with full documentation.",
    },
    services: {
      title: "Our services",
      subtitle: "Three areas, one standard: inspected quality.",
      items: [
        {
          slug: "export",
          title: "Used tyre export",
          text: "Worldwide shipping of sorted used tyres to over 100 countries – including container loading and full export documentation.",
        },
        {
          slug: "ankauf",
          title: "Purchase & sorting",
          text: "We buy used tyres and sort them into A, B and C grades using our six-stage inspection process.",
        },
        {
          slug: "recycling",
          title: "Disposal & recycling",
          text: "Proper acceptance, disposal and recycling of end-of-life tyres – environmentally responsible and documented.",
        },
      ],
    },
    process: {
      title: "Six stages to export quality",
      subtitle: "Every tyre goes through the same documented inspection.",
      steps: [
        {
          title: "Visual inspection",
          text: "Checking for cracks, damage, repairs and remaining tread depth.",
        },
        {
          title: "DOT number check",
          text: "Age and origin are verified and recorded via the DOT marking.",
        },
        {
          title: "Air-tightness test",
          text: "Pressure and leak testing confirm the tyre is ready for use.",
        },
        {
          title: "Balance test",
          text: "Checking concentricity and running smoothness by balancing.",
        },
        {
          title: "Sorting",
          text: "Classification into A, B and C grade by condition and tread.",
        },
        {
          title: "Cleaning",
          text: "Professional cleaning for presentable, ship-ready goods.",
        },
      ],
    },
    brands: {
      title: "We trade tyres of all leading brands",
      subtitle:
        "Premium and standard brands from inspected stock – sorted to your requirements.",
    },
    why: {
      title: "Why TIREX",
      points: [
        {
          title: "37 years of experience",
          text: "Specialised in used tyre export since 1988.",
        },
        {
          title: "Inspected quality",
          text: "Six-stage inspection and clear A/B/C classification.",
        },
        {
          title: "Worldwide shipping",
          text: "Container loading and full export documentation to 100+ countries.",
        },
        {
          title: "Personally available",
          text: "Direct line via WhatsApp, phone and email – fast replies.",
        },
      ],
    },
    finalCta: {
      title: "Ready to send your enquiry?",
      text: "Tell us which tyres you're looking for or offering – we usually reply within one business day.",
      whatsappPrefill: "Hello TIREX, I'd like to send an enquiry. It's about:",
    },
  },

  leistungen: {
    hero: {
      eyebrow: "Services",
      title: "From purchase to worldwide export",
      subtitle:
        "Inspected used tyres, clear classification and reliable handling – all from one source.",
    },
    services: [
      {
        title: "Used tyre export",
        lead: "We reliably export sorted used tyres to over 100 countries. From classification to container loading, we handle the entire process.",
        bullets: [
          "Worldwide shipping to over 100 countries",
          "Professional container loading",
          "Full export documentation",
          "A, B and C range in bulk quantities",
          "Car, van and truck tyres",
        ],
        whatsappPrefill:
          "Hello TIREX, I'm interested in exporting used tyres. My destination country is:",
      },
      {
        title: "Purchase & sorting",
        lead: "Got used tyres to sell? We buy, inspect to our six-stage standard and classify transparently into A, B and C quality.",
        bullets: [
          "Purchase of used tyres in any quantity",
          "Six-stage quality check",
          "Transparent A/B/C classification",
          "Fair, market-based terms",
          "Fast processing",
        ],
        whatsappPrefill:
          "Hello TIREX, I'd like to sell used tyres. It concerns:",
      },
      {
        title: "Disposal & recycling",
        lead: "End-of-life tyres that are no longer exportable are accepted properly and passed on for environmentally responsible recovery.",
        bullets: [
          "Proper acceptance of end-of-life tyres",
          "Environmentally responsible disposal",
          "Recycling of non-exportable tyres",
          "Documented recovery",
        ],
        whatsappPrefill:
          "Hello TIREX, I have end-of-life tyres for disposal. It concerns:",
      },
    ],
    classes: {
      title: "Our quality grades",
      items: [
        {
          tag: "A",
          title: "Grade A",
          text: "High remaining tread, very good overall condition – ideal for resale.",
        },
        {
          tag: "B",
          title: "Grade B",
          text: "Solid condition with good remaining tread – reliable used goods.",
        },
        {
          tag: "C",
          title: "Grade C",
          text: "Functional goods for price-focused markets and further processing.",
        },
      ],
    },
  },

  preise: {
    hero: {
      eyebrow: "Pricing & terms",
      title: "Pricing on request – fair and quantity-based",
      subtitle:
        "In used tyre export, the price depends on quantity, quality grade and destination. Tell us your plan – you'll receive a concrete, no-obligation quote.",
    },
    note: "Note: detailed price lists will follow once final terms are agreed. Until then, we prepare every quote individually.",
    need: {
      title: "What we need for your quote",
      items: [
        "Desired quantity (units or containers)",
        "Quality grade (A, B, C or mixed)",
        "Tyre type (car, van, truck)",
        "Destination country / delivery address",
      ],
    },
    cta: {
      title: "Request a no-obligation quote now",
      text: "The fastest way is via WhatsApp – or use the contact form.",
      whatsappPrefill:
        "Hello TIREX, I'd like to request a quote. Quantity / grade / destination:",
    },
  },

  ueberUns: {
    hero: {
      eyebrow: "About us",
      title: "At home in tyres since 1988",
      subtitle:
        "What began as specialised tyre export is today a well-rehearsed operation with a clear quality promise.",
    },
    story: {
      title: "Our story",
      paragraphs: [
        "TIREX was founded in 1988 and has specialised in used tyre export from the very start. Over more than 37 years, we have built supply relationships in more than 100 countries.",
        "Our standard has stayed the same over the years: only goods that have passed our six-stage quality check leave our warehouse. That way, our buyers worldwide always know what they're getting.",
      ],
    },
    founder: {
      name: "Aldiwani Ababakr",
      role: "Owner & Founder",
      quote:
        "Quality is decided in the details. That's why we inspect every tyre before it leaves the container.",
      photoNote: "Photo to follow – original to be provided by the client.",
    },
    values: {
      title: "What we stand for",
      items: [
        {
          title: "Reliability",
          text: "We keep our word – for more than three decades.",
        },
        {
          title: "Inspected quality",
          text: "Six inspection stages and clear classification instead of surprises.",
        },
        {
          title: "International reach",
          text: "Routine export handling to more than 100 countries.",
        },
        {
          title: "Responsibility",
          text: "Non-exportable tyres are passed on for environmentally responsible recovery.",
        },
      ],
    },
  },

  team: {
    hero: {
      eyebrow: "Team",
      title: "The people behind TIREX",
      subtitle:
        "A well-rehearsed team with decades of experience in tyre export.",
    },
    intro:
      "From purchase and quality inspection to container loading – at TIREX every step fits together.",
    members: [
      {
        name: "Aldiwani Ababakr",
        role: "Owner & Founder",
        text: "Founded TIREX in 1988 and still runs the business today with a clear focus on quality.",
      },
      {
        name: "Quality inspection team",
        role: "Sorting & classification",
        text: "Responsible for the six-stage inspection process and the A/B/C grading.",
      },
      {
        name: "Export & logistics team",
        role: "Loading & documentation",
        text: "Takes care of container loading, shipping and complete export papers.",
      },
    ],
    note: "Team names and photos will be added once provided by the client.",
  },

  faq: {
    hero: {
      eyebrow: "Frequently asked",
      title: "Answers at a glance",
      subtitle: "Can't find your question? Just message us on WhatsApp.",
    },
    items: [
      {
        q: "Which countries does TIREX export to?",
        a: "We export worldwide to more than 100 countries. Tell us your destination – we'll check the handling and share the terms.",
      },
      {
        q: "Are there minimum order quantities?",
        a: "We mainly work in B2B wholesale, often in container or bulk quantities. We agree the exact quantity individually with you.",
      },
      {
        q: "How does the quality check work?",
        a: "Every tyre goes through six stages: visual inspection, DOT check, air-tightness test, balance test, sorting and cleaning.",
      },
      {
        q: "What do grades A, B and C mean?",
        a: "The grades describe condition and remaining tread: grade A has the highest remaining tread, grade B is solid used goods, grade C is functional goods for price-focused markets.",
      },
      {
        q: "Do you handle export documentation?",
        a: "Yes. We take care of container loading and provide the complete export documentation.",
      },
      {
        q: "Can I deliver end-of-life tyres for disposal?",
        a: "Yes. Non-exportable tyres are accepted properly and passed on for environmentally responsible recovery.",
      },
      {
        q: "How do I get a quote?",
        a: "The fastest way is via WhatsApp or our contact form. Tell us quantity, quality grade and destination – you'll receive a no-obligation quote.",
      },
      {
        q: "How quickly will I get a reply?",
        a: "Usually within one business day. Via WhatsApp it's often even faster.",
      },
    ],
  },

  kontakt: {
    hero: {
      eyebrow: "Contact",
      title: "Let's talk about your tyres",
      subtitle:
        "Whether export, purchase or disposal – get in touch with our experienced team. We're happy to advise you.",
    },
    channels: {
      title: "Direct line",
      whatsappTitle: "WhatsApp",
      whatsappText: "Fastest reply – straight to the phone.",
      phoneTitle: "Phone",
      phoneText: "Personal advice during opening hours.",
      emailTitle: "Email",
      emailText: "For detailed enquiries and documents.",
      whatsappPrefill: "Hello TIREX, I have an enquiry about your tyres:",
    },
    form: {
      title: "Enquiry form",
      name: "Name",
      company: "Company (optional)",
      email: "Email",
      phone: "Phone (optional)",
      country: "Destination / location",
      interest: "Your enquiry",
      interestOptions: [
        "Buy / export tyres",
        "Sell tyres",
        "Disposal & recycling",
        "Other",
      ],
      quantity: "Quantity (optional)",
      message: "Your message",
      messagePlaceholder: "Briefly describe your enquiry …",
      consent:
        "I have read the privacy policy and consent to the processing of my data to handle my enquiry.",
      submit: "Send enquiry",
      submitting: "Sending …",
      successTitle: "Thank you!",
      successText:
        "Your enquiry has been received. We usually reply within one business day.",
      errorText:
        "Something went wrong. Please try again or message us directly on WhatsApp.",
      required: "Required field",
      invalidEmail: "Please enter a valid email address.",
    },
    mapTitle: "How to find us",
  },

  blog: {
    hero: {
      eyebrow: "News",
      title: "Knowledge around used tyres",
      subtitle:
        "Insights into quality, export and sustainability from 37 years of practice.",
    },
    readMore: "Read more",
    readingTime: "min read",
    backToBlog: "Back to overview",
    posts: [
      {
        slug: "abc-klassen-erklaert",
        title: "Grades A, B and C: how we assess used tyres",
        date: "2026-05-20",
        readingTime: 4,
        excerpt:
          "What's behind the classification of used tyres? We explain what matters in remaining tread and condition.",
        body: [
          "Classification into grades A, B and C is the basis for fair trade in used tyres. It creates transparency for buyers and sellers alike.",
          "Grade A tyres have the highest remaining tread and a very good overall condition. They are ideal for direct resale.",
          "Grade B describes solid used goods with good remaining tread. Grade C is functional goods for price-focused markets or further processing.",
          "At TIREX, every tyre goes through our six-stage inspection process before grading – from visual inspection to cleaning.",
        ],
      },
      {
        slug: "nachhaltigkeit-reifen-recycling",
        title: "A second life instead of waste: sustainability in tyre export",
        date: "2026-04-08",
        readingTime: 3,
        excerpt:
          "Reuse considerably extends the life of tyres – and saves resources. A look at the cycle.",
        body: [
          "Every tyre that gets a second life saves resources and avoids waste. Exporting inspected used tyres is therefore also a contribution to sustainability.",
          "Tyres that pass our quality check are sorted and exported. Whatever is no longer exportable is passed on for proper, environmentally responsible recovery.",
          "This keeps as much material as possible in the cycle – in the spirit of a responsible tyre economy.",
        ],
      },
    ],
  },

  jobs: {
    hero: {
      eyebrow: "Careers",
      title: "Become part of TIREX",
      subtitle:
        "We grow with experienced and motivated hands. Even without an open role, we'd be glad to receive your speculative application.",
    },
    openTitle: "Current openings",
    openEmpty:
      "There are currently no advertised positions. Speculative applications are always welcome.",
    whyTitle: "What we offer",
    why: [
      "Established business with over 37 years of experience",
      "Well-rehearsed team and short decision paths",
      "International working environment",
      "Hands-on work instead of standstill",
    ],
    cta: {
      title: "Send a speculative application",
      text: "Tell us briefly what you bring – easiest via WhatsApp or email.",
      whatsappPrefill:
        "Hello TIREX, I'm interested in working with you. About me:",
    },
  },

  impressum: {
    title: "Imprint",
    sections: [
      {
        heading: "Information pursuant to § 5 TMG",
        lines: [
          "TIREX – owner Aldiwani Ababakr",
          "Berßeller Straße 10a",
          "38835 Osterwieck OT Schauen",
          "Germany",
        ],
      },
      {
        heading: "Represented by",
        lines: ["Aldiwani Ababakr"],
      },
      {
        heading: "Contact",
        lines: ["Phone: +49 179 116 4536", "Email: info@tirexreifen.de"],
      },
      {
        heading: "VAT ID",
        lines: [
          "VAT identification number pursuant to § 27 a UStG: to be added.",
        ],
      },
      {
        heading: "Consumer dispute resolution",
        lines: [
          "We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.",
        ],
      },
    ],
    note: "Note: this imprint is a draft based on the available data. Please have it reviewed legally before publication (e.g. VAT ID, commercial register, supervisory authority where applicable).",
  },

  datenschutz: {
    title: "Privacy Policy",
    intro:
      "Protecting your personal data is important to us. Below we inform you about the processing of your data when visiting this website.",
    sections: [
      {
        heading: "1. Controller",
        body: [
          "The controller for data processing is TIREX – owner Aldiwani Ababakr, Berßeller Straße 10a, 38835 Osterwieck OT Schauen, email: info@tirexreifen.de.",
        ],
      },
      {
        heading: "2. Hosting",
        body: [
          "This website is hosted by a service provider. When the pages are accessed, technically necessary server log files (e.g. IP address, date, time, requested file) are processed. The legal basis is our legitimate interest in the secure operation of the website (Art. 6(1)(f) GDPR).",
        ],
      },
      {
        heading: "3. Contact form",
        body: [
          "If you send us an enquiry via the contact form, we process the data you provide to handle your enquiry (Art. 6(1)(b) and (f) GDPR). The data is not passed on to third parties without your consent.",
        ],
      },
      {
        heading: "4. Contact via WhatsApp",
        body: [
          "If you contact us via WhatsApp, the privacy terms of WhatsApp (Meta Platforms Ireland Ltd.) additionally apply. Please note that data may also be processed outside the EU. Only use WhatsApp if you agree to this.",
        ],
      },
      {
        heading: "5. Google Maps",
        body: [
          "To display our location, we embed Google Maps (Google Ireland Ltd.). When the map loads, your IP address may be transmitted to Google. The legal basis is our legitimate interest in an appealing presentation (Art. 6(1)(f) GDPR).",
        ],
      },
      {
        heading: "6. Your rights",
        body: [
          "You have the right to access, rectification, erasure, restriction of processing, data portability and a right to object. You may also lodge a complaint with a data protection supervisory authority.",
        ],
      },
    ],
    note: "Note: this privacy policy is a draft and does not replace legal advice. Please adapt it to the services actually used and have it reviewed before publication.",
  },

  footer: {
    tagline: "Inspected used tyres – exported worldwide since 1988.",
    colServices: "Services",
    colCompany: "Company",
    colLegal: "Legal",
    colContact: "Contact",
    rights: "All rights reserved.",
    madeBy:
      "Made with ❤️ by SUPERBRAND.marketing – Dein Superheld für deine Werbung.",
  },

  notFound: {
    title: "Page not found",
    text: "This page doesn't exist (anymore). Return to the homepage.",
    cta: "To homepage",
  },
};
