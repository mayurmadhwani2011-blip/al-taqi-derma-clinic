export type Lang = "en" | "ar";
type Text = Record<Lang, string>;

export type DoctorId = "nourah" | "majed";

export const clinic = {
  phone: "+965 2264 1061",
  phoneHref: "tel:+96522641061",
  email: "info@altaqipolyclinic.com",
  directions: "https://maps.app.goo.gl/T4fYJDhiRpvdwsy99",
  map: "https://www.google.com/maps?q=29.3245213,48.0118032&z=17&output=embed",
  name: { en: "Al Taqi Poly Clinic", ar: "مستوصف التقي" } satisfies Text,
  address: {
    en: "T Tower, Sharhabil Bin Hasanah St, Kuwait",
    ar: "تي تاور، شارع شرحبيل بن حسنة، الكويت",
  } satisfies Text,
};

export const doctors: {
  id: DoctorId;
  name: Text;
  role: Text;
  bio: Text;
  points: Record<Lang, string[]>;
  image: string;
  whatsapp: string;
  instagram: string;
}[] = [
  {
    id: "nourah",
    name: { en: "Dr. Nourah Al-Sulaili", ar: "د. نورة الصليلي" },
    role: {
      en: "Consultant dermatologist and aesthetic specialist",
      ar: "استشارية الأمراض الجلدية والتجميل",
    },
    bio: {
      en: "Dermatology that combines medical precision with modern laser technology and non-surgical aesthetic procedures, for natural and safe results.",
      ar: "رعاية جلدية متقدمة تجمع بين الدقة الطبية، أحدث تقنيات الليزر، والإجراءات التجميلية غير الجراحية لتحقيق نتائج طبيعية وآمنة.",
    },
    points: {
      en: ["Internationally certified", "Aesthetic medicine and laser", "Extensive clinical experience"],
      ar: ["معتمدة دوليا", "خبرة متقدمة في التجميل والليزر", "خبرة سريرية واسعة"],
    },
    image: "/Dr_Nourah.png",
    whatsapp: "96550440877",
    instagram: "drnoraalsulaili",
  },
  {
    id: "majed",
    name: { en: "Dr. Majed Al Taqi, MD, FRCS(C)", ar: "د. ماجد التقي" },
    role: {
      en: "Consultant plastic and reconstructive surgeon",
      ar: "استشاري جراحة التجميل والترميم",
    },
    bio: {
      en: "Facial aesthetics, body contouring and complex reconstructive surgery, along with non-surgical aesthetic treatments.",
      ar: "تجميل الوجه، تنسيق القوام، والإجراءات الإصلاحية المتقدمة، بالإضافة إلى العلاجات التجميلية غير الجراحية.",
    },
    points: {
      en: ["Canadian board certified, FRCS(C)", "Surgical and non-surgical aesthetics", "Clinical and international experience"],
      ar: ["معتمد بالبورد الكندي", "خبرة في الجراحة والتجميل غير الجراحي", "خبرة سريرية ودولية واسعة"],
    },
    image: "/Dr_Majed.jpg",
    whatsapp: "96550440655",
    instagram: "draltaqi",
  },
];

export type Treatment = { id: string; name: Text; text: Text };

