import { OfferItem, getLocalizedOffer } from './joodData';

export interface VendorOfferItem {
  id: string;
  title: string;
  titleAr: string;
  savings: string;
  savingsAr: string;
  validity: string;
  validityAr: string;
  branchIds?: string[];
}

export interface VendorBranchLocation {
  id: string;
  name: string;
  nameAr: string;
  address: string;
  addressAr: string;
  distanceKm: number;
  hours: string;
}

export interface SubCategoryVendor {
  id: string;
  offerId: string;
  name: string;
  nameAr: string;
  address: string;
  addressAr: string;
  distanceKm: number;
  rating: number;
  ratingCount: number;
  offersCount: number;
  trending?: boolean;
  logoImage?: string;
  logoTileBg?: string;
  initials: string;
  badgeColor: string;
  offerSummary: string;
  offerSummaryAr: string;
  phone: string;
  openUntil: string;
  openUntilAr: string;
  locations: VendorBranchLocation[];
  offers: VendorOfferItem[];
  about: string;
  aboutAr: string;
  mainCategoryId?: string;
}

const parseDistanceKm = (raw?: string): number => {
  if (!raw) return 99;
  const match = raw.match(/(\d+(?:\.\d+)?)\s*km/i);
  return match ? parseFloat(match[1]) : 99;
};

