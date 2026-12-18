export const TRAINING_PRINCIPLES = [
  {
    id: 'patient-learning',
    title: 'Patient Learning',
    description:
      'A supportive approach that allows learners to progress according to their familiarity and confidence.',
    icon: 'HeartHandshake',
  },
  {
    id: 'structured-training',
    title: 'Structured Training',
    description:
      'Organised lesson concepts covering vehicle controls, observation and supervised driving development.',
    icon: 'Route',
  },
  {
    id: 'road-safety-awareness',
    title: 'Road Safety Awareness',
    description:
      'A learning philosophy that prioritises responsible behaviour and applicable road rules.',
    icon: 'ShieldCheck',
  },
  {
    id: 'flexible-learning-concepts',
    title: 'Flexible Learning Concepts',
    description:
      'Different programme structures designed around varied learning requirements.',
    icon: 'Clock',
  },
];

export const COURSE_CATEGORIES = [
  'All Courses',
  'Beginner',
  'Transmission',
  'Refresher & Focus',
  'Safety & Prep',
];

export const COURSES = [
  {
    id: 'beginner-car-driving',
    name: 'Beginner Car Driving Course',
    category: 'Beginner',
    featured: true,
    audience: 'Individuals with little or no previous driving experience',
    duration: 'Illustrative: 20 Days • 20 Sample Sessions',
    transmission: 'Manual or Automatic Concept',
    image: '/images/hero-instruction.webp',
    imageAlt:
      'Adult beginner learner seated in a stationary right-hand-drive training car with an instructor explaining controls',
    description:
      'Designed for individuals with little or no previous driving experience.',
    themes: [
      'Vehicle orientation',
      'Basic controls',
      'Supervised vehicle familiarisation',
      'Observation habits',
      'Gradual practical learning',
    ],
  },
  {
    id: 'manual-car-driving',
    name: 'Manual Car Driving Course',
    category: 'Transmission',
    featured: true,
    audience: 'Learners interested in manual-transmission vehicles',
    duration: 'Illustrative: 20 Days • 20 Sample Sessions',
    transmission: 'Manual Transmission Concept',
    image: '/images/manual-interior.webp',
    imageAlt:
      'Right-hand-drive manual transmission car interior showing gear stick and control layout',
    description:
      'An illustrative programme focused on understanding manual-transmission vehicle controls during supervised training.',
    themes: [
      'Manual vehicle familiarisation',
      'Gear selection awareness',
      'Clutch and accelerator coordination concepts',
      'Controlled practice',
      'Responsible driving habits',
    ],
  },
  {
    id: 'automatic-car-driving',
    name: 'Automatic Car Driving Course',
    category: 'Transmission',
    featured: true,
    audience: 'Learners interested in automatic-transmission vehicles',
    duration: 'Illustrative: 15 Days • 15 Sample Sessions',
    transmission: 'Automatic Transmission Concept',
    image: '/images/automatic-interior.webp',
    imageAlt:
      'Right-hand-drive automatic transmission car interior showing automatic gear selector and dashboard',
    description:
      'Designed for learners interested in automatic-transmission vehicles.',
    themes: [
      'Automatic vehicle controls',
      'Instrument awareness',
      'Supervised driving practice',
      'Observation skills',
      'Responsible vehicle handling',
    ],
  },
  {
    id: 'refresher-driving',
    name: 'Refresher Driving Course',
    category: 'Refresher & Focus',
    featured: false,
    audience: 'Individuals who previously learned to drive and want supervised refresher training',
    duration: 'Illustrative: 7 Days • 7 Sample Sessions',
    transmission: 'Manual or Automatic Concept',
    image: '/images/working-professional.webp',
    imageAlt:
      'Returning driver seated calmly with seatbelt fastened adjusting mirrors in a stationary training vehicle',
    description:
      'Designed for individuals who have previously learned to drive but would like supervised refresher training.',
    themes: [
      'Reviewing vehicle controls',
      'Confidence development',
      'Parking familiarisation',
      'Observation habits',
      'Individual learning requirements',
    ],
  },
  {
    id: 'women-focused-driving',
    name: 'Women-Focused Driving Programme',
    category: 'Refresher & Focus',
    featured: false,
    audience: 'Women who prefer an encouraging, learner-focused training experience',
    duration: 'Illustrative: 20 Days • 20 Sample Sessions',
    transmission: 'Manual or Automatic Concept',
    image: '/images/woman-learner.webp',
    imageAlt:
      'Adult woman learner seated in a stationary right-hand-drive training car with an instructor',
    description:
      'A supportive educational concept available to women who prefer an encouraging, learner-focused training experience.',
    themes: [
      'Patient instruction',
      'Individual confidence development',
      'Supervised vehicle familiarity',
      'Practical learning progression',
    ],
  },
  {
    id: 'city-driving-familiarisation',
    name: 'City Driving Familiarisation',
    category: 'Safety & Prep',
    featured: false,
    audience: 'Learners building familiarity with structured urban traffic environments',
    duration: 'Illustrative: 10 Days • 10 Sample Sessions',
    transmission: 'Manual or Automatic Concept',
    image: '/images/city-driving.webp',
    imageAlt:
      'Orderly daytime city avenue with clear lane markings and pedestrian crossing',
    description:
      'An illustrative programme addressing the complexities of urban driving environments through appropriate supervised training.',
    themes: [
      'Traffic awareness',
      'Road observation',
      'Junction awareness',
      'Responsible navigation',
      'Interactions with other road users',
    ],
  },
  {
    id: 'parking-manoeuvring',
    name: 'Parking and Manoeuvring Familiarisation',
    category: 'Refresher & Focus',
    featured: false,
    audience: 'Learners seeking low-speed spatial awareness and parking familiarity',
    duration: 'Illustrative: 5 Days • 5 Sample Sessions',
    transmission: 'Manual or Automatic Concept',
    image: '/images/parking-practice.webp',
    imageAlt:
      'Compact passenger vehicle carefully aligned in a marked training parking bay',
    description:
      'A structured learning concept focused on developing vehicle-space awareness under suitable supervision.',
    themes: [
      'Vehicle dimensions',
      'Parking-space observation',
      'Low-speed manoeuvring',
      'Reversing awareness',
      'Parking safety considerations',
    ],
  },
  {
    id: 'road-safety-defensive',
    name: 'Road Safety and Defensive Driving Awareness',
    category: 'Safety & Prep',
    featured: false,
    audience: 'Beginners and existing drivers prioritising proactive road observation',
    duration: 'Illustrative: 5 Days • 5 Sample Sessions',
    transmission: 'Conceptual Safety Focus',
    image: '/images/road-safety-scene.webp',
    imageAlt:
      'Well-marked city road with traffic signal, pedestrian crossing and safe vehicle spacing',
    description:
      'An educational programme introducing responsible road behaviour and proactive observation.',
    themes: [
      'Hazard awareness',
      'Safe decision-making',
      'Attention management',
      'Responsible road sharing',
      'Avoiding distractions',
    ],
  },
  {
    id: 'driving-assessment-preparation',
    name: 'Driving Assessment Preparation',
    category: 'Safety & Prep',
    featured: false,
    audience: 'Learners preparing for official driving assessments and further practice',
    duration: 'Illustrative: 7 Days • 7 Sample Sessions',
    transmission: 'Manual or Automatic Concept',
    image: '/images/instructor-signs.webp',
    imageAlt:
      'Driving instructor discussing standard road signs and assessment expectations with a learner',
    description:
      'An illustrative programme helping learners understand general driving-assessment preparation and areas requiring further supervised practice.',
    themes: [
      'Understanding assessment expectations',
      'Sign and signal observation',
      'Supervised control consistency',
      'Identifying practice areas',
    ],
  },
  {
    id: 'personalised-driving-lessons',
    name: 'Personalised Driving Lessons',
    category: 'Beginner',
    featured: false,
    audience: 'Learners with specific goals, anxiety or returning-driver priorities',
    duration: 'Illustrative: Customisable Demo Plan',
    transmission: 'Manual or Automatic Concept',
    image: '/images/learner-diagram.webp',
    imageAlt:
      'Adult learner and instructor reviewing a structured driving learning plan in a calm training lounge',
    description:
      'Flexible training concepts designed around individual learner requirements, current experience and areas needing additional instruction.',
    themes: [
      'Individual goal review',
      'Pace-adjusted supervision',
      'Targeted control familiarisation',
      'Confidence-focused progression',
    ],
  },
];