export const departments: {
  id: string;
  name: Text;
  image?: { src: string; alt: Text };
  treatments: Treatment[];
}[] = [
  {
    id: "skin",
    name: { en: "Skin", ar: "البشرة" },
    image: {
      src: "/services/dermatology-consultation.jpg",
      alt: { en: "A specialist examining a patient's skin", ar: "مختصة تفحص بشرة مريضة" },
    },
    treatments: [
      {
        id: "dermatology",
        name: { en: "Dermatology consultation", ar: "استشارة الجلدية" },
        text: {
          en: "A medical assessment and a plan for your skin's needs.",
          ar: "تقييم طبي متخصص لوضع خطة علاجية تناسب احتياجات بشرتك.",
        },
      },
      {
        id: "hydrafacial",
        name: { en: "Hydrafacial", ar: "الهيدرافيشل" },
        text: {
          en: "Deep cleansing and hydration for fresh, radiant skin.",
          ar: "تنظيف عميق وترطيب فوري يمنح البشرة إشراقة صحية.",
        },
      },
      {
        id: "mesotherapy",
        name: { en: "Mesotherapy", ar: "الميزوثيرابي" },
        text: {
          en: "A nourishing treatment for skin and hair.",
          ar: "علاج مغذ للبشرة والشعر يعزز الحيوية والإشراقة.",
        },
      },
    ],
  },
  {
    id: "face-body",
    name: { en: "Face and body, without surgery", ar: "الوجه والجسم بدون جراحة" },
    image: {
      src: "/services/laser-hair-removal.png",
      alt: { en: "A laser treatment with protective glasses", ar: "جلسة ليزر مع نظارات واقية" },
    },
    treatments: [
      {
        id: "fillers-botox",
        name: { en: "Fillers and Botox", ar: "الفيلر والبوتكس" },
        text: {
          en: "Enhances features and softens wrinkles naturally.",
          ar: "تعزيز الملامح وتقليل التجاعيد بنتائج طبيعية.",
        },
      },
      {
        id: "body-contouring",
        name: { en: "Body contouring", ar: "نحت الجسم بدون جراحة" },
        text: {
          en: "Sculpts and tightens the body without an operation.",
          ar: "تنسيق القوام وشد الجسم بدون تدخل جراحي.",
        },
      },
      {
        id: "skin-tightening",
        name: { en: "Skin tightening", ar: "شد البشرة غير الجراحي" },
        text: { en: "Improves firmness and elasticity.", ar: "تقنيات حديثة لشد البشرة وتحسين مرونتها." },
      },
      {
        id: "anti-aging",
        name: { en: "Anti-aging treatments", ar: "علاجات مكافحة علامات التقدم بالعمر" },
        text: {
          en: "Helps skin stay firm and naturally refreshed.",
          ar: "الحفاظ على شباب البشرة ومرونتها بمظهر طبيعي.",
        },
      },
    ],
  },
  {
    id: "surgery",
    name: { en: "Plastic surgery", ar: "الجراحة التجميلية" },
    treatments: [
      {
        id: "surgery-consultation",
        name: { en: "Cosmetic surgery consultation", ar: "استشارة الجراحات التجميلية" },
        text: {
          en: "Discuss your surgical options and agree a personal plan.",
          ar: "مناقشة الخيارات الجراحية ووضع خطة تناسب أهدافك الجمالية.",
        },
      },
      {
        id: "rhinoplasty",
        name: { en: "Rhinoplasty", ar: "عملية تجميل الأنف" },
        text: {
          en: "Nose reshaping focused on balance and natural harmony.",
          ar: "تحسين شكل الأنف مع الحفاظ على التناسق الطبيعي.",
        },
      },
    ],
  },
  {
    id: "hair",
    name: { en: "Hair", ar: "الشعر" },
    image: {
      src: "/services/prp-therapy.jpeg",
      alt: { en: "A scalp treatment", ar: "علاج لفروة الرأس" },
    },
    treatments: [
      {
        id: "hair-loss",
        name: { en: "Hair and hair loss treatments", ar: "علاج الشعر والتساقط" },
        text: {
          en: "Therapies that stimulate growth and strengthen follicles.",
          ar: "برامج متخصصة لتحفيز نمو الشعر وتقوية البصيلات.",
        },
      },
    ],
  },
];

export const faqs: Record<Lang, { q: string; a: string }[]> = {
  en: [
    {
      q: "Do you offer consultations in both Arabic and English?",
      a: "Yes. Our team supports both Arabic and English consultations for local and international patients.",
    },
    {
      q: "How soon can I get an appointment?",
      a: "Most consultations are available within 24 to 48 hours, depending on the doctor's schedule.",
    },
    {
      q: "What devices and products do you use?",
      a: "We use internationally approved devices and protocols with strict safety standards.",
    },
    {
      q: "Can I book an online consultation first?",
      a: "Yes. Online consultation is available for initial evaluation and treatment planning.",
    },
  ],
  ar: [
    {
      q: "هل تتوفر الاستشارات بالعربية والإنجليزية؟",
      a: "نعم. يقدم فريقنا الاستشارات باللغتين العربية والإنجليزية للمرضى من داخل الكويت وخارجها.",
    },
    {
      q: "متى يمكنني الحصول على موعد؟",
      a: "تتوفر معظم الاستشارات خلال 24 إلى 48 ساعة حسب جدول الطبيب.",
    },
    {
      q: "ما الأجهزة والمنتجات التي تستخدمونها؟",
      a: "نستخدم أجهزة وبروتوكولات معتمدة دوليا وفق معايير سلامة دقيقة.",
    },
    {
      q: "هل يمكنني حجز استشارة أونلاين أولا؟",
      a: "نعم. تتوفر الاستشارة الإلكترونية للتقييم الأولي ووضع خطة العلاج.",
    },
  ],
};

