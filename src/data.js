// ────────────────────────────────────────────────────────────
//  Edit everything about the wedding here. UI strings have a
//  Marathi (mr) and English (en) version. Family name lists are
//  kept in Devanagari in both languages.
// ────────────────────────────────────────────────────────────

export const WEDDING = {
  // Abhijit muhurta in IST — drives the countdown and calendar file
  muhurta: '2027-02-02T12:14:00+05:30',
  hashtag: '#AniketWedsMeetali',
}

// Exact pins decoded from the QR codes on the printed card
export const LOCATIONS = {
  nivas: {
    map: 'https://maps.app.goo.gl/4gbVekfmp3fiE4Ho8',
    embed: 'Savta Nagar, Thakare Mala, Nashik, Maharashtra',
    mr: { label: 'निवास', name: 'महालक्ष्मी', addr: '४९, महालक्ष्मी, सावतानगर, ठाकरेमळा, डॉ. नानासाहेब धर्माधिकारी मार्ग, नाशिक' },
    en: { label: 'Residence', name: 'Mahalaxmi', addr: '49, Mahalaxmi, Savta Nagar, Thakare Mala, Dr. Nanasaheb Dharmadhikari Marg, Nashik' },
  },
  venue: {
    map: 'https://maps.app.goo.gl/bbtMFRRXVe9uDjEy6',
    embed: 'Hotel Topline Resort, Avdhan MIDC, Dhule',
    mr: { label: 'विवाहस्थळ', name: 'हॉटेल टॉपलाईन रिसॉर्ट', addr: 'प्लॉट नं. डी-१९७, M.I.D.C आवधन, टोल प्लाझा जवळ, मुंबई-आग्रा हायवे, धुळे' },
    en: { label: 'Wedding Venue', name: 'Hotel Topline Resort', addr: 'Plot No. D-197, MIDC Avdhan, near Toll Plaza, Mumbai–Agra Highway, Dhule' },
  },
}