const CURATED_SUB_SUB_VENDORS: Record<string, SubCategoryVendor[]> = {
  'ladies-spa': [
    {
      id: 'vendor-divalounge',
      offerId: 'zulal-wellness',
      name: 'DivaLounge Spa',
      nameAr: 'ديفالاونج سبا',
      address: 'Al Waab Street, near Villaggio Mall, Doha',
      addressAr: 'شارع الوعب، بالقرب من فيلاجيو مول، الدوحة',
      distanceKm: 1.4,
      rating: 4.7,
      ratingCount: 134,
      offersCount: 3,
      trending: true,
      logoImage: '/assets/vendors/divalounge.png',
      initials: 'DL',
      badgeColor: '#6BA43A',
      offerSummary: '10% Off Wellness & Beauty Services with a Minimum Spend of QAR 200',
      offerSummaryAr: 'خصم 10% على خدمات العافية والتجميل بحد أدنى 200 ر.ق',
      phone: '+974 4411 8820',
      openUntil: '10:00 PM',
      openUntilAr: '10:00 مساءً',
      about: 'Ladies wellness and beauty sanctuary offering signature massages, facials, and salon treatments across Doha.',
      aboutAr: 'واحة متكاملة للعناية بالجمال والعافية للسيدات تقدم جلسات المساج والعناية بالبشرة والصالون في الدوحة.',
      locations: [
        {
          id: 'dl-waab',
          name: 'Al Waab Flagship',
          nameAr: 'فرع الوعب الرئيسي',
          address: 'Al Waab Street, near Villaggio Mall, Doha',
          addressAr: 'شارع الوعب، بالقرب من فيلاجيو مول، الدوحة',
          distanceKm: 1.4,
          hours: '9:00 AM – 10:00 PM',
        },
        {
          id: 'dl-pearl',
          name: 'The Pearl Lounge',
          nameAr: 'فرع اللؤلؤة',
          address: 'Medina Centrale, The Pearl Qatar',
          addressAr: 'مدينة سنترال، اللؤلؤة قطر',
          distanceKm: 10.2,
          hours: '10:00 AM – 10:00 PM',
        },
      ],
      offers: [
        {
          id: 'dl-off-1',
          title: '10% off wellness & beauty services',
          titleAr: 'خصم 10% على خدمات العافية والتجميل',
          savings: 'MIN. SPEND QAR 200',
          savingsAr: 'بحد أدنى 200 ر.ق',
          validity: 'Valid till 31 Dec 2027',
          validityAr: 'ساري حتى 31 ديسمبر 2027',
        },
        {
          id: 'dl-off-2',
          title: 'Signature Moroccan bath & blow-dry package',
          titleAr: 'باقة الحمام المغربي الفاخر مع التصفيف',
          savings: 'SAVE QAR 120',
          savingsAr: 'وفر 120 ر.ق',
          validity: 'Valid till 30 Jun 2027',
          validityAr: 'ساري حتى 30 يونيو 2027',
          branchIds: ['dl-waab'],
        },
        {
          id: 'dl-off-3',
          title: 'Complimentary hand ritual with any facial',
          titleAr: 'جلسة عناية باليدين مجاناً مع أي تنظيف بشرة',
          savings: 'SAVE QAR 95',
          savingsAr: 'وفر 95 ر.ق',
          validity: 'Limited offer · 14 days left',
          validityAr: 'عرض محدود · متبقٍ 14 يوماً',
          branchIds: ['dl-pearl'],
        },
      ],
    },
    {
      id: 'vendor-dana-club',
      offerId: 'zulal-wellness',
      name: 'Dana Club',
      nameAr: 'نادي الدانة',
      address: 'Al Dafna, West Bay, Doha',
      addressAr: 'الدفنة، الخليج الغربي، الدوحة',
      distanceKm: 2.8,
      rating: 4.6,
      ratingCount: 98,
      offersCount: 2,
      logoImage: '/assets/vendors/danaclub.png',
      initials: 'DC',
      badgeColor: '#9E8574',
      offerSummary: '60-Minute Massage for Men at QAR 200',
      offerSummaryAr: 'مساج لمدة 60 دقيقة للرجال بسعر 200 ر.ق',
      phone: '+974 4496 0600',
      openUntil: '11:00 PM',
      openUntilAr: '11:00 مساءً',
      about: 'Private family social and wellness club in West Bay featuring spa suites, pools, and dining lounges.',
      aboutAr: 'نادٍ اجتماعي وصحي خاص للعائلات في الخليج الغربي يضم أجنحة سبا ومسابح ومطاعم.',
      locations: [
        {
          id: 'dc-westbay',
          name: 'West Bay Main Club',
          nameAr: 'النادي الرئيسي - الخليج الغربي',
          address: 'Al Dafna, West Bay, Doha',
          addressAr: 'الدفنة، الخليج الغربي، الدوحة',
          distanceKm: 2.8,
          hours: '7:00 AM – 11:00 PM',
        },
      ],
      offers: [
        {
          id: 'dc-off-1',
          title: '60-minute massage for men at QAR 200',
          titleAr: 'مساج لمدة 60 دقيقة للرجال بسعر 200 ر.ق',
          savings: 'SAVE QAR 150',
          savingsAr: 'وفر 150 ر.ق',
          validity: 'Limited offer · 10 days left',
          validityAr: 'عرض محدود · متبقٍ 10 أيام',
        },
        {
          id: 'dc-off-2',
          title: '15% off spa & thermal lounge day pass',
          titleAr: 'خصم 15% على تذكرة اليوم للسبا',
          savings: 'SAVE QAR 60',
          savingsAr: 'وفر 60 ر.ق',
          validity: 'Valid till 31 Mar 2027',
          validityAr: 'ساري حتى 31 مارس 2027',
        },
      ],
    },
    {
      id: 'vendor-evian-spa',
      offerId: 'sephora-doha',
      name: 'Evian Spa - The Bentley Hotel Doha',
      nameAr: 'إيفيان سبا - فندق ذا بنتلي الدوحة',
      address: 'West Bay Diplomatic Area, Doha',
      addressAr: 'المنطقة الدبلوماسية، الخليج الغربي، الدوحة',
      distanceKm: 3.6,
      rating: 4.8,
      ratingCount: 112,
      offersCount: 2,
      logoImage: '/assets/vendors/evian.png',
      initials: 'ES',
      badgeColor: '#E11D48',
      offerSummary: '20% Discount On SPA',
      offerSummaryAr: 'خصم 20% على خدمات السبا',
      phone: '+974 4452 5555',
      openUntil: '10:30 PM',
      openUntilAr: '10:30 مساءً',
      about: 'Alpine-inspired Evian Spa offering hydro-therapy rituals, revitalizing facials, and holistic body care.',
      aboutAr: 'سبا إيفيان المستوحى من جبال الألب يقدم علاجات مائية وجلسات عناية بالوجه والجسم.',
      locations: [
        {
          id: 'ev-westbay',
          name: 'The Bentley Hotel Doha',
          nameAr: 'فندق ذا بنتلي الدوحة',
          address: 'West Bay Diplomatic Area, Doha',
          addressAr: 'المنطقة الدبلوماسية، الخليج الغربي، الدوحة',
          distanceKm: 3.6,
          hours: '9:00 AM – 10:30 PM',
        },
      ],
      offers: [
        {
          id: 'ev-off-1',
          title: '20% discount on all spa treatments',
          titleAr: 'خصم 20% على جميع علاجات السبا',
          savings: 'SAVE UP TO QAR 260',
          savingsAr: 'وفر حتى 260 ر.ق',
          validity: 'Valid till 31 Dec 2027',
          validityAr: 'ساري حتى 31 ديسمبر 2027',
        },
        {
          id: 'ev-off-2',
          title: 'Mineral vitality facial & hydro-suite access',
          titleAr: 'جلسة نضارة معدنية مع دخول الجناح المائي',
          savings: 'SAVE QAR 180',
          savingsAr: 'وفر 180 ر.ق',
          validity: 'Valid till 30 Jun 2027',
          validityAr: 'ساري حتى 30 يونيو 2027',
        },
      ],
    },
    {
      id: 'vendor-four-seasons-spa',
      offerId: 'zulal-wellness',
      name: 'Spa & Wellness Centre - Four Seasons Hotel Doha',
      nameAr: 'مركز السبا والعافية - فندق فور سيزونز الدوحة',
      address: 'The Corniche, West Bay, Doha',
      addressAr: 'الكورنيش، الخليج الغربي، الدوحة',
      distanceKm: 5.1,
      rating: 4.9,
      ratingCount: 206,
      offersCount: 3,
      trending: true,
      logoImage: '/assets/vendors/fourseasons.png',
      logoTileBg: '#274744',
      initials: 'FS',
      badgeColor: '#274744',
      offerSummary: '15% Discount on Spa Treatments & 10% On SPA Membership',
      offerSummaryAr: 'خصم 15% على علاجات السبا و10% على العضوية',
      phone: '+974 4494 8801',
      openUntil: '10:00 PM',
      openUntilAr: '10:00 مساءً',
      about: 'Beachfront luxury spa at Four Seasons Hotel Doha with private treatment suites, hydrotherapy pools, and fitness club.',
      aboutAr: 'سبا فاخر مطل على الشاطئ في فندق فور سيزونز الدوحة مع أجنحة علاج خاصة ومسابح استشفائية.',
      locations: [
        {
          id: 'fs-corniche',
          name: 'Four Seasons Hotel Doha',
          nameAr: 'فندق فور سيزونز الدوحة',
          address: 'The Corniche, West Bay, Doha',
          addressAr: 'الكورنيش، الخليج الغربي، الدوحة',
          distanceKm: 5.1,
          hours: '8:00 AM – 10:00 PM',
        },
      ],
      offers: [
        {
          id: 'fs-off-1',
          title: '15% discount on spa treatments',
          titleAr: 'خصم 15% على علاجات السبا',
          savings: 'SAVE UP TO QAR 220',
          savingsAr: 'وفر حتى 220 ر.ق',
          validity: 'Valid till 31 Dec 2027',
          validityAr: 'ساري حتى 31 ديسمبر 2027',
        },
        {
          id: 'fs-off-2',
          title: '10% off annual spa membership',
          titleAr: 'خصم 10% على عضوية السبا السنوية',
          savings: 'SAVE QAR 1,200',
          savingsAr: 'وفر 1,200 ر.ق',
          validity: 'Valid till 30 Jun 2027',
          validityAr: 'ساري حتى 30 يونيو 2027',
        },
        {
          id: 'fs-off-3',
          title: 'Couples serenity suite & tea ritual',
          titleAr: 'جناح الاسترخاء للزوجين مع ضيافة الشاي',
          savings: 'SAVE QAR 350',
          savingsAr: 'وفر 350 ر.ق',
          validity: 'Limited offer · 9 days left',
          validityAr: 'عرض محدود · متبقٍ 9 أيام',
        },
      ],
    },
    {
      id: 'vendor-guerlain-spa',
      offerId: 'sephora-doha',
      name: 'Guerlain Spa - The St Regis Doha',
      nameAr: 'جيرلان سبا - سانت ريجيس الدوحة',
      address: 'Al Qassar, West Bay Lagoon, Doha',
      addressAr: 'القصار، بحيرة الخليج الغربي، الدوحة',
      distanceKm: 7.4,
      rating: 4.9,
      ratingCount: 174,
      offersCount: 2,
      logoImage: '/assets/vendors/guerlain.png',
      initials: 'GS',
      badgeColor: '#111827',
      offerSummary: '20% Discount On Spa Treatments',
      offerSummaryAr: 'خصم 20% على علاجات السبا',
      phone: '+974 4446 0304',
      openUntil: '10:00 PM',
      openUntilAr: '10:00 مساءً',
      about: 'Exclusive Guerlain Spa offering bespoke Parisian skincare, aromatherapy journeys, and serene relaxation lounges.',
      aboutAr: 'سبا جيرلان الحصري يقدم علاجات باريسية مخصصة للبشرة ورحلات عطرية هادئة.',
      locations: [
        {
          id: 'gs-stregis',
          name: 'The St. Regis Doha',
          nameAr: 'سانت ريجيس الدوحة',
          address: 'Al Qassar, West Bay Lagoon, Doha',
          addressAr: 'القصار، بحيرة الخليج الغربي، الدوحة',
          distanceKm: 7.4,
          hours: '9:00 AM – 10:00 PM',
        },
      ],
      offers: [
        {
          id: 'gs-off-1',
          title: '20% discount on spa treatments',
          titleAr: 'خصم 20% على علاجات السبا',
          savings: 'SAVE UP TO QAR 310',
          savingsAr: 'وفر حتى 310 ر.ق',
          validity: 'Valid till 31 Mar 2027',
          validityAr: 'ساري حتى 31 مارس 2027',
        },
        {
          id: 'gs-off-2',
          title: 'Orchidée Impériale deluxe facial upgrade',
          titleAr: 'ترقية مجانية لعلاج الوجه أوركيديه إمبيريال',
          savings: 'SAVE QAR 250',
          savingsAr: 'وفر 250 ر.ق',
          validity: 'Valid till 30 Jun 2027',
          validityAr: 'ساري حتى 30 يونيو 2027',
        },
      ],
    },
    {
      id: 'vendor-zulal-boutique',
      offerId: 'zulal-wellness',
      name: 'Zulal Wellness Experience Boutique',
      nameAr: 'بوتيك زلال لتجربة العافية',
      address: 'Msheireb Downtown / Al Ruwais, Qatar',
      addressAr: 'مشيرب قلب الدوحة / الرويس، قطر',
      distanceKm: 9.8,
      rating: 4.9,
      ratingCount: 128,
      offersCount: 3,
      logoImage: '/assets/vendors/zulal.png',
      initials: 'ZW',
      badgeColor: '#0284C7',
      offerSummary: '20% Discount on Services and Treatments',
      offerSummaryAr: 'خصم 20% على الخدمات والعلاجات',
      phone: '+974 4477 6500',
      openUntil: '9:30 PM',
      openUntilAr: '9:30 مساءً',
      about: 'Traditional Arabic and Islamic medicine wellness experience boutique with consultations, therapies, and retreats.',
      aboutAr: 'بوتيك زلال لتجربة العافية المستوحى من الطب العربي والإسلامي التقليدي والاستشارات والعلاجات.',
      locations: [
        {
          id: 'zw-msheireb',
          name: 'Msheireb Boutique',
          nameAr: 'بوتيك مشيرب',
          address: 'Msheireb Downtown, Doha',
          addressAr: 'مشيرب قلب الدوحة',
          distanceKm: 6.2,
          hours: '10:00 AM – 9:30 PM',
        },
        {
          id: 'zw-ruwais',
          name: 'Zulal Resort – Al Ruwais',
          nameAr: 'منتجع زلال - الرويس',
          address: 'Al Ruwais, North Qatar',
          addressAr: 'الرويس، شمال قطر',
          distanceKm: 9.8,
          hours: '8:00 AM – 10:00 PM',
        },
      ],
      offers: [
        {
          id: 'zw-off-1',
          title: '20% discount on services and treatments',
          titleAr: 'خصم 20% على الخدمات والعلاجات',
          savings: 'SAVE UP TO QAR 400',
          savingsAr: 'وفر حتى 400 ر.ق',
          validity: 'Valid till 31 Dec 2027',
          validityAr: 'ساري حتى 31 ديسمبر 2027',
        },
        {
          id: 'zw-off-2',
          title: '25% off full-day thermal & spa retreat pass',
          titleAr: 'خصم 25% على باقة اليوم الكامل للاستشفاء',
          savings: 'SAVE QAR 550',
          savingsAr: 'وفر 550 ر.ق',
          validity: 'Limited offer · 5 days left',
          validityAr: 'عرض محدود · متبقٍ 5 أيام',
        },
        {
          id: 'zw-off-3',
          title: 'Complimentary wellness consultation',
          titleAr: 'استشارة عافية شاملة مجانية',
          savings: 'SAVE QAR 180',
          savingsAr: 'وفر 180 ر.ق',
          validity: 'Valid till 30 Jun 2027',
          validityAr: 'ساري حتى 30 يونيو 2027',
        },
      ],
    },
  ],
  'mens-grooming': [
    {
      id: 'vendor-dana-grooming',
      offerId: 'zulal-wellness',
      name: 'Dana Club',
      nameAr: 'نادي الدانة',
      address: 'Al Dafna, West Bay, Doha',
      addressAr: 'الدفنة، الخليج الغربي، الدوحة',
      distanceKm: 2.8,
      rating: 4.6,
      ratingCount: 98,
      offersCount: 2,
      logoImage: '/assets/vendors/danaclub.png',
      initials: 'DC',
      badgeColor: '#9E8574',
      offerSummary: '60-Minute Massage for Men at QAR 200',
      offerSummaryAr: 'مساج لمدة 60 دقيقة للرجال بسعر 200 ر.ق',
      phone: '+974 4496 0600',
      openUntil: '11:00 PM',
      openUntilAr: '11:00 مساءً',
      about: 'Private social and wellness destination with men’s grooming suites, massage therapy, and thermal rooms.',
      aboutAr: 'وجهة اجتماعية وصحية خاصة تضم أجنحة عناية للرجال وجلسات مساج وحمامات حرارية.',
      locations: [
        {
          id: 'dc-m-1',
          name: 'West Bay Main Club',
          nameAr: 'النادي الرئيسي - الخليج الغربي',
          address: 'Al Dafna, West Bay, Doha',
          addressAr: 'الدفنة، الخليج الغربي، الدوحة',
          distanceKm: 2.8,
          hours: '7:00 AM – 11:00 PM',
        },
      ],
      offers: [
        {
          id: 'dcm-1',
          title: '60-minute massage for men at QAR 200',
          titleAr: 'مساج لمدة 60 دقيقة للرجال بسعر 200 ر.ق',
          savings: 'SAVE QAR 150',
          savingsAr: 'وفر 150 ر.ق',
          validity: 'Limited offer · 10 days left',
          validityAr: 'عرض محدود · متبقٍ 10 أيام',
        },
        {
          id: 'dcm-2',
          title: '15% off deep tissue recovery treatment',
          titleAr: 'خصم 15% على مساج الاستشفاء العميق',
          savings: 'SAVE QAR 75',
          savingsAr: 'وفر 75 ر.ق',
          validity: 'Valid till 31 Mar 2027',
          validityAr: 'ساري حتى 31 مارس 2027',
        },
      ],
    },
  ],
  'family-parks': [
    {
      id: 'vendor-ec-golf',
      offerId: 'qatar-holidays',
      name: 'Education City Golf Club',
      nameAr: 'نادي المدينة التعليمية للجولف',
      address: 'Education City, Al Rayyan Road, Ar-Rayyan',
      addressAr: 'المدينة التعليمية، شارع الريان، الريان',
      distanceKm: 2,
      rating: 4.7,
      ratingCount: 461,
      offersCount: 3,
      trending: true,
      logoImage: '/assets/vendors/ecgolf.png',
      initials: 'EC',
      badgeColor: '#0284C7',
      offerSummary: 'Preferred Corporate Green Fees & Family Academy Passes',
      offerSummaryAr: 'أسعار مخفضة للملعب ودورات الجولف العائلية',
      phone: '+974 4454 0222',
      openUntil: '9:00 PM',
      openUntilAr: '9:00 مساءً',
      about: 'Championship golf club at Education City with family academy programs, driving range, and green-view dining.',
      aboutAr: 'نادي جولف عالمي في المدينة التعليمية يقدم برامج أكاديمية عائلية وميدان تدريب ومطاعم مطلة.',
      locations: [
        {
          id: 'ecg-main',
          name: 'Education City Main Course',
          nameAr: 'الملعب الرئيسي - المدينة التعليمية',
          address: 'Education City, Al Rayyan Road, Ar-Rayyan',
          addressAr: 'المدينة التعليمية، شارع الريان، الريان',
          distanceKm: 2,
          hours: '6:00 AM – 9:00 PM',
        },
      ],
      offers: [
        {
          id: 'ecg-off-1',
          title: '20% off weekday 9-hole & 18-hole green fees',
          titleAr: 'خصم 20% على رسوم اللعب أيام الأسبوع',
          savings: 'SAVE UP TO QAR 180',
          savingsAr: 'وفر حتى 180 ر.ق',
          validity: 'Valid till 31 Dec 2027',
          validityAr: 'ساري حتى 31 ديسمبر 2027',
        },
        {
          id: 'ecg-off-2',
          title: 'Family driving range bucket & coaching hour',
          titleAr: 'باقة ميدان التدريب العائلية مع مدرب',
          savings: 'SAVE QAR 120',
          savingsAr: 'وفر 120 ر.ق',
          validity: 'Valid till 30 Jun 2027',
          validityAr: 'ساري حتى 30 يونيو 2027',
        },
        {
          id: 'ecg-off-3',
          title: '15% off clubhouse café & terrace dining',
          titleAr: 'خصم 15% في مقهى وتراس النادي',
          savings: 'SAVE QAR 45',
          savingsAr: 'وفر 45 ر.ق',
          validity: 'Limited offer · 12 days left',
          validityAr: 'عرض محدود · متبقٍ 12 يوماً',
        },
      ],
    },
    {
      id: 'vendor-360-play',
      offerId: 'baskin-robbins-qatar',
      name: '360 Play – Ezdan Mall Gharrafa',
      nameAr: '360 بلاي - إزدان مول الغرافة',
      address: 'Ezdan Mall, Al Qaabiya Street, Doha',
      addressAr: 'إزدان مول، شارع القعبية، الدوحة',
      distanceKm: 3,
      rating: 4.4,
      ratingCount: 39,
      offersCount: 3,
      logoImage: '/assets/vendors/play360.png',
      initials: '360',
      badgeColor: '#DB2777',
      offerSummary: '20% Off All-Day Play Passes & Birthday Packages',
      offerSummaryAr: 'خصم 20% على تذاكر اللعب اليومية وباقات الأعياد',
      phone: '+974 4470 0360',
      openUntil: '10:00 PM',
      openUntilAr: '10:00 مساءً',
      about: 'Family indoor entertainment zone at Ezdan Mall Gharrafa with soft play, arcade games, and birthday rooms.',
      aboutAr: 'منطقة ترفيهية عائلية داخلية في إزدان مول الغرافة تضم ألعاباً حركية وإلكترونية وقاعات احتفالات.',
      locations: [
        {
          id: 'p360-gharrafa',
          name: 'Ezdan Mall Gharrafa',
          nameAr: 'إزدان مول الغرافة',
          address: 'Ezdan Mall, Al Qaabiya Street, Doha',
          addressAr: 'إزدان مول، شارع القعبية، الدوحة',
          distanceKm: 3,
          hours: '10:00 AM – 10:00 PM',
        },
        {
          id: 'p360-wakra',
          name: 'Ezdan Mall Al Wakrah',
          nameAr: 'إزدان مول الوكرة',
          address: 'Al Wakrah Main Road, Qatar',
          addressAr: 'طريق الوكرة الرئيسي، قطر',
          distanceKm: 14.2,
          hours: '10:00 AM – 10:00 PM',
        },
      ],
      offers: [
        {
          id: 'p360-off-1',
          title: '20% off all-day play pass',
          titleAr: 'خصم 20% على تذكرة اللعب اليومية',
          savings: 'SAVE QAR 25',
          savingsAr: 'وفر 25 ر.ق',
          validity: 'Valid till 31 Dec 2027',
          validityAr: 'ساري حتى 31 ديسمبر 2027',
        },
        {
          id: 'p360-off-2',
          title: '15% off birthday party packages',
          titleAr: 'خصم 15% على باقات حفلات أعياد الميلاد',
          savings: 'SAVE UP TO QAR 300',
          savingsAr: 'وفر حتى 300 ر.ق',
          validity: 'Valid till 30 Jun 2027',
          validityAr: 'ساري حتى 30 يونيو 2027',
        },
        {
          id: 'p360-off-3',
          title: 'Buy 1 get 1 arcade credit bundle',
          titleAr: 'اشترِ رصيد ألعاب واحصل على الثاني مجاناً',
          savings: 'SAVE QAR 50',
          savingsAr: 'وفر 50 ر.ق',
          validity: 'Limited offer · 7 days left',
          validityAr: 'عرض محدود · متبقٍ 7 أيام',
        },
      ],
    },
    {
      id: 'vendor-360-play-adv',
      offerId: 'baskin-robbins-qatar',
      name: '360 Play – Ezdan Mall Gharrafa Adventure Land',
      nameAr: '360 بلاي - أرض المغامرات إزدان مول الغرافة',
      address: 'Ezdan Mall, Adventure Land, Al Qaabiya St',
      addressAr: 'إزدان مول، أرض المغامرات، شارع القعبية',
      distanceKm: 3,
      rating: 4.4,
      ratingCount: 39,
      offersCount: 3,
      logoImage: '/assets/vendors/play360.png',
      initials: 'AL',
      badgeColor: '#9333EA',
      offerSummary: 'Buy 1 Get 1 Entry on Adventure Land Soft Play',
      offerSummaryAr: 'اشترِ تذكرة واحصل على الثانية مجاناً في أرض المغامرات',
      phone: '+974 4470 0361',
      openUntil: '10:00 PM',
      openUntilAr: '10:00 مساءً',
      about: 'Adventure Land expansion inside Ezdan Mall Gharrafa designed for kids and family weekend activities.',
      aboutAr: 'توسعة أرض المغامرات داخل إزدان مول الغرافة المصممة لأنشطة الأطفال والعائلات في عطلة نهاية الأسبوع.',
      locations: [
        {
          id: 'p360a-main',
          name: 'Adventure Land – Gharrafa',
          nameAr: 'أرض المغامرات - الغرافة',
          address: 'Ezdan Mall, Adventure Land, Al Qaabiya St',
          addressAr: 'إزدان مول، أرض المغامرات، شارع القعبية',
          distanceKm: 3,
          hours: '10:00 AM – 10:00 PM',
        },
      ],
      offers: [
        {
          id: 'p360a-off-1',
          title: 'Buy 1 get 1 entry on soft play',
          titleAr: 'اشترِ تذكرة دخول واحصل على الثانية مجاناً',
          savings: 'SAVE QAR 60',
          savingsAr: 'وفر 60 ر.ق',
          validity: 'Valid till 31 Mar 2027',
          validityAr: 'ساري حتى 31 مارس 2027',
        },
        {
          id: 'p360a-off-2',
          title: 'Weekday sibling bundle pass',
          titleAr: 'باقة الإخوة لأيام الأسبوع',
          savings: 'SAVE QAR 40',
          savingsAr: 'وفر 40 ر.ق',
          validity: 'Valid till 30 Jun 2027',
          validityAr: 'ساري حتى 30 يونيو 2027',
        },
        {
          id: 'p360a-off-3',
          title: 'Free snack voucher with full-day pass',
          titleAr: 'قسيمة وجبة خفيفة مجانية مع تذكرة اليوم الكامل',
          savings: 'SAVE QAR 25',
          savingsAr: 'وفر 25 ر.ق',
          validity: 'Limited offer · 11 days left',
          validityAr: 'عرض محدود · متبقٍ 11 يوماً',
        },
      ],
    },
  ],
  'car-wash': [
    {
      id: 'vendor-toyota-wash-wakrah',
      offerId: 'toyota-vehicles',
      name: 'Toyota Service – Al Wakrah Branch',
      nameAr: 'صيانة تويوتا - فرع الوكرة',
      address: 'Al Wakrah Main Road, Qatar',
      addressAr: 'طريق الوكرة الرئيسي، قطر',
      distanceKm: 2.8,
      rating: 4.7,
      ratingCount: 86,
      offersCount: 3,
      trending: true,
      initials: 'TY',
      badgeColor: '#DC2626',
      offerSummary: 'Complimentary Express Wash & 15% Off Detailing Packages',
      offerSummaryAr: 'غسيل سريع مجاني وخصم 15% على باقات التلميع',
      phone: '+974 4400 1100',
      openUntil: '10:00 PM',
      openUntilAr: '10:00 مساءً',
      about: 'Authorized Toyota quick-service and eco-wash center offering express wash, interior steam, and ceramic protection.',
      aboutAr: 'مركز خدمة وغسيل تويوتا المعتمد يقدم الغسيل السريع والتنظيف بالبخار وحماية السيراميك.',
      locations: [
        {
          id: 'tyw-1',
          name: 'Al Wakrah Branch',
          nameAr: 'فرع الوكرة',
          address: 'Al Wakrah Main Road, Qatar',
          addressAr: 'طريق الوكرة الرئيسي، قطر',
          distanceKm: 2.8,
          hours: '7:00 AM – 10:00 PM',
        },
        {
          id: 'tyw-2',
          name: 'Salwa Road Center',
          nameAr: 'مركز طريق سلوى',
          address: 'Salwa Road Industrial Corridor, Doha',
          addressAr: 'طريق سلوى، الدوحة',
          distanceKm: 4.1,
          hours: '7:00 AM – 10:00 PM',
        },
        {
          id: 'tyw-3',
          name: 'Lusail Quick Service',
          nameAr: 'الخدمة السريعة لوسيل',
          address: 'Al Khor Coastal Road, Lusail',
          addressAr: 'طريق الخور الساحلي، لوسيل',
          distanceKm: 11.4,
          hours: '8:00 AM – 9:30 PM',
        },
      ],
      offers: [
        {
          id: 'tyw-off-1',
          title: 'Complimentary express exterior wash',
          titleAr: 'غسيل خارجي سريع مجاني',
          savings: 'SAVE QAR 45',
          savingsAr: 'وفر 45 ر.ق',
          validity: 'Valid till 31 Mar 2027',
          validityAr: 'ساري حتى 31 مارس 2027',
        },
        {
          id: 'tyw-off-2',
          title: '15% off full interior detailing package',
          titleAr: 'خصم 15% على باقة التلميع الداخلي الكامل',
          savings: 'SAVE UP TO QAR 220',
          savingsAr: 'وفر حتى 220 ر.ق',
          validity: 'Valid till 30 Jun 2027',
          validityAr: 'ساري حتى 30 يونيو 2027',
        },
        {
          id: 'tyw-off-3',
          title: 'Free ceramic spray coat with steam wash',
          titleAr: 'طبقة حماية سيراميك مجانية مع غسيل البخار',
          savings: 'SAVE QAR 90',
          savingsAr: 'وفر 90 ر.ق',
          validity: 'Limited offer · 14 days left',
          validityAr: 'عرض محدود · متبقٍ 14 يوماً',
        },
      ],
    },
    {
      id: 'vendor-toyota-wash-salwa',
      offerId: 'toyota-vehicles',
      name: 'Toyota Service – Salwa Road',
      nameAr: 'صيانة تويوتا - طريق سلوى',
      address: 'Salwa Road Industrial Corridor, Doha',
      addressAr: 'طريق سلوى، الدوحة',
      distanceKm: 4.1,
      rating: 4.6,
      ratingCount: 118,
      offersCount: 2,
      initials: 'TY',
      badgeColor: '#DC2626',
      offerSummary: '20% Off Full Interior & Exterior Eco Wash',
      offerSummaryAr: 'خصم 20% على الغسيل الداخلي والخارجي الكامل',
      phone: '+974 4400 1122',
      openUntil: '10:00 PM',
      openUntilAr: '10:00 مساءً',
      about: 'High-capacity Toyota service bay on Salwa Road for fast detailing, AC sanitization, and exterior polish.',
      aboutAr: 'مركز خدمة تويوتا على طريق سلوى لخدمات التلميع السريع وتعقيم التكييف وتلميع الهيكل.',
      locations: [
        {
          id: 'tys-1',
          name: 'Salwa Road Service Center',
          nameAr: 'مركز صيانة طريق سلوى',
          address: 'Salwa Road Industrial Corridor, Doha',
          addressAr: 'طريق سلوى، الدوحة',
          distanceKm: 4.1,
          hours: '7:00 AM – 10:00 PM',
        },
        {
          id: 'tys-2',
          name: 'Al Wakrah Branch',
          nameAr: 'فرع الوكرة',
          address: 'Al Wakrah Main Road, Qatar',
          addressAr: 'طريق الوكرة الرئيسي، قطر',
          distanceKm: 2.8,
          hours: '7:00 AM – 10:00 PM',
        },
      ],
      offers: [
        {
          id: 'tys-off-1',
          title: '20% off full eco wash & wax',
          titleAr: 'خصم 20% على الغسيل الكامل والتشميع',
          savings: 'SAVE QAR 55',
          savingsAr: 'وفر 55 ر.ق',
          validity: 'Valid till 31 Mar 2027',
          validityAr: 'ساري حتى 31 مارس 2027',
        },
        {
          id: 'tys-off-2',
          title: 'Interior AC sanitization bundle',
          titleAr: 'باقة تعقيم المكيف والداخلية',
          savings: 'SAVE QAR 80',
          savingsAr: 'وفر 80 ر.ق',
          validity: 'Limited offer · 10 days left',
          validityAr: 'عرض محدود · متبقٍ 10 أيام',
        },
      ],
    },
  ],
  tires: [
    {
      id: 'vendor-pearl-tyre',
      offerId: 'toyota-vehicles',
      name: 'Pearl Tyre House',
      nameAr: 'بيت اللؤلؤة للإطارات',
      address: 'Al Sadd Street, Al Sadd, Doha',
      addressAr: 'شارع السد، السد، الدوحة',
      distanceKm: 1.2,
      rating: 4.7,
      ratingCount: 128,
      offersCount: 3,
      trending: true,
      initials: 'PT',
      badgeColor: '#154894',
      offerSummary: '15% off wheel alignment & buy 3 tyres get 4th free',
      offerSummaryAr: 'خصم 15% على ميزان الإطارات واشترِ 3 إطارات واحصل على الرابع مجاناً',
      phone: '+974 4400 1100',
      openUntil: '10:00 PM',
      openUntilAr: '10:00 مساءً',
      about: 'Trusted automotive tyre and alignment specialist in Doha with 3 conveniently located service bays.',
      aboutAr: 'مركز متخصص وموثوق للإطارات وميزان العجلات في الدوحة بثلاثة فروع متميزة.',
      locations: [
        {
          id: 'pt-sadd',
          name: 'Al Sadd Main Branch',
          nameAr: 'فرع السد الرئيسي',
          address: 'Al Sadd Street, Al Sadd, Doha',
          addressAr: 'شارع السد، السد، الدوحة',
          distanceKm: 1.2,
          hours: '8:00 AM – 10:00 PM',
        },
        {
          id: 'pt-salwa',
          name: 'Salwa Road Branch',
          nameAr: 'فرع طريق سلوى',
          address: 'Salwa Road, Doha',
          addressAr: 'طريق سلوى، الدوحة',
          distanceKm: 4.1,
          hours: '8:00 AM – 10:00 PM',
        },
        {
          id: 'pt-wakrah',
          name: 'Al Wakrah Branch',
          nameAr: 'فرع الوكرة',
          address: 'Al Wakrah Main Road, Qatar',
          addressAr: 'طريق الوكرة الرئيسي، قطر',
          distanceKm: 12.6,
          hours: '8:00 AM – 9:30 PM',
        },
      ],
      offers: [
        {
          id: 'pt-off-1',
          title: '15% off wheel alignment',
          titleAr: 'خصم 15% على ميزان العجلات',
          savings: 'SAVE QAR 30',
          savingsAr: 'وفر 30 ر.ق',
          validity: 'Valid till 31 Mar 2027',
          validityAr: 'ساري حتى 31 مارس 2027',
        },
        {
          id: 'pt-off-2',
          title: 'Buy 3 tyres, get the 4th free',
          titleAr: 'اشترِ 3 إطارات واحصل على الرابع مجاناً',
          savings: 'SAVE UP TO QAR 450',
          savingsAr: 'وفر حتى 450 ر.ق',
          validity: 'Valid till 30 Jun 2027',
          validityAr: 'ساري حتى 30 يونيو 2027',
        },
        {
          id: 'pt-off-3',
          title: 'Free tyre rotation with any service',
          titleAr: 'تدوير إطارات مجاني مع أي خدمة',
          savings: 'SAVE QAR 60',
          savingsAr: 'وفر 60 ر.ق',
          validity: 'Limited offer · 14 days left',
          validityAr: 'عرض محدود · متبقٍ 14 يوماً',
        },
      ],
    },
    {
      id: 'vendor-toyota-tires-wakrah',
      offerId: 'toyota-vehicles',
      name: 'Toyota Tire & Alignment – Al Wakrah',
      nameAr: 'إطارات وميزان تويوتا - الوكرة',
      address: 'Al Wakrah Service Complex, Qatar',
      addressAr: 'مجمع خدمات الوكرة، قطر',
      distanceKm: 2.8,
      rating: 4.7,
      ratingCount: 86,
      offersCount: 2,
      initials: 'TY',
      badgeColor: '#DC2626',
      offerSummary: '15% Off Bridgestone & Dunlop Sets + Free Balancing',
      offerSummaryAr: 'خصم 15% على أطقم الإطارات مع ترصيص مجاني',
      phone: '+974 4400 1188',
      openUntil: '9:30 PM',
      openUntilAr: '9:30 مساءً',
      about: 'Factory-certified Toyota tire and wheel-alignment center offering leading global tire brands.',
      aboutAr: 'مركز إطارات وميزان عجلات تويوتا المعتمد يضم أبرز العلامات التجارية العالمية.',
      locations: [
        {
          id: 'tyt-1',
          name: 'Al Wakrah Service Complex',
          nameAr: 'مجمع خدمات الوكرة',
          address: 'Al Wakrah Service Complex, Qatar',
          addressAr: 'مجمع خدمات الوكرة، قطر',
          distanceKm: 2.8,
          hours: '7:30 AM – 9:30 PM',
        },
        {
          id: 'tyt-2',
          name: 'Salwa Road Tire Bay',
          nameAr: 'قسم الإطارات - طريق سلوى',
          address: 'Salwa Road, Doha',
          addressAr: 'طريق سلوى، الدوحة',
          distanceKm: 4.1,
          hours: '7:30 AM – 10:00 PM',
        },
      ],
      offers: [
        {
          id: 'tyt-off-1',
          title: '15% off Bridgestone & Dunlop sets',
          titleAr: 'خصم 15% على أطقم بريدجستون ودانلوب',
          savings: 'SAVE UP TO QAR 320',
          savingsAr: 'وفر حتى 320 ر.ق',
          validity: 'Valid till 31 Mar 2027',
          validityAr: 'ساري حتى 31 مارس 2027',
        },
        {
          id: 'tyt-off-2',
          title: 'Complimentary wheel balancing & nitrogen',
          titleAr: 'ترصيص وتعبئة نيتروجين مجانية',
          savings: 'SAVE QAR 85',
          savingsAr: 'وفر 85 ر.ق',
          validity: 'Valid till 30 Jun 2027',
          validityAr: 'ساري حتى 30 يونيو 2027',
        },
      ],
    },
  ],
};