export const copy = {
  en: {
    nav: { services: "Services", doctors: "Doctors", about: "Clinic", contact: "Contact" },
    menu: "Menu",
    language: "العربية",
    theme: "Switch light or dark",
    title: "Your beauty, advanced medical care",
    intro: "Dermatology, laser, plastic surgery and aesthetics in Kuwait, led by two consultants under one roof.",
    book: "Book a consultation",
    bookShort: "Book",
    explore: "Tap a point on the portrait to find a treatment.",
    bookThis: "Book this treatment",
    preview: "Your WhatsApp message",
    seeServices: "See our services",
    heroAlt: "A woman with healthy, clear skin",
    servicesTitle: "Care for skin, face, body and hair",
    servicesIntro: "Choose a treatment to start your booking.",
    doctorsTitle: "Two specialists, one treatment journey",
    bookWith: { nourah: "Book with Dr. Nourah", majed: "Book with Dr. Majed" },
    aboutTitle: "Medical expertise with premium care",
    aboutText:
      "At Al Taqi Clinic, we combine medical expertise, advanced technology and premium care in dermatology, laser, and surgical and non-surgical aesthetics. Our team follows international standards to deliver results that are safe, natural and noticeable.",
    stepsTitle: "Your visit",
    steps: [
      ["Assessment", "We examine your concern and medical history."],
      ["Personal plan", "Your consultant explains the diagnosis and options."],
      ["Treatment", "Your session is carried out with precision and care."],
      ["Follow-up", "We check your progress and help maintain the result."],
    ],
    bookingTitle: "Book your appointment",
    bookingIntro: "Your request opens in WhatsApp. Send it, and our team will confirm your time.",
    doctor: "Doctor",
    treatment: "Treatment",
    treatmentAny: "Not sure yet",
    name: "Full name",
    phone: "Phone number",
    date: "Preferred date",
    datePick: "Choose a date",
    time: "Preferred time",
    timeAny: "Any time",
    times: ["Morning", "Afternoon", "Evening"],
    note: "Anything we should know? (optional)",
    submit: "Continue in WhatsApp",
    blocked: "WhatsApp did not open. Tap here to open it.",
    message: "New appointment request:",
    faqTitle: "Good to know",
    contactTitle: "Visit us",
    call: "Call",
    directions: "Get directions",
    hoursTitle: "Opening hours",
    hours: "Saturday to Thursday, 9:00 AM to 9:00 PM",
    closed: "Closed on Friday",
    map: "Map showing the clinic",
    whatsapp: "Chat on WhatsApp",
    whatsappTitle: "Who would you like to message?",
    rights: "All rights reserved.",
    skip: "Skip to content",
  },
  ar: {
    nav: { services: "الخدمات", doctors: "الأطباء", about: "العيادة", contact: "التواصل" },
    menu: "القائمة",
    language: "English",
    theme: "تبديل الوضع الفاتح أو الداكن",
    title: "جمالك… بعناية طبية متقدمة",
    intro: "الجلدية والليزر وجراحة التجميل والعناية التجميلية في الكويت، بإشراف استشاريين اثنين تحت سقف واحد.",
    book: "احجز استشارة",
    bookShort: "احجز",
    explore: "اضغط على نقطة في الصورة لاكتشاف العلاج.",
    bookThis: "احجز هذا العلاج",
    preview: "رسالتك في واتساب",
    seeServices: "استعرض الخدمات",
    heroAlt: "امرأة ببشرة صحية وصافية",
    servicesTitle: "عناية بالبشرة والوجه والجسم والشعر",
    servicesIntro: "اختر العلاج لبدء الحجز.",
    doctorsTitle: "اختصاصان ورحلة علاجية متكاملة",
    bookWith: { nourah: "احجز مع د. نورة", majed: "احجز مع د. ماجد" },
    aboutTitle: "خبرة طبية ورعاية راقية",
    aboutText:
      "في مستوصف التقي، نجمع بين الخبرة الطبية، التقنيات الحديثة، والرعاية الراقية لنقدم تجربة متكاملة في الجلدية، الليزر، والتجميل الجراحي وغير الجراحي. يعمل فريقنا الطبي وفق أحدث المعايير العالمية لتحقيق نتائج آمنة، طبيعية، وملموسة.",
    stepsTitle: "زيارتك",
    steps: [
      ["التقييم", "نفحص حالتك ونراجع تاريخك الطبي."],
      ["خطة مخصصة", "يشرح لك الاستشاري التشخيص والخيارات."],
      ["العلاج", "تنفذ جلستك بدقة وعناية."],
      ["المتابعة", "نتابع تقدمك ونساعدك في الحفاظ على النتيجة."],
    ],
    bookingTitle: "احجز موعدك",
    bookingIntro: "سيُفتح طلبك في واتساب. أرسله وسيؤكد فريقنا موعدك.",
    doctor: "الطبيب",
    treatment: "العلاج",
    treatmentAny: "لست متأكدا بعد",
    name: "الاسم الكامل",
    phone: "رقم الهاتف",
    date: "التاريخ المفضل",
    datePick: "اختر التاريخ",
    time: "الوقت المفضل",
    timeAny: "أي وقت",
    times: ["صباحا", "بعد الظهر", "مساء"],
    note: "هل هناك ما يجب أن نعرفه؟ (اختياري)",
    submit: "المتابعة في واتساب",
    blocked: "لم يُفتح واتساب. اضغط هنا لفتحه.",
    message: "طلب حجز موعد جديد:",
    faqTitle: "معلومات مهمة",
    contactTitle: "زورونا",
    call: "اتصل",
    directions: "عرض الاتجاهات",
    hoursTitle: "ساعات العمل",
    hours: "من السبت إلى الخميس، 9:00 صباحا إلى 9:00 مساء",
    closed: "مغلق يوم الجمعة",
    map: "خريطة موقع العيادة",
    whatsapp: "تواصل عبر واتساب",
    whatsappTitle: "مع من تود التواصل؟",
    rights: "جميع الحقوق محفوظة.",
    skip: "انتقل إلى المحتوى",
  },
};