export const T = {
  mr: {
    ganesh: '॥ श्री गणेशाय नमः ॥',
    kuldevata: '॥ श्री कुलस्वामिनी व श्री महालक्ष्मी प्रसन्न ॥',
    shubhVivah: '॥ शुभविवाह ॥',
    var: 'वर',
    vadhu: 'वधू',
    groomTitle: 'चि.',
    groom: 'अनिकेत',
    groomLines: ['कै. रघुनाथशेठ शिवरामशेठ थोरात यांचे नातू', 'सौ. स्वाती व श्री. देविदास रघुनाथशेठ थोरात', 'यांचे सुपुत्र (मुंबई)'],
    brideTitle: 'चि. सौ. कां.',
    bride: 'मिताली',
    brideLines: ['श्री. सुदामशेठ शंकरशेठ सोनार यांची नात', 'सौ. वर्षा व श्री. प्रविण सुदामशेठ सोनार (पिंगळे)', 'यांची सुकन्या (धुळे)'],
    yancha: 'यांचा',
    vivah: 'शुभविवाह',
    tithi:
      'मिती पौष कृष्ण एकादशी शके १९४८ मंगळवार दिनांक २ फेब्रुवारी २०२७ रोजी दुपारी १२:१४ या अभिजित मुहूर्तावर करण्याचे योजिले आहे. आपण सहकुटुंब सहपरिवार उपस्थित राहून वधूवरांस शुभाशीर्वाद द्यावेत ही नम्र विनंती.',
    dateLine: 'मंगळवार, २ फेब्रुवारी २०२७',
    muhurtaLine: 'अभिजित मुहूर्त : दुपारी १२:१४ वा.',
    // antarpaat
    antarpaatHint: 'अंतरपाट दूर करण्यासाठी स्पर्श करा',
    mangalashtak: [
      'तदेव लग्नं सुदिनं तदेव ताराबलं चंद्रबलं तदेव ।',
      'विद्याबलं दैवबलं तदेव लक्ष्मीपते तेंऽघ्रियुगं स्मरामि ॥',
      'शुभमंगल सावधान!',
    ],
    // countdown
    countdownTitle: 'मंगल घडीला उरले',
    units: ['दिवस', 'तास', 'मिनिटे', 'सेकंद'],
    married: 'शुभमंगल संपन्न! 🎉',
    addCal: 'कॅलेंडरमध्ये जोडा',
    // events
    eventsTitle: 'मंगल कार्यक्रम',
    eventsSub: 'कार्ड उलटून पत्ता पाहा व थेट नकाशावर जा',
    flip: 'पत्ता',
    goMap: 'नकाशावर मार्ग पाहा',
    // family
    familyTitle: 'आप्तस्वकीय',
    familySub: 'आपल्या स्वागतासाठी आतुर असलेला थोरात परिवार',
    snehankit: 'आपले स्नेहांकित',
    snehNote: 'यांच्या विनंतीस मान देऊन अगत्य येण्याचे करावे.',
    mandaliTitle: 'मंगल मंडळी',
    // saptapadi
    saptaTitle: 'सप्तपदी',
    saptaSub: 'सात पावले, सात वचने — प्रत्येक पावलावर स्पर्श करा',
    saptaDone: 'सात पावले पूर्ण — आता जन्मोजन्मीचे सोबती!',
    // venue
    venueTitle: 'स्थळ व नकाशा',
    venueSub: 'बटणावर स्पर्श करा — थेट Google Maps मध्ये मार्ग उघडेल',
    directions: 'मार्ग पाहा',
    // footer
    kidsNote: 'आमच्या काकाच्या लग्नाला यायचं हं.....!',
    kidsSign: 'चि. श्रेयस, चि. आदित, कु. सान्वीका',
    aaher: '(आपली उपस्थिती हाच आमचा आहेर)',
    humbleNames: ['समस्त थोरात परिवार', '(तिसगांवकर)'],
    tapHint: 'कुठेही स्पर्श करून अक्षता टाका, घंटा वाजवा 🔔',
    music: 'सनई',
    lang: 'EN',
    locate: 'नकाशा',
  },
  en: {
    ganesh: '॥ Shri Ganeshaya Namah ॥',
    kuldevata: '॥ With the blessings of Shri Kulswamini & Shri Mahalaxmi ॥',
    shubhVivah: '॥ Shubh Vivah ॥',
    var: 'Groom',
    vadhu: 'Bride',
    groomTitle: 'Chi.',
    groom: 'Aniket',
    groomLines: ['Grandson of Late Raghunathsheth Shivramsheth Thorat', 'Son of Sau. Swati & Shri. Devidas Raghunathsheth Thorat', '(Mumbai)'],
    brideTitle: 'Chi. Sau. Kan.',
    bride: 'Meetali',
    brideLines: ['Granddaughter of Shri. Sudamsheth Shankarsheth Sonar', 'Daughter of Sau. Varsha & Shri. Pravin Sudamsheth Sonar (Pingale)', '(Dhule)'],
    yancha: 'request the honour of your presence at their',
    vivah: 'Wedding',
    tithi:
      'On Paush Krishna Ekadashi, Shake 1948 — Tuesday, 2 February 2027, at the Abhijit Muhurta of 12:14 PM. We humbly request you to join us with your family and bless the couple.',
    dateLine: 'Tuesday, 2 February 2027',
    muhurtaLine: 'Abhijit Muhurta · 12:14 PM',
    antarpaatHint: 'Tap to lower the Antarpaat',
    mangalashtak: [
      'Tadeva lagnam sudinam tadeva, tārābalam chandrabalam tadeva…',
      'Vidyābalam daivabalam tadeva, Lakshmīpate te’nghriyugam smarāmi…',
      'Shubhamangal Saavdhaan!',
    ],
    countdownTitle: 'Counting down to the muhurta',
    units: ['Days', 'Hours', 'Minutes', 'Seconds'],
    married: 'Just married! 🎉',
    addCal: 'Add to calendar',
    eventsTitle: 'The Celebrations',
    eventsSub: 'Flip a card for the address and directions',
    flip: 'Address',
    goMap: 'Open directions',
    familyTitle: 'With Love, The Family',
    familySub: 'The Thorat family, eager to welcome you',
    snehankit: 'With loving regards',
    snehNote: 'Kindly honour their invitation and grace the occasion.',
    mandaliTitle: 'Our Hosts',
    saptaTitle: 'Saptapadi',
    saptaSub: 'Seven steps, seven vows — tap each footprint',
    saptaDone: 'Seven steps taken — companions for seven lifetimes!',
    venueTitle: 'Places & Maps',
    venueSub: 'Tap a button to open directions straight in Google Maps',
    directions: 'Get directions',
    kidsNote: 'You HAVE to come to our Kaka’s wedding, okay.....!',
    kidsSign: 'Chi. Shreyas, Chi. Aadit, Ku. Sanvika',
    aaher: '(Your presence is our most cherished gift)',
    humbleNames: ['The Thorat Family', '(Tisgaonkar)'],
    tapHint: 'Tap anywhere for akshata — and ring the bells 🔔',
    music: 'Shehnai',
    lang: 'मराठी',
    locate: 'Map',
  },
}