export const getVendorsForSubSubCategory = (
  subSubId: string,
  allOffers: OfferItem[],
  matchedOffers: OfferItem[],
  isAr: boolean
): SubCategoryVendor[] => {
  const curated = CURATED_SUB_SUB_VENDORS[subSubId];
  if (curated && curated.length > 0) {
    return [...curated].sort((a, b) => a.distanceKm - b.distanceKm);
  }

  const sourceOffers = matchedOffers.length > 0 ? matchedOffers : allOffers.slice(0, 4);
  const derived: SubCategoryVendor[] = [];

  for (const rawOffer of sourceOffers) {
    const offer = getLocalizedOffer(rawOffer, isAr ? 'ar' : 'en');
    const branches = rawOffer.branches?.slice(0, 2) ?? [];
    const mappedLocations: VendorBranchLocation[] = (rawOffer.branches ?? []).map((b, i) => ({
      id: b.id || `${rawOffer.id}-loc-${i}`,
      name: b.name,
      nameAr: b.nameAr || b.name,
      address: b.area || rawOffer.location,
      addressAr: b.areaAr || offer.location,
      distanceKm:
        parseDistanceKm(b.distance || rawOffer.distanceLabel) === 99
          ? 2.5 + i * 1.6
          : parseDistanceKm(b.distance || rawOffer.distanceLabel),
      hours: b.hours || rawOffer.hours || '9:00 AM – 10:00 PM',
    }));

    const baseOffers: VendorOfferItem[] = [
      {
        id: `${rawOffer.id}-o1`,
        title: rawOffer.headline,
        titleAr: offer.headline,
        savings: rawOffer.offerTag.toUpperCase(),
        savingsAr: offer.offerTag,
        validity: rawOffer.validTill ? `Valid till ${rawOffer.validTill}` : 'Valid till 31 Dec 2027',
        validityAr: offer.validTill ? `ساري حتى ${offer.validTill}` : 'ساري حتى 31 ديسمبر 2027',
      },
      {
        id: `${rawOffer.id}-o2`,
        title: `Corporate privilege at ${rawOffer.brand}`,
        titleAr: `مزايا خاصة في ${offer.brand}`,
        savings: 'MEMBER EXCLUSIVE',
        savingsAr: 'حصري للأعضاء',
        validity: rawOffer.daysLeft || 'Limited offer · 14 days left',
        validityAr: offer.daysLeft || 'عرض محدود · متبقٍ 14 يوماً',
      },
    ];

    if (branches.length > 0) {
      branches.forEach((branch, idx) => {
        const km = parseDistanceKm(branch.distance || rawOffer.distanceLabel);
        derived.push({
          id: `${subSubId}-${rawOffer.id}-${branch.id || idx}`,
          offerId: rawOffer.id,
          name:
            branches.length > 1
              ? `${rawOffer.brand} – ${branch.name}`
              : rawOffer.brand,
          nameAr:
            branches.length > 1
              ? `${offer.brand} – ${branch.nameAr}`
              : offer.brand,
          address: branch.area || rawOffer.location,
          addressAr: branch.areaAr || offer.location,
          distanceKm: km === 99 ? 2.5 + idx * 1.4 : km,
          rating: rawOffer.rating,
          ratingCount: rawOffer.ratingCount,
          offersCount: baseOffers.length,
          trending: idx === 0 && rawOffer.rating >= 4.7,
          initials: rawOffer.initials,
          badgeColor: rawOffer.badgeColor,
          offerSummary: rawOffer.headline,
          offerSummaryAr: offer.headline,
          phone: '+974 4400 1100',
          openUntil: '10:00 PM',
          openUntilAr: '10:00 مساءً',
          locations: mappedLocations,
          offers: baseOffers,
          about: offer.description,
          aboutAr: offer.description,
        });
      });
    } else {
      derived.push({
        id: `${subSubId}-${rawOffer.id}`,
        offerId: rawOffer.id,
        name: rawOffer.brand,
        nameAr: offer.brand,
        address: rawOffer.location,
        addressAr: offer.location,
        distanceKm: parseDistanceKm(rawOffer.distanceLabel),
        rating: rawOffer.rating,
        ratingCount: rawOffer.ratingCount,
        offersCount: baseOffers.length,
        trending: rawOffer.rating >= 4.7,
        initials: rawOffer.initials,
        badgeColor: rawOffer.badgeColor,
        offerSummary: rawOffer.headline,
        offerSummaryAr: offer.headline,
        phone: '+974 4400 1100',
        openUntil: '10:00 PM',
        openUntilAr: '10:00 مساءً',
        locations:
          mappedLocations.length > 0
            ? mappedLocations
            : [
                {
                  id: `${rawOffer.id}-main`,
                  name: rawOffer.location,
                  nameAr: offer.location,
                  address: rawOffer.location,
                  addressAr: offer.location,
                  distanceKm: parseDistanceKm(rawOffer.distanceLabel),
                  hours: '9:00 AM – 10:00 PM',
                },
              ],
        offers: baseOffers,
        about: offer.description,
        aboutAr: offer.description,
      });
    }
  }

  return derived.sort((a, b) => a.distanceKm - b.distanceKm);
};

