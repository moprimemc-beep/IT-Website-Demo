export interface Dictionary {
  meta: {
    titleSuffix: string;
    defaultDescription: string;
  };
  skipLink: string;
  nav: {
    links: { label: string; href: string }[];
    cta: string;
    menuOpen: string;
    menuClose: string;
  };
  footer: {
    servicesHeading: string;
    companyHeading: string;
    contactHeading: string;
    companyLinks: { label: string; href: string }[];
    legalLinks: { label: string; href: string }[];
    copyright: string;
  };
  languageSwitcher: {
    label: string;
  };
  hero: {
    metaLine: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  clientsStrip: {
    label: string;
  };
  brandStatement: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };
  servicesOverview: {
    eyebrow: string;
    title: string;
    learnMore: string;
  };
  stats: {
    eyebrow: string;
    title: string;
  };
  process: {
    eyebrow: string;
    title: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
  };
  caseStudiesPreview: {
    eyebrow: string;
    title: string;
    allLink: string;
    caseStudyLabel: string;
  };
  cta: {
    defaultTitle: string;
    defaultDescription: string;
    orCall: string;
  };
  pages: {
    leistungen: {
      metaTitle: string;
      metaDescription: string;
      eyebrow: string;
      title: string;
      description: string;
      serviceLabel: string;
      requestLabel: string;
      ctaTitle: string;
      ctaDescription: string;
    };
    loesungen: {
      metaTitle: string;
      metaDescription: string;
      eyebrow: string;
      title: string;
      description: string;
      areasEyebrow: string;
      areasTitle: string;
      industriesEyebrow: string;
      industriesTitle: string;
      industriesIntro: string;
      ctaTitle: string;
      ctaDescription: string;
    };
    ueberUns: {
      metaTitle: string;
      metaDescription: string;
      eyebrow: string;
      title: string;
      description: string;
      chapter01Label: string;
      missionHeading: string;
      missionText: string;
      chapter02Label: string;
      visionHeading: string;
      visionText: string;
      chapter03Label: string;
      valuesTitle: string;
      chapter04Label: string;
      teamTitle: string;
      chapter05Label: string;
      locationHeading: string;
      locationText: string;
      ctaTitle: string;
      ctaDescription: string;
    };
    referenzen: {
      metaTitle: string;
      metaDescription: string;
      eyebrow: string;
      title: string;
      description: string;
      resultLabel: string;
      ctaTitle: string;
      ctaDescription: string;
    };
    karriere: {
      metaTitle: string;
      metaDescription: string;
      eyebrow: string;
      title: string;
      description: string;
      benefitsEyebrow: string;
      benefitsTitle: string;
      openPositionsEyebrow: string;
      openPositionsTitle: string;
      detailsLabel: string;
      ctaTitle: string;
      ctaDescription: string;
      jobDetail: {
        backLink: string;
        requirementsHeading: string;
        interestedHeading: string;
        interestedText: string;
        applyButton: string;
        applicationSubject: string;
        ctaTitle: string;
        ctaDescription: string;
      };
    };
    blog: {
      metaTitle: string;
      metaDescription: string;
      eyebrow: string;
      title: string;
      description: string;
      dateLocale: string;
      article: {
        backLink: string;
        ctaTitle: string;
        ctaDescription: string;
      };
    };
    kontakt: {
      metaTitle: string;
      metaDescription: string;
      eyebrow: string;
      title: string;
      description: string;
      addressLabel: string;
      phoneLabel: string;
      emailLabel: string;
      supportSuffix: string;
      hoursLabel: string;
      mapsLink: string;
      faqEyebrow: string;
      faqTitle: string;
      form: {
        nameLabel: string;
        companyLabel: string;
        emailLabel: string;
        phoneLabel: string;
        subjectLabel: string;
        messageLabel: string;
        subjects: string[];
        privacyPrefix: string;
        privacyLinkText: string;
        privacySuffix: string;
        submit: string;
        submitting: string;
        successTitle: string;
        successText: string;
        errorText: string;
      };
    };
    impressum: {
      metaTitle: string;
      title: string;
      subtitle: string;
      sections: { heading: string; body: string[] }[];
      disclaimer: string;
    };
    datenschutz: {
      metaTitle: string;
      title: string;
      sections: { heading: string; body: string[] }[];
      disclaimer: string;
    };
    notFound: {
      eyebrow: string;
      title: string;
      description: string;
      homeButton: string;
      servicesButton: string;
      contactLink: string;
    };
  };
  validation: {
    nameRequired: string;
    emailInvalid: string;
    subjectRequired: string;
    messageMin: string;
    privacyRequired: string;
  };
}