export const EVENTS = [
  {
    id: 'haldi',
    icon: 'haldi',
    color: '#d99a00',
    loc: 'nivas',
    mr: { name: 'हळदी समारंभ', date: 'सोमवार, १ फेब्रुवारी २०२७', time: 'सकाळी १०:०० वा.', place: 'राहत्या घरी (नाशिक)' },
    en: { name: 'Haldi Ceremony', date: 'Monday, 1 February 2027', time: '10:00 AM', place: 'At our residence (Nashik)' },
  },
  {
    id: 'vaidik',
    icon: 'havan',
    color: '#0f6b5c',
    loc: 'venue',
    mr: { name: 'वैदिक विधी', date: 'मंगळवार, २ फेब्रुवारी २०२७', time: 'सकाळी ८:०० वा.', place: 'विवाह स्थळी (धुळे)' },
    en: { name: 'Vedic Rituals', date: 'Tuesday, 2 February 2027', time: '8:00 AM', place: 'At the wedding venue (Dhule)' },
  },
  {
    id: 'lagna',
    icon: 'mandap',
    color: '#b3122e',
    loc: 'venue',
    mr: { name: 'शुभविवाह', date: 'मंगळवार, २ फेब्रुवारी २०२७', time: 'दुपारी १२:१४ वा. (अभिजित मुहूर्त)', place: 'हॉटेल टॉपलाईन रिसॉर्ट, धुळे' },
    en: { name: 'Shubh Vivah', date: 'Tuesday, 2 February 2027', time: '12:14 PM (Abhijit Muhurta)', place: 'Hotel Topline Resort, Dhule' },
  },
]