const SUB_SUB_TO_MAIN_CATEGORY: Record<string, string> = {
  'ladies-spa': 'Beauty and SPA',
  'mens-grooming': 'Beauty and SPA',
  'family-parks': 'Sports and Entertainment',
  'car-wash': 'Automotive',
  tires: 'Automotive',
};

const OFFER_TO_MAIN_CATEGORY: Record<string, string> = {
  'toyota-vehicles': 'Automotive',
  'sephora-doha': 'Beauty and SPA',
  'fnac-qatar': 'Education',
  'nike-store': 'Fashion',
  'villaggio-shopping-pass': 'Fashion',
  'zulal-wellness': 'Health',
  'hilton-the-pearl': 'Hotels and Tourism',
  'shangrila-istanbul': 'Hotels and Tourism',
  'qatar-holidays': 'Hotels and Tourism',
  'caribou-coffee': 'Restaurants and Cafes',
  'arabica-doha': 'Restaurants and Cafes',
  'cheesecake-factory': 'Restaurants and Cafes',
  'baskin-robbins-qatar': 'Restaurants and Cafes',
};

const getAllUniqueCuratedVendors = (): SubCategoryVendor[] => {
  const seen = new Set<string>();
  const all: SubCategoryVendor[] = [];
  for (const [subKey, list] of Object.entries(CURATED_SUB_SUB_VENDORS)) {
    const mainCat = SUB_SUB_TO_MAIN_CATEGORY[subKey];
    for (const v of list) {
      if (!seen.has(v.id)) {
        seen.add(v.id);
        all.push({
          ...v,
          mainCategoryId: v.mainCategoryId || mainCat || OFFER_TO_MAIN_CATEGORY[v.offerId] || 'Others',
        });
      }
    }
  }
  return all;
};

