export const ROAD_SIGN_CATEGORIES = [
  {
    id: 'regulatory',
    category: 'Regulatory Signs',
    description:
      'Mandatory rules and restrictions that govern traffic flow, stops, speed limits and parking.',
    signs: [
      {
        id: 'stop',
        name: 'Stop',
        summary: 'Come to a complete halt at the stop line and proceed only when safe.',
        shapeType: 'octagon-stop',
      },
      {
        id: 'no-entry',
        name: 'No Entry',
        summary: 'Vehicles are prohibited from entering the marked road or lane.',
        shapeType: 'circle-no-entry',
      },
      {
        id: 'speed-limit',
        name: 'Speed Limit',
        summary: 'Indicates the maximum permitted speed (e.g. 40 km/h) under normal conditions.',
        shapeType: 'circle-speed',
      },
      {
        id: 'no-parking',
        name: 'No Parking',
        summary: 'Parking is prohibited in the designated zone to keep traffic moving safely.',
        shapeType: 'circle-no-parking',
      },
    ],
  },
  {
    id: 'warning',
    category: 'Warning Signs',
    description:
      'Triangular cautionary signs alerting drivers early to upcoming road conditions or crossings.',
    signs: [
      {
        id: 'pedestrian-crossing',
        name: 'Pedestrian Crossing Ahead',
        summary: 'Slow down, watch carefully and be ready to yield for people crossing.',
        shapeType: 'triangle-pedestrian',
      },
      {
        id: 'road-intersection',
        name: 'Road Intersection Ahead',
        summary: 'Crossroads ahead — reduce speed and scan all approaches before proceeding.',
        shapeType: 'triangle-intersection',
      },
      {
        id: 'road-works',
        name: 'Road Works',
        summary: 'Maintenance or construction ahead — stay alert for altered lanes and workers.',
        shapeType: 'triangle-works',
      },
      {
        id: 'school-zone',
        name: 'School Zone',
        summary: 'Children may be crossing nearby; exercise heightened caution and gentle speed.',
        shapeType: 'triangle-school',
      },
    ],
  },
  {
    id: 'informatory',
    category: 'Informatory Signs',
    description:
      'Rectangular guidance signs sharing helpful route, facility and safety direction details.',
    signs: [
      {
        id: 'parking-info',
        name: 'Parking Information',
        summary: 'Marks an authorised parking area ahead for passenger vehicles.',
        shapeType: 'rect-parking',
      },
      {
        id: 'hospital-direction',
        name: 'Hospital Direction',
        summary: 'Indicates a nearby medical facility — avoid unnecessary horn use.',
        shapeType: 'rect-hospital',
      },
      {
        id: 'fuel-station',
        name: 'Fuel Station',
        summary: 'Alerts drivers to an upcoming refuelling station along the route.',
        shapeType: 'rect-fuel',
      },
      {
        id: 'directional-info',
        name: 'Directional Information',
        summary: 'Displays upcoming highway exits, lane routes and town distances.',
        shapeType: 'rect-direction',
      },
    ],
  },
];

export const ROAD_SIGN_QUIZ = [
  {
    id: 'q1',
    signShapeType: 'octagon-stop',
    question: 'What action does the octagonal red STOP sign require?',
    options: [
      'Slow down slightly and roll through if clear',
      'Come to a complete halt and proceed only when safe',
      'Honk before entering the junction without stopping',
    ],
    correctIndex: 1,
    explanation:
      'A STOP sign is a regulatory sign requiring drivers to bring the vehicle to a complete standstill at the stop line and check for clear passage before moving.',
  },
  {
    id: 'q2',
    signShapeType: 'triangle-pedestrian',
    question: 'What does a triangular warning sign showing a pedestrian symbol indicate?',
    options: [
      'Pedestrian Crossing Ahead — prepare to slow down and yield',
      'Parking space reserved for heavy commercial vehicles',
      'Minimum speed zone of 60 km/h',
    ],
    correctIndex: 0,
    explanation:
      'Warning triangles alert drivers ahead of time. A pedestrian symbol warns of an upcoming crossing where you should reduce speed and watch for people crossing.',
  },
  {
    id: 'q3',
    signShapeType: 'circle-no-parking',
    question: 'Which category does the circular "No Parking" sign belong to?',
    options: [
      'Informatory Sign — optional guidance only',
      'Warning Sign — upcoming curve ahead',
      'Regulatory Sign — parking is prohibited in this zone',
    ],
    correctIndex: 2,
    explanation:
      'Circular signs with a red border and diagonal slash communicate mandatory regulatory restrictions. No Parking prohibits leaving your vehicle parked in that stretch.',
  },
  {
    id: 'q4',
    signShapeType: 'rect-hospital',
    question: 'What should a responsible driver remember upon seeing a Hospital informatory sign?',
    options: [
      'Hospital nearby — stay calm, maintain safe speed and avoid unnecessary honking',
      'Only emergency vehicles may stay in the left lane',
      'Road closed ahead for all passenger cars',
    ],
    correctIndex: 0,
    explanation:
      'Informatory signs identify nearby public facilities such as hospitals, reminding drivers to maintain low noise and extra consideration around medical zones.',
  },
];