// ── Family (from the printed card) ──
// Each name is [Marathi, English transliteration]
export const FAMILY = {
  snehankit: {
    top: ['श्रीमती शकुंतलाबाई रघुनाथशेठ थोरात', 'Shrimati Shakuntalabai Raghunathsheth Thorat'],
    pair: [
      ['श्रीमती पुष्पाबाई सोमनाथशेठ थोरात', 'Shrimati Pushpabai Somnathsheth Thorat'],
      ['श्रीमती मालतीबाई बाळनाथशेठ थोरात', 'Shrimati Maltibai Balnathsheth Thorat'],
    ],
  },
  left: [
    ['सौ. सुधा व श्री. दिनकर विश्वनाथशेठ थोरात', 'Sau. Sudha & Shri. Dinkar Vishwanathsheth Thorat'],
    ['सौ. स्वाती व श्री. देविदास रघुनाथशेठ थोरात', 'Sau. Swati & Shri. Devidas Raghunathsheth Thorat'],
    ['सौ. मनिषा व श्री. राम पांडुरंगशेठ थोरात', 'Sau. Manisha & Shri. Ram Pandurangsheth Thorat'],
    ['सौ. माधुरी व श्री. राजेंद्र बाळनाथशेठ थोरात', 'Sau. Madhuri & Shri. Rajendra Balnathsheth Thorat'],
    ['सौ. अर्चना व श्री. योगेश बाळनाथशेठ थोरात', 'Sau. Archana & Shri. Yogesh Balnathsheth Thorat'],
    ['सौ. किर्ती व श्री. प्रकाश सोमनाथशेठ थोरात', 'Sau. Kirti & Shri. Prakash Somnathsheth Thorat'],
    ['सौ. ईश्वरी व श्री. गौरव उद्धवशेठ थोरात', 'Sau. Ishwari & Shri. Gaurav Uddhavsheth Thorat'],
    ['सौ. यशश्री व श्री. सौरभ संजयशेठ थोरात', 'Sau. Yashashri & Shri. Saurabh Sanjaysheth Thorat'],
    ['सौ. जाई व श्री. वैभव प्रकाशशेठ थोरात', 'Sau. Jai & Shri. Vaibhav Prakashsheth Thorat'],
  ],
  right: [
    ['सौ. मीरा व श्री. उद्धव रघुनाथशेठ थोरात', 'Sau. Meera & Shri. Uddhav Raghunathsheth Thorat'],
    ['सौ. स्मिता व श्री. संजय पांडुरंगशेठ थोरात', 'Sau. Smita & Shri. Sanjay Pandurangsheth Thorat'],
    ['सौ. अश्विनी व श्री. शाम पांडुरंगशेठ थोरात', 'Sau. Ashwini & Shri. Shyam Pandurangsheth Thorat'],
    ['श्रीमती कविता संजयशेठ थोरात', 'Shrimati Kavita Sanjaysheth Thorat'],
    ['सौ. कल्पना व श्री. दिपक सोमनाथशेठ थोरात', 'Sau. Kalpana & Shri. Deepak Somnathsheth Thorat'],
    ['सौ. राखी व श्री. रविंद्र दिनकरशेठ थोरात', 'Sau. Rakhi & Shri. Ravindra Dinkarsheth Thorat'],
    ['सौ. भाग्यश्री व श्री. जयंत उद्धवशेठ थोरात', 'Sau. Bhagyashri & Shri. Jayant Uddhavsheth Thorat'],
    ['सौ. कामिनी व श्री. भूषण दिपकशेठ थोरात', 'Sau. Kamini & Shri. Bhushan Deepaksheth Thorat'],
  ],
  young: [
    ['कु. अनुश्री', 'Ku. Anushri'],
    ['कु. ऐश्वर्या', 'Ku. Aishwarya'],
    ['चि. अंकुश', 'Chi. Ankush'],
    ['चि. निखिल', 'Chi. Nikhil'],
    ['चि. सिद्धांत', 'Chi. Siddhant'],
    ['चि. धनंजय', 'Chi. Dhananjay'],
    ['चि. भाग्येश', 'Chi. Bhagyesh'],
  ],
}