const CURATED_VENDOR_IDS = new Set<string>(
  Object.values(CURATED_SUB_SUB_VENDORS).flatMap((list) => list.map((v) => v.id))
);

export const getVendorFavoriteKey = (vendor: SubCategoryVendor): string =>
  CURATED_VENDOR_IDS.has(vendor.id) ? vendor.id : vendor.offerId;

export const getVendorMainCategoryId = (vendor: SubCategoryVendor): string =>
  vendor.mainCategoryId || OFFER_TO_MAIN_CATEGORY[vendor.offerId] || 'Others';

const offerToVendorCard = (
  rawOffer: OfferItem,
  isAr: boolean,
  keyPrefix: string,
  curatedByOfferId: Map<string, SubCategoryVendor>
): SubCategoryVendor => {
  const offer = getLocalizedOffer(rawOffer, isAr ? 'ar' : 'en');
  const branches = rawOffer.branches ?? [];
  const primaryBranch = branches[0];
  const matchedCurated = curatedByOfferId.get(rawOffer.id);
  const brandToken = rawOffer.brand
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')[0];
  const hasBrandLogoMatch =
    Boolean(matchedCurated?.logoImage) &&
    Boolean(brandToken) &&
    matchedCurated!.name.toLowerCase().includes(brandToken);

  const mappedLocations: VendorBranchLocation[] = branches.map((b, i) => {
    const d = parseDistanceKm(b.distance || rawOffer.distanceLabel);
    return {
      id: b.id || `${rawOffer.id}-loc-${i}`,
      name: b.name,
      nameAr: b.nameAr || b.name,
      address: b.area || rawOffer.location,
      addressAr: b.areaAr || offer.location,
      distanceKm: d === 99 ? 2.4 + i * 1.5 : d,
      hours: b.hours || rawOffer.hours || '9:00 AM – 10:00 PM',
    };
  });

  const baseOffers: VendorOfferItem[] = [
    {
      id: `${rawOffer.id}-o1`,
      title: rawOffer.headline,
      titleAr: offer.headline,
      savings: rawOffer.offerTag.toUpperCase(),
      savingsAr: offer.offerTag,
      validity: rawOffer.validTill ? `Valid till ${rawOffer.validTill}` : 'Valid till 31 Dec 2027',
      validityAr: offer.validTill ? `ساري حتى ${offer.validTill}` : 'ساري حتى 31 ديسمبر 2027',
    },
    {
      id: `${rawOffer.id}-o2`,
      title: `Corporate privilege at ${rawOffer.brand}`,
      titleAr: `مزايا خاصة في ${offer.brand}`,
      savings: 'MEMBER EXCLUSIVE',
      savingsAr: 'حصري للأعضاء',
      validity: rawOffer.daysLeft || 'Limited offer · 14 days left',
      validityAr: offer.daysLeft || 'عرض محدود · متبقٍ 14 يوماً',
    },
  ];

  const primaryKm = parseDistanceKm(primaryBranch?.distance || rawOffer.distanceLabel);
  const resolvedKm =
    primaryKm !== 99
      ? primaryKm
      : matchedCurated
        ? matchedCurated.distanceKm
        : 3.2;

  return {
    id: `${keyPrefix}-${rawOffer.id}`,
    offerId: rawOffer.id,
    name: rawOffer.brand,
    nameAr: offer.brand,
    address: primaryBranch?.area || rawOffer.location,
    addressAr: primaryBranch?.areaAr || offer.location,
    distanceKm: resolvedKm,
    rating: rawOffer.rating,
    ratingCount: rawOffer.ratingCount,
    offersCount: baseOffers.length,
    trending: rawOffer.rating >= 4.7,
    logoImage: hasBrandLogoMatch ? matchedCurated?.logoImage : undefined,
    logoTileBg: hasBrandLogoMatch ? matchedCurated?.logoTileBg : undefined,
    initials: rawOffer.initials,
    badgeColor: rawOffer.badgeColor,
    offerSummary: rawOffer.headline,
    offerSummaryAr: offer.headline,
    phone: rawOffer.contactPhone || matchedCurated?.phone || '+974 4400 1100',
    openUntil: '10:00 PM',
    openUntilAr: '10:00 مساءً',
    locations:
      mappedLocations.length > 0
        ? mappedLocations
        : [
            {
              id: `${rawOffer.id}-main`,
              name: rawOffer.location,
              nameAr: offer.location,
              address: rawOffer.location,
              addressAr: offer.location,
              distanceKm: resolvedKm,
              hours: rawOffer.hours || '9:00 AM – 10:00 PM',
            },
          ],
    offers: baseOffers,
    about: offer.description,
    aboutAr: offer.description,
    mainCategoryId: OFFER_TO_MAIN_CATEGORY[rawOffer.id] || 'Others',
  };
};

