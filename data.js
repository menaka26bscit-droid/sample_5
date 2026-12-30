window.EDUVIA_DATA = {
  categories: [
    'All',
    'Scholarships',
    'Tech & Software',
    'Transit',
    'Food & Essentials',
    'Housing',
    'Health & Wellness',
    'Career & Grants'
  ],

  defaultProfile: {
    name: 'Alex Rivera',
    email: 'alex.rivera@state.edu',
    school: 'State University',
    level: 'undergrad',
    field: 'stem',
    enrollment: 'full-time',
    gpa: 3.4,
    flags: ['firstGen', 'commuter', 'needBased'],
    priorities: ['Scholarships', 'Tech & Software', 'Transit']
  },

  documents: [
    { id: 'student-id', label: 'Valid Student ID Card (front & back)', checked: true },
    { id: 'enrollment', label: 'Enrollment Verification Letter', checked: true },
    { id: 'transcript', label: 'Unofficial Academic Transcript', checked: true },
    { id: 'aid-summary', label: 'Financial Aid Award Summary', checked: false },
    { id: 'resume', label: 'Updated 1-Page Resume / CV', checked: false }
  ],

  faqs: [
    {
      q: 'How does Eduvia calculate my match percentage?',
      a: 'Eduvia compares your academic level, field of study, enrollment status, GPA, background tags (like first-generation or commuter), and priorities against each program’s eligibility criteria. You can update your profile anytime via the Eligibility Finder.'
    },
    {
      q: 'How do I verify my student status for instant benefits?',
      a: 'Most software, transit, and essentials discounts accept a school-issued .edu email address. If your school does not provide one, upload a current student ID card or an enrollment verification letter from your registrar.'
    },
    {
      q: 'Are there programs available without a minimum GPA?',
      a: 'Yes! Use the "No GPA min" toggle on the Discover page to view need-based grants, tech perks, transit passes, meal stipends, and emergency relief funds with no GPA requirement.'
    },
    {
      q: 'Does Eduvia store or share my personal information?',
      a: 'In this demo platform, all profile details, saved items, notes, and checklist states are saved strictly inside your browser’s local storage. Nothing is transmitted to external servers.'
    },
    {
      q: 'What should I do if I need urgent financial or housing aid?',
      a: 'Filter Discover by Housing or Food & Essentials to find rapid-response micro-grants and textbook equity funds. You can also contact your campus Dean of Students office for same-week emergency disbursement options.'
    }
  ],

  benefits: [
    {
      id: 'stem-excellence-grant',
      title: 'STEM Excellence Scholarship',
      provider: 'National Innovation Foundation',
      category: 'Scholarships',
      iconColor: 'blue',
      valueLabel: '$3,500 / yr',
      valueAmount: 3500,
      deadline: '2027-01-18',
      effort: 'Medium',
      instant: false,
      minGpa: 3.2,
      levels: ['undergrad', 'graduate'],
      fields: ['stem', 'health'],
      enrollment: ['full-time'],
      flags: ['research', 'firstGen', 'needBased'],
      summary: 'Annual tuition scholarship supporting high-potential students pursuing science, engineering, computing, or applied math.',
      overview: 'The STEM Excellence Scholarship awards $3,500 directly toward tuition or approved laboratory fees, plus invitations to virtual mentorship workshops with industry engineers.',
      eligibility: [
        'Enrolled full-time in an accredited STEM or Health Sciences degree program',
        'Minimum cumulative GPA of 3.2 on a 4.0 scale',
        'Undergraduate or graduate standing for the upcoming term'
      ],
      documents: ['Unofficial Academic Transcript', 'Enrollment Verification Letter', '500-word Personal Statement'],
      steps: [
        'Complete the short online applicant profile on the foundation portal.',
        'Upload your latest transcript and enrollment verification letter.',
        'Submit a brief essay describing a technical or community problem you want to solve.',
        'Track review status here — finalists are notified within 4 weeks.'
      ]
    },
    {
      id: 'first-gen-tuition-relief',
      title: 'First-Gen Future Leaders Grant',
      provider: 'Horizon Education Trust',
      category: 'Scholarships',
      iconColor: 'amber',
      valueLabel: '$2,500',
      valueAmount: 2500,
      deadline: '2027-01-12',
      effort: 'Easy',
      instant: false,
      minGpa: 2.5,
      levels: ['highschool', 'undergrad', 'vocational'],
      fields: ['stem', 'health', 'business', 'arts', 'education', 'general'],
      enrollment: ['full-time', 'part-time'],
      flags: ['firstGen', 'needBased'],
      summary: 'Flexible tuition and fees grant designed specifically for first-generation students balancing academics and family commitments.',
      overview: 'No recommendation letter is required. Recipients receive $2,500 disbursed directly to their student account with priority renewal consideration for a second year.',
      eligibility: [
        'Neither parent/guardian completed a four-year university degree',
        'Demonstrated financial need or Pell/equivalent aid eligibility',
        'Minimum 2.5 GPA (good academic standing)'
      ],
      documents: ['Financial Aid Award Summary', 'Enrollment Verification Letter'],
      steps: [
        'Confirm first-generation eligibility inside the application form.',
        'Attach your current Financial Aid Award Summary.',
        'Answer two short reflection prompts (150 words each).'
      ]
    },
    {
      id: 'devpack-student-license',
      title: 'DevPack Pro Student Suite',
      provider: 'CloudCraft Education',
      category: 'Tech & Software',
      iconColor: 'purple',
      valueLabel: '$480 / yr Free',
      valueAmount: 480,
      deadline: null,
      effort: 'Easy',
      instant: true,
      minGpa: 0,
      levels: ['highschool', 'undergrad', 'graduate', 'vocational'],
      fields: ['stem', 'business', 'arts', 'general'],
      enrollment: ['full-time', 'part-time'],
      flags: ['international', 'commuter', 'working'],
      summary: 'Zero-cost access to professional IDEs, cloud credits, Git collaboration tools, and design prototyping software.',
      overview: 'Equip yourself with industry-standard software including 100GB cloud storage, $200 in sandbox hosting credits, collaborative whiteboard tools, and domain registration for one full academic year.',
      eligibility: [
        'Currently enrolled in an accredited high school, college, or vocational program',
        'Verified school email address or dated student ID card'
      ],
      documents: ['Valid Student ID Card (front & back)'],
      steps: [
        'Verify enrollment with your .edu email address.',
        'Select the tools you want to activate (no credit card required).',
        'Renew annually as long as you remain an active student.'
      ]
    },
    {
      id: 'educloud-creative-bundle',
      title: 'EduCloud Creative & Docs Bundle',
      provider: 'EduCloud Academic',
      category: 'Tech & Software',
      iconColor: 'blue',
      valueLabel: '70% Off ($360)',
      valueAmount: 360,
      deadline: null,
      effort: 'Easy',
      instant: true,
      minGpa: 0,
      levels: ['highschool', 'undergrad', 'graduate', 'vocational'],
      fields: ['arts', 'business', 'education', 'stem', 'general'],
      enrollment: ['full-time', 'part-time'],
      flags: ['international', 'commuter'],
      summary: 'Discounted desktop suite covering PDF annotation, video editing, presentation design, and 2TB encrypted backup.',
      overview: 'Save 70% off standard retail pricing across all creative and productivity apps, installable on up to two personal devices (laptop + tablet).',
      eligibility: [
        'Active student status at any recognized institution',
        'Valid institutional email or registrar letter'
      ],
      documents: ['Valid Student ID Card (front & back)'],
      steps: [
        'Sign up using your school email to apply automatic academic pricing.',
        'Download the desktop or tablet apps directly from your account.'
      ]
    },
    {
      id: 'emergency-laptop-loan',
      title: 'Device Access & Laptop Micro-Grant',
      provider: 'Digital Equity Initiative',
      category: 'Tech & Software',
      iconColor: 'green',
      valueLabel: '$650 Grant',
      valueAmount: 650,
      deadline: '2027-02-15',
      effort: 'Medium',
      instant: false,
      minGpa: 0,
      levels: ['undergrad', 'vocational', 'highschool'],
      fields: ['stem', 'health', 'business', 'arts', 'education', 'general'],
      enrollment: ['full-time', 'part-time'],
      flags: ['needBased', 'firstGen', 'working'],
      summary: 'One-time reimbursement or voucher to replace a broken laptop or purchase required course hardware.',
      overview: 'Reliable hardware shouldn’t stand between you and graduation. Approved students receive up to $650 toward an approved refurbished or new laptop, tablet, or assistive tech device.',
      eligibility: [
        'Enrolled in at least 6 credits for the current term',
        'Demonstrated financial need or sudden hardware loss',
        'No GPA minimum required'
      ],
      documents: ['Enrollment Verification Letter', 'Financial Aid Award Summary'],
      steps: [
        'Describe your coursework hardware need briefly.',
        'Attach your enrollment letter and aid summary.',
        'Receive a direct vendor voucher upon approval (typically 7–10 business days).'
      ]
    },
    {
      id: 'metropass-student-fare',
      title: 'MetroPass Unlimited Student Fare',
      provider: 'Regional Transit Authority',
      category: 'Transit',
      iconColor: 'green',
      valueLabel: '50% Off ($540/yr)',
      valueAmount: 540,
      deadline: null,
      effort: 'Easy',
      instant: true,
      minGpa: 0,
      levels: ['highschool', 'undergrad', 'graduate', 'vocational'],
      fields: ['stem', 'health', 'business', 'arts', 'education', 'general'],
      enrollment: ['full-time', 'part-time'],
      flags: ['commuter', 'working', 'international'],
      summary: 'Half-price unlimited monthly rail, subway, and bus pass with instant mobile wallet activation.',
      overview: 'Commuting adds up fast. MetroPass cuts monthly transit passes by 50% for enrolled students, saving an average of $45 every month.',
      eligibility: [
        'Enrolled at a participating local campus or trade school',
        'Active student ID or mobile enrollment badge'
      ],
      documents: ['Valid Student ID Card (front & back)'],
      steps: [
        'Install the transit mobile app and select "Student Reduced Fare".',
        'Scan your student ID or link your campus email.',
        'Tap your phone at any bus or rail gate immediately after approval.'
      ]
    },
    {
      id: 'greenbike-campus-pass',
      title: 'GreenBike & Shuttle Campus Pass',
      provider: 'Civic Mobility Co-op',
      category: 'Transit',
      iconColor: 'green',
      valueLabel: '$120 / yr Free',
      valueAmount: 120,
      deadline: null,
      effort: 'Easy',
      instant: true,
      minGpa: 0,
      levels: ['undergrad', 'graduate', 'vocational'],
      fields: ['stem', 'health', 'business', 'arts', 'education', 'general'],
      enrollment: ['full-time', 'part-time'],
      flags: ['commuter', 'international'],
      summary: 'Free 45-minute e-bike and classic bike rides across campus docking stations plus late-night safe shuttle rides.',
      overview: 'Move quickly between lectures, libraries, and transit hubs without parking fees. Includes free helmet rental during orientation week.',
      eligibility: [
        'Valid university or college email address',
        'No minimum credit load required'
      ],
      documents: ['Valid Student ID Card (front & back)'],
      steps: [
        'Register in the GreenBike app with your student email.',
        'Pick up your tap card at the campus transportation desk or use QR unlock.'
      ]
    },
    {
      id: 'freshcart-meal-stipend',
      title: 'FreshCart Student Grocery Stipend',
      provider: 'Campus Food Security Coalition',
      category: 'Food & Essentials',
      iconColor: 'amber',
      valueLabel: '$800 / sem',
      valueAmount: 800,
      deadline: '2027-01-25',
      effort: 'Easy',
      instant: false,
      minGpa: 0,
      levels: ['undergrad', 'graduate', 'vocational'],
      fields: ['stem', 'health', 'business', 'arts', 'education', 'general'],
      enrollment: ['full-time', 'part-time'],
      flags: ['needBased', 'firstGen', 'working', 'commuter'],
      summary: 'Monthly grocery card loaded directly for fresh produce, pantry staples, and campus market purchases.',
      overview: 'Students experiencing tight grocery budgets receive $200/month for four months, redeemable at participating local grocery stores and farmers markets.',
      eligibility: [
        'Currently enrolled student living off-campus or without a full meal plan',
        'Self-attested or documented financial need',
        'No GPA minimum required'
      ],
      documents: ['Enrollment Verification Letter'],
      steps: [
        'Complete the confidential 3-minute pantry intake form.',
        'Choose digital grocery card or physical pickup at Student Services.',
        'Funds reload automatically on the 1st of each month.'
      ]
    },
    {
      id: 'textbook-equity-fund',
      title: 'Textbook & Lab Manual Equity Fund',
      provider: 'Open Scholars Alliance',
      category: 'Food & Essentials',
      iconColor: 'blue',
      valueLabel: '$300 / sem',
      valueAmount: 300,
      deadline: '2027-01-20',
      effort: 'Easy',
      instant: false,
      minGpa: 0,
      levels: ['undergrad', 'vocational'],
      fields: ['stem', 'health', 'business', 'arts', 'education', 'general'],
      enrollment: ['full-time', 'part-time'],
      flags: ['needBased', 'firstGen', 'working'],
      summary: 'Direct voucher covering required textbooks, online homework access codes, and lab kits each term.',
      overview: 'Never delay buying a required course code again. Funds apply directly at the campus bookstore or via reimbursement for verified receipts.',
      eligibility: [
        'Registered for at least one course requiring paid materials',
        'Demonstrated financial need'
      ],
      documents: ['Enrollment Verification Letter', 'Financial Aid Award Summary'],
      steps: [
        'List the course codes and required book ISBNs.',
        'Upload your class schedule showing active enrollment.',
        'Receive a digital bookstore voucher before add/drop ends.'
      ]
    },
    {
      id: 'rentshield-housing-aid',
      title: 'RentShield Emergency Housing Aid',
      provider: 'Student Stability Network',
      category: 'Housing',
      iconColor: 'amber',
      valueLabel: 'Up to $1,500',
      valueAmount: 1500,
      deadline: '2027-01-15',
      effort: 'Medium',
      instant: false,
      minGpa: 0,
      levels: ['undergrad', 'graduate', 'vocational'],
      fields: ['stem', 'health', 'business', 'arts', 'education', 'general'],
      enrollment: ['full-time', 'part-time'],
      flags: ['needBased', 'firstGen', 'working', 'commuter'],
      summary: 'Rapid-response micro-grant helping students cover overdue rent, security deposits, or emergency utility bills.',
      overview: 'Designed as a safety net when unexpected expenses threaten your housing stability. Payments are issued directly to landlords or utility providers within 5–7 business days of approval.',
      eligibility: [
        'Active enrollment in the current academic term',
        'Experiencing a documented short-term housing or utility shortfall',
        'No GPA minimum required'
      ],
      documents: ['Enrollment Verification Letter', 'Lease or Utility Statement'],
      steps: [
        'Submit a brief summary of your emergency expense.',
        'Attach a copy of your lease, rent notice, or utility bill.',
        'A student aid coordinator confirms disbursement details via email.'
      ]
    },
    {
      id: 'offcampus-utilities-rebate',
      title: 'HomeLink Student Internet Rebate',
      provider: 'Civic Broadband Program',
      category: 'Housing',
      iconColor: 'purple',
      valueLabel: '$30 / mo ($360/yr)',
      valueAmount: 360,
      deadline: null,
      effort: 'Easy',
      instant: true,
      minGpa: 0,
      levels: ['undergrad', 'graduate', 'vocational'],
      fields: ['stem', 'health', 'business', 'arts', 'education', 'general'],
      enrollment: ['full-time', 'part-time'],
      flags: ['needBased', 'commuter', 'working'],
      summary: 'Automatic monthly discount on high-speed off-campus home Wi-Fi with zero installation fees.',
      overview: 'Keep your apartment connected for lectures, remote exams, and video calls. Participating ISPs waive router rental fees for verified student households.',
      eligibility: [
        'Enrolled student receiving need-based aid or living in eligible ZIP codes',
        'One discount per household address'
      ],
      documents: ['Enrollment Verification Letter', 'Financial Aid Award Summary'],
      steps: [
        'Enter your apartment ZIP code to confirm participating providers.',
        'Verify aid eligibility using your student award letter.',
        'Discount reflects on your next billing cycle.'
      ]
    },
    {
      id: 'campus-care-mental-health',
      title: 'CampusCare 24/7 Wellness Access',
      provider: 'Student Health Cooperative',
      category: 'Health & Wellness',
      iconColor: 'green',
      valueLabel: '$900 / yr Free',
      valueAmount: 900,
      deadline: null,
      effort: 'Easy',
      instant: true,
      minGpa: 0,
      levels: ['highschool', 'undergrad', 'graduate', 'vocational'],
      fields: ['stem', 'health', 'business', 'arts', 'education', 'general'],
      enrollment: ['full-time', 'part-time'],
      flags: ['international', 'commuter', 'firstGen', 'working'],
      summary: 'Free confidential counseling sessions, guided sleep & stress apps, and 24/7 telehealth check-ins.',
      overview: 'Prioritize your wellbeing during midterms, finals, and busy semesters with up to 12 zero-copay virtual therapy sessions per year and unlimited peer support groups.',
      eligibility: [
        'Enrolled in any accredited program (no insurance required)',
        'Confidential access with zero academic record impact'
      ],
      documents: ['Valid Student ID Card (front & back)'],
      steps: [
        'Create a private account with your school email.',
        'Choose self-guided modules or book a video session directly.'
      ]
    },
    {
      id: 'vision-dental-student-plan',
      title: 'BrightSmile Vision & Dental Plan',
      provider: 'Academic Wellness Mutual',
      category: 'Health & Wellness',
      iconColor: 'blue',
      valueLabel: '40% Off ($420/yr)',
      valueAmount: 420,
      deadline: '2027-02-28',
      effort: 'Easy',
      instant: false,
      minGpa: 0,
      levels: ['undergrad', 'graduate'],
      fields: ['stem', 'health', 'business', 'arts', 'education', 'general'],
      enrollment: ['full-time', 'part-time'],
      flags: ['international', 'working'],
      summary: 'Affordable preventive dental cleanings, annual eye exams, and prescription glasses allowance for students.',
      overview: 'Fills common gaps left by standard student health coverage. Includes two cleanings per year and a $150 annual frame or contact lens credit.',
      eligibility: [
        'Active undergraduate or graduate student',
        'Open to domestic and international students'
      ],
      documents: ['Enrollment Verification Letter'],
      steps: [
        'Review participating local clinics near campus.',
        'Enroll online before the semester coverage deadline.',
        'Download your digital member ID card immediately.'
      ]
    },
    {
      id: 'research-travel-microgrant',
      title: 'Research & Conference Micro-Grant',
      provider: 'Academic Discovery Council',
      category: 'Career & Grants',
      iconColor: 'purple',
      valueLabel: '$1,000',
      valueAmount: 1000,
      deadline: '2027-02-05',
      effort: 'Medium',
      instant: false,
      minGpa: 3.0,
      levels: ['undergrad', 'graduate'],
      fields: ['stem', 'health', 'arts', 'education', 'business'],
      enrollment: ['full-time'],
      flags: ['research', 'firstGen'],
      summary: 'Covers registration, airfare, or poster printing when presenting academic research or attending major conferences.',
      overview: 'Build your academic network without paying out of pocket. Funds reimburse eligible conference travel and virtual symposium passes.',
      eligibility: [
        'Enrolled full-time with at least a 3.0 GPA',
        'Presenting a paper/poster or endorsed by a faculty advisor'
      ],
      documents: ['Unofficial Academic Transcript', 'Updated 1-Page Resume / CV'],
      steps: [
        'Gather your conference acceptance email or advisor note.',
        'Estimate travel and registration costs in the simple budget sheet.',
        'Submit at least 3 weeks prior to travel.'
      ]
    },
    {
      id: 'careerboost-cert-voucher',
      title: 'CareerBoost Certification Voucher',
      provider: 'Workforce Readiness Fund',
      category: 'Career & Grants',
      iconColor: 'blue',
      valueLabel: '$400 Voucher',
      valueAmount: 400,
      deadline: '2027-03-01',
      effort: 'Easy',
      instant: false,
      minGpa: 0,
      levels: ['undergrad', 'graduate', 'vocational'],
      fields: ['stem', 'business', 'health', 'general'],
      enrollment: ['full-time', 'part-time'],
      flags: ['working', 'firstGen', 'international'],
      summary: 'Exam fee waiver for industry-recognized cloud, data analytics, project management, or UX certificates.',
      overview: 'Stand out to employers before graduation. Covers 100% of exam registration plus curated practice labs.',
      eligibility: [
        'Currently enrolled or graduating within 6 months',
        'No GPA minimum required'
      ],
      documents: ['Valid Student ID Card (front & back)', 'Updated 1-Page Resume / CV'],
      steps: [
        'Select your target certification track.',
        'Complete the short readiness checklist and upload your resume.',
        'Receive an exam voucher code valid for 6 months.'
      ]
    },
    {
      id: 'summer-internship-stipend',
      title: 'Public Interest Internship Stipend',
      provider: 'Civic Futures Fellowship',
      category: 'Career & Grants',
      iconColor: 'green',
      valueLabel: '$2,200',
      valueAmount: 2200,
      deadline: '2027-02-20',
      effort: 'Medium',
      instant: false,
      minGpa: 2.8,
      levels: ['undergrad', 'graduate'],
      fields: ['education', 'health', 'arts', 'business', 'stem'],
      enrollment: ['full-time'],
      flags: ['needBased', 'firstGen', 'working'],
      summary: 'Living-cost stipend making unpaid or low-paid nonprofit, education, and civic internships financially accessible.',
      overview: 'Gain meaningful career experience in public service, community health, or climate nonprofits without sacrificing summer income.',
      eligibility: [
        'Secured or pending offer for a nonprofit/public-sector internship',
        'Minimum 2.8 GPA and returning to school the following term'
      ],
      documents: ['Updated 1-Page Resume / CV', 'Unofficial Academic Transcript'],
      steps: [
        'Submit your internship description and organization contact.',
        'Share a short note on how this role supports your career goals.',
        'Stipend pays in two installments during the internship.'
      ]
    }
  ]
};