export const ROLES = [
  {
    id: 'punya', mr: 'पुण्यस्मरण', en: 'In Loving Memory',
    names: [
      ['कै. रघुनाथशेठ शिवरामशेठ थोरात', 'Late Raghunathsheth Shivramsheth Thorat'],
      ['कै. निर्मला मोतीरामशेठ दुसाने', 'Late Nirmala Motiramsheth Dusane'],
      ['कै. रमाबाई विठ्ठलशेठ विसपुते', 'Late Ramabai Vitthalsheth Vispute'],
    ],
  },
  {
    id: 'marg', mr: 'मार्गदर्शक', en: 'Guidance',
    names: [
      ['श्री. मोतीरामशेठ बापूशेठ दुसाने', 'Shri. Motiramsheth Bapusheth Dusane'],
      ['श्री. बबनशेठ विठ्ठलशेठ विसपुते', 'Shri. Babansheth Vitthalsheth Vispute'],
    ],
  },
  {
    id: 'sanyo', mr: 'संयोजक', en: 'Coordinators',
    names: [
      ['श्री. प्रकाश सोमनाथशेठ थोरात', 'Shri. Prakash Somnathsheth Thorat'],
      ['श्री. पंडितशेठ बापूशेठ दुसाने', 'Shri. Panditsheth Bapusheth Dusane'],
    ],
  },
  {
    id: 'preshak', mr: 'प्रेषक', en: 'Sent with Love by',
    names: [['सौ. रत्नप्रभा व श्री. अशोकशेठ खंडूशेठ अहिरराव', 'Sau. Ratnaprabha & Shri. Ashoksheth Khandusheth Ahirrao']],
  },
  {
    id: 'karya', mr: 'कार्यवाहक', en: 'Organisers',
    names: [
      ['सौ. रोहिणी व श्री. अरविंद मोतीरामशेठ दुसाने', 'Sau. Rohini & Shri. Arvind Motiramsheth Dusane'],
      ['सौ. वैशाली व श्री. श्रीपाद भागवतशेठ भालेराव', 'Sau. Vaishali & Shri. Shripad Bhagwatsheth Bhalerao'],
      ['सौ. भारती व श्री. कल्पेश गजाननशेठ मैंद', 'Sau. Bharati & Shri. Kalpesh Gajanansheth Maind'],
      ['सौ. कविता व श्री. भाऊदास मोतीरामशेठ दुसाने', 'Sau. Kavita & Shri. Bhaudas Motiramsheth Dusane']
    ],
  },
  {
    id: 'swagat', mr: 'स्वागतोत्सुक', en: 'Eager to Welcome You',
    names: [
      ['कु. अनुश्री देविदास थोरात', 'Ku. Anushri Devidas Thorat'],
      ['सौ. भाग्यश्री व श्री. जयंत उद्धवशेठ थोरात', 'Sau. Bhagyashri & Shri. Jayant Uddhavsheth Thorat'],
      ['सौ. ईश्वरी व श्री. गौरव उद्धवशेठ थोरात', 'Sau. Ishwari & Shri. Gaurav Uddhavsheth Thorat'],
    ],
  },
  {
    id: 'nimantrak', mr: 'निमंत्रक', en: 'Invited by',
    names: [
      ['सौ. मीरा व श्री. उद्धव रघुनाथशेठ थोरात', 'Sau. Meera & Shri. Uddhav Raghunathsheth Thorat'],
      ['सौ. स्वाती व श्री. देविदास रघुनाथशेठ थोरात', 'Sau. Swati & Shri. Devidas Raghunathsheth Thorat'],
    ],
  },
]

export const SAPTAPADI = [
  { mr: ['अन्नासाठी', 'आपल्या घरात सदैव अन्न-धान्याची समृद्धी नांदो.'], en: ['Nourishment', 'May our home always be full of food and plenty.'] },
  { mr: ['बळासाठी', 'शरीर, मन आणि आत्म्याने आपण एकमेकांचे बळ बनू.'], en: ['Strength', 'May we be each other’s strength — body, mind and spirit.'] },
  { mr: ['समृद्धीसाठी', 'प्रामाणिक कष्टाने आपण संपत्ती मिळवू आणि वाटू.'], en: ['Prosperity', 'May we earn honestly and share generously.'] },
  { mr: ['सुखासाठी', 'एकमेकांच्या आनंदात आणि दुःखात साथ देऊ.'], en: ['Happiness', 'May we share every joy and every sorrow.'] },
  { mr: ['कुटुंबासाठी', 'दोन्ही कुटुंबांचा सन्मान करून प्रेमाने वाढवू.'], en: ['Family', 'May we honour and nurture both our families.'] },
  { mr: ['ऋतूंसाठी', 'प्रत्येक ऋतूत, प्रत्येक वळणावर आरोग्य आणि साथ.'], en: ['Seasons', 'Health and companionship through every season of life.'] },
  { mr: ['मैत्रीसाठी', 'आयुष्यभर आपण एकमेकांचे जिवलग सखे राहू.'], en: ['Friendship', 'May we remain the dearest of friends, forever.'] },
]

const DEV = '०१२३४५६७८९'
export const toMarathiDigits = (v) => String(v).replace(/[0-9]/g, (d) => DEV[d])