export const getHomeVendorsForTab = (
  tabId: string,
  offersForTab: OfferItem[],
  isAr: boolean
): SubCategoryVendor[] => {
  const allCurated = getAllUniqueCuratedVendors();
  const curatedByOfferId = new Map<string, SubCategoryVendor>();
  for (const v of allCurated) {
    if (!curatedByOfferId.has(v.offerId)) {
      curatedByOfferId.set(v.offerId, v);
    }
  }

  if (tabId === 'saved') {
    return offersForTab
      .map((o) => offerToVendorCard(o, isAr, 'home-saved', curatedByOfferId))
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }

  if (tabId === 'near-me') {
    const derived = offersForTab.map((o) =>
      offerToVendorCard(o, isAr, 'home-near', curatedByOfferId)
    );
    const seenNames = new Set<string>();
    const merged: SubCategoryVendor[] = [];
    for (const v of [...allCurated, ...derived]) {
      const key = v.name.toLowerCase();
      if (!seenNames.has(key)) {
        seenNames.add(key);
        merged.push(v);
      }
    }
    return merged.sort((a, b) => a.distanceKm - b.distanceKm).slice(0, 10);
  }

  const derived = offersForTab.map((o) =>
    offerToVendorCard(o, isAr, `home-${tabId}`, curatedByOfferId)
  );

  if (tabId === 'most-visited' || tabId === 'popular') {
    return derived.sort((a, b) => b.ratingCount - a.ratingCount);
  }
  if (tabId === 'exclusive' || tabId === 'featured') {
    return derived.sort((a, b) => b.rating - a.rating);
  }
  return derived.sort((a, b) => a.distanceKm - b.distanceKm);
};

export interface FavoriteVendorEntry {
  vendor: SubCategoryVendor;
  favKey: string;
  mainCategoryId: string;
}

export const getFavoriteVendorCards = (
  favoriteIds: string[],
  allOffers: OfferItem[],
  isAr: boolean
): FavoriteVendorEntry[] => {
  const allCurated = getAllUniqueCuratedVendors();
  const curatedById = new Map<string, SubCategoryVendor>(
    allCurated.map((v) => [v.id, v])
  );
  const curatedByOfferId = new Map<string, SubCategoryVendor>();
  for (const v of allCurated) {
    if (!curatedByOfferId.has(v.offerId)) {
      curatedByOfferId.set(v.offerId, v);
    }
  }
  const offersById = new Map<string, OfferItem>(allOffers.map((o) => [o.id, o]));

  const seenKeys = new Set<string>();
  const results: FavoriteVendorEntry[] = [];

  for (const id of favoriteIds) {
    if (seenKeys.has(id)) continue;
    const curated = curatedById.get(id);
    if (curated) {
      seenKeys.add(id);
      results.push({
        vendor: curated,
        favKey: curated.id,
        mainCategoryId: getVendorMainCategoryId(curated),
      });
      continue;
    }
    const rawOffer = offersById.get(id);
    if (rawOffer) {
      const card = offerToVendorCard(rawOffer, isAr, 'fav', curatedByOfferId);
      seenKeys.add(id);
      results.push({
        vendor: card,
        favKey: rawOffer.id,
        mainCategoryId: getVendorMainCategoryId(card),
      });
    }
  }

  return results.sort((a, b) => a.vendor.distanceKm - b.vendor.distanceKm);
};

