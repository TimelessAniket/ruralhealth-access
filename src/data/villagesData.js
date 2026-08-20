// Demonstration dataset of Rural Villages in Devgad Health District
// Disclaimer: Fictional demonstration data created for college project presentation.

export const RURAL_VILLAGES = [
  {
    id: "vlg-1",
    name: "Rampur",
    district: "Devgad Rural Block",
    population: 2840,
    households: 560,
    lat: 16.4180,
    lng: 73.3950,
    nearestFacilityId: "fac-2",
    nearestFacilityName: "Rampur Primary Health Centre",
    nearestFacilityType: "Primary Health Centre",
    distance: 4.8,
    travelTime: 14,
    accessibilityScore: 78,
    accessibilityCategory: "Good",
    roadCondition: "Paved All-Weather Road",
    terrainType: "Plains / Agricultural",
    publicTransportFrequency: "Every 45 mins",
    factors: {
      distanceScore: 82,
      travelTimeScore: 80,
      facilityCapabilityScore: 75,
      connectivityScore: 85,
      populationPressureScore: 70
    },
    availableServicesWithin5km: [
      "24x7 Normal Institutional Delivery",
      "Universal Immunization (UIP)",
      "General Medical OPD",
      "Point-of-Care Blood & Sugar Diagnostics",
      "Free Essential Medicines Dispensary",
      "e-Sanjeevani Telemedicine Kiosk"
    ],
    unmetNeeds: [
      "Emergency Trauma Surgery (Requires CHC transfer)",
      "Digital Ultrasound / Radiology"
    ],
    summaryNote: "Good overall healthcare access with immediate proximity to Rampur PHC. Road access is reliable across all seasons."
  },
  {
    id: "vlg-2",
    name: "Navli",
    district: "Devgad Rural Block",
    population: 1420,
    households: 280,
    lat: 16.4710,
    lng: 73.4180,
    nearestFacilityId: "fac-9",
    nearestFacilityName: "Navli Village Health Sub-Centre",
    nearestFacilityType: "Sub-Centre",
    distance: 9.6,
    travelTime: 32,
    accessibilityScore: 42,
    accessibilityCategory: "Poor",
    roadCondition: "Kaccha Unpaved / Monsoon Prone",
    terrainType: "Undulated Plateau & Hilly",
    publicTransportFrequency: "Twice daily",
    factors: {
      distanceScore: 38,
      travelTimeScore: 40,
      facilityCapabilityScore: 45,
      connectivityScore: 35,
      populationPressureScore: 52
    },
    availableServicesWithin5km: [
      "Basic First Aid & Dressing (Limited days)",
      "Child Vitamin A & Routine Drops"
    ],
    unmetNeeds: [
      "24x7 Emergency Obstetric / Delivery Care",
      "Full Time Medical Officer Consultations",
      "Diagnostic Lab & Blood Testing",
      "Emergency 108 Ambulance Response (<40 min)"
    ],
    summaryNote: "Critical priority area. Unpaved access roads and elevation cause severe travel delays during monsoon periods."
  },
  {
    id: "vlg-3",
    name: "Khadki",
    district: "Devgad Rural Block",
    population: 980,
    households: 195,
    lat: 16.4820,
    lng: 73.3350,
    nearestFacilityId: "fac-7",
    nearestFacilityName: "Shivtara Health & Wellness Sub-Centre",
    nearestFacilityType: "Sub-Centre",
    distance: 11.2,
    travelTime: 41,
    accessibilityScore: 31,
    accessibilityCategory: "Poor",
    roadCondition: "Gravel / Damaged Hill Track",
    terrainType: "Hilly Forest Fringe",
    publicTransportFrequency: "No direct bus",
    factors: {
      distanceScore: 28,
      travelTimeScore: 26,
      facilityCapabilityScore: 35,
      connectivityScore: 25,
      populationPressureScore: 40
    },
    availableServicesWithin5km: [
      "Intermittent ASHA Worker Home Visits",
      "Oral Rehydration & Basic First Aid"
    ],
    unmetNeeds: [
      "Permanent Health Facility within 5 km",
      "Maternal Labor & Delivery Facility",
      "Medical Doctor Consultations",
      "All-Weather Motorized Transport"
    ],
    summaryNote: "Lowest accessibility score in the block. Located in rugged hilly terrain without paved road connectivity."
  },
  {
    id: "vlg-4",
    name: "Chandanpur",
    district: "Devgad Rural Block",
    population: 3650,
    households: 720,
    lat: 16.3650,
    lng: 73.3590,
    nearestFacilityId: "fac-3",
    nearestFacilityName: "Chandanpur Rural Health Centre",
    nearestFacilityType: "Rural Health Centre",
    distance: 2.1,
    travelTime: 7,
    accessibilityScore: 88,
    accessibilityCategory: "Good",
    roadCondition: "Paved State Highway Link",
    terrainType: "Plains Valley",
    publicTransportFrequency: "Every 20 mins",
    factors: {
      distanceScore: 92,
      travelTimeScore: 90,
      facilityCapabilityScore: 85,
      connectivityScore: 92,
      populationPressureScore: 80
    },
    availableServicesWithin5km: [
      "24x7 Trauma Dressing & Triage",
      "10-Bed Inpatient Short Stay",
      "Maternal Antenatal & Delivery Care",
      "Semi-Automated Biochemistry & Hematology",
      "Free Essential Drugs Pharmacy",
      "Ambulance Standby Station"
    ],
    unmetNeeds: [
      "Major Surgical Intervention",
      "Advanced CT/MRI Diagnostics"
    ],
    summaryNote: "Excellent accessibility. High population hub with direct access to Chandanpur RHC and Devgad CHC."
  },
  {
    id: "vlg-5",
    name: "Malvandi",
    district: "Devgad Rural Block",
    population: 1150,
    households: 230,
    lat: 16.4520,
    lng: 73.4450,
    nearestFacilityId: "fac-9",
    nearestFacilityName: "Navli Village Health Sub-Centre",
    nearestFacilityType: "Sub-Centre",
    distance: 8.9,
    travelTime: 30,
    accessibilityScore: 46,
    accessibilityCategory: "Poor",
    roadCondition: "Single-Lane Semi-Paved",
    terrainType: "Creek Side & Rolling Hills",
    publicTransportFrequency: "Twice daily",
    factors: {
      distanceScore: 42,
      travelTimeScore: 44,
      facilityCapabilityScore: 48,
      connectivityScore: 45,
      populationPressureScore: 50
    },
    availableServicesWithin5km: [
      "Monthly Village Health & Nutrition Day",
      "Childhood Vaccination Sessions"
    ],
    unmetNeeds: [
      "Institutional Delivery Room",
      "Doctor-Staffed Outpatient Clinic",
      "Diagnostic Lab Testing",
      "Night Emergency Coverage"
    ],
    summaryNote: "Underserved coastal creek community. Requires bridge connectivity improvement and mobile medical unit scheduling."
  },
  {
    id: "vlg-6",
    name: "Belapur",
    district: "Devgad Rural Block",
    population: 2210,
    households: 440,
    lat: 16.4250,
    lng: 73.3460,
    nearestFacilityId: "fac-4",
    nearestFacilityName: "Belapur Primary Health Centre",
    nearestFacilityType: "Primary Health Centre",
    distance: 3.4,
    travelTime: 11,
    accessibilityScore: 82,
    accessibilityCategory: "Good",
    roadCondition: "Paved District Road",
    terrainType: "Plains / Plateau",
    publicTransportFrequency: "Every 40 mins",
    factors: {
      distanceScore: 86,
      travelTimeScore: 84,
      facilityCapabilityScore: 80,
      connectivityScore: 82,
      populationPressureScore: 78
    },
    availableServicesWithin5km: [
      "24x7 Normal Delivery Room",
      "General Medical Outpatient",
      "Weekly UIP Immunization Clinic",
      "Rapid Diagnostic Testing Kits",
      "Chronic NCD (Diabetes/BP) Care",
      "Free Essential Drugs"
    ],
    unmetNeeds: [
      "Dedicated 24x7 Ambulance on Station",
      "Inpatient Surgery"
    ],
    summaryNote: "Reliable healthcare access backed by Belapur PHC with steady clinical staff and all-weather road links."
  },
  {
    id: "vlg-7",
    name: "Sonapur",
    district: "Devgad Rural Block",
    population: 890,
    households: 175,
    lat: 16.3280,
    lng: 73.4720,
    nearestFacilityId: "fac-8",
    nearestFacilityName: "Sonapur Health Sub-Centre",
    nearestFacilityType: "Sub-Centre",
    distance: 7.8,
    travelTime: 26,
    accessibilityScore: 53,
    accessibilityCategory: "Moderate",
    roadCondition: "Semi-Paved WBM Road",
    terrainType: "South-Eastern Forest Edge",
    publicTransportFrequency: "Every 2 hours",
    factors: {
      distanceScore: 52,
      travelTimeScore: 50,
      facilityCapabilityScore: 55,
      connectivityScore: 54,
      populationPressureScore: 56
    },
    availableServicesWithin5km: [
      "Primary Nurse First Aid & Dressing",
      "Antenatal Checkups (Monthly)",
      "Child Immunization Tracking",
      "Basic Glucose & BP Screening"
    ],
    unmetNeeds: [
      "MBBS Doctor Consultations",
      "Institutional Delivery Facilities",
      "Comprehensive Diagnostics"
    ],
    summaryNote: "Moderate accessibility. Sub-centre handles primary preventive care, but transfers to Devkheda PHC are needed for acute conditions."
  },
  {
    id: "vlg-8",
    name: "Shivtara",
    district: "Devgad Rural Block",
    population: 1740,
    households: 345,
    lat: 16.4380,
    lng: 73.3210,
    nearestFacilityId: "fac-7",
    nearestFacilityName: "Shivtara Health & Wellness Sub-Centre",
    nearestFacilityType: "Sub-Centre",
    distance: 6.2,
    travelTime: 21,
    accessibilityScore: 65,
    accessibilityCategory: "Moderate",
    roadCondition: "Paved Village Road",
    terrainType: "Foothill Slope",
    publicTransportFrequency: "Hourly",
    factors: {
      distanceScore: 65,
      travelTimeScore: 63,
      facilityCapabilityScore: 66,
      connectivityScore: 68,
      populationPressureScore: 64
    },
    availableServicesWithin5km: [
      "Community Health Officer (CHO) Consultations",
      "e-Sanjeevani Audio-Video Telemedicine",
      "Routine Non-Communicable Disease Screening",
      "Essential Generic Medicines",
      "Maternal & Child Health Care"
    ],
    unmetNeeds: [
      "Inpatient Beds > 2",
      "Emergency Delivery Room",
      "Lab Biochemistry Diagnostics"
    ],
    summaryNote: "Moderate access. Tele-consultations via e-Sanjeevani have significantly augmented doctor availability at the Sub-Centre."
  },
  {
    id: "vlg-9",
    name: "Devkheda",
    district: "Devgad Rural Block",
    population: 3120,
    households: 620,
    lat: 16.3780,
    lng: 73.4450,
    nearestFacilityId: "fac-6",
    nearestFacilityName: "Devkheda Primary Health Centre",
    nearestFacilityType: "Primary Health Centre",
    distance: 1.8,
    travelTime: 6,
    accessibilityScore: 91,
    accessibilityCategory: "Good",
    roadCondition: "Paved Double-Lane Road",
    terrainType: "Plains Agricultural",
    publicTransportFrequency: "Every 25 mins",
    factors: {
      distanceScore: 95,
      travelTimeScore: 94,
      facilityCapabilityScore: 88,
      connectivityScore: 92,
      populationPressureScore: 86
    },
    availableServicesWithin5km: [
      "24x7 Institutional Delivery & Labor Room",
      "6-Bed Inpatient Short-Stay Ward",
      "15-Parameter Routine Diagnostic Lab",
      "Full Essential EDL Medicine Pharmacy",
      "Dedicated 108 Emergency Ambulance Link",
      "Weekly Specialized Geriatric Screening"
    ],
    unmetNeeds: [
      "Specialist Pediatric ICU",
      "Advanced Surgical Operation Theatre"
    ],
    summaryNote: "Top tier accessibility score in the eastern sector. Immediate walking/short transit distance to Devkheda PHC."
  },
  {
    id: "vlg-10",
    name: "Pimpalgaon",
    district: "Devgad Rural Block",
    population: 1980,
    households: 390,
    lat: 16.3950,
    lng: 73.4690,
    nearestFacilityId: "fac-10",
    nearestFacilityName: "Pimpalgaon Health & Wellness Sub-Centre",
    nearestFacilityType: "Sub-Centre",
    distance: 5.1,
    travelTime: 17,
    accessibilityScore: 71,
    accessibilityCategory: "Good",
    roadCondition: "Paved Rural Road",
    terrainType: "Valley Basin",
    publicTransportFrequency: "Hourly",
    factors: {
      distanceScore: 72,
      travelTimeScore: 70,
      facilityCapabilityScore: 73,
      connectivityScore: 75,
      populationPressureScore: 66
    },
    availableServicesWithin5km: [
      "CHO Primary Clinical Consultations",
      "Antenatal Care & High-Risk Pregnancy Triage",
      "Weekly Immunization Day",
      "Point-of-Care Digital Diagnostics",
      "Telemedicine Direct Doctor Call"
    ],
    unmetNeeds: [
      "24x7 Maternity Delivery Inpatient",
      "Trauma & Accident Stabilization"
    ],
    summaryNote: "Good access supported by modern Ayushman Bharat Sub-Centre and swift 15-minute road link to Devkheda PHC."
  },
  {
    id: "vlg-11",
    name: "Wavanje",
    district: "Devgad Rural Block",
    population: 4200,
    households: 830,
    lat: 16.3480,
    lng: 73.4150,
    nearestFacilityId: "fac-5",
    nearestFacilityName: "Wavanje Community Health Centre",
    nearestFacilityType: "Community Health Centre",
    distance: 2.5,
    travelTime: 8,
    accessibilityScore: 89,
    accessibilityCategory: "Good",
    roadCondition: "Paved Highway & Arterial Roads",
    terrainType: "Plains Commercial Hub",
    publicTransportFrequency: "Every 15 mins",
    factors: {
      distanceScore: 93,
      travelTimeScore: 91,
      facilityCapabilityScore: 90,
      connectivityScore: 90,
      populationPressureScore: 82
    },
    availableServicesWithin5km: [
      "24x7 Emergency Casualty & Trauma Resuscitation",
      "24-Bed Inpatient Care Facility",
      "Digital X-Ray & ECG Unit",
      "Specialist Pediatrician & Orthopedic OPD",
      "e-Sanjeevani Super-Specialist Telemedicine",
      "24x7 108 Emergency Ambulance Station"
    ],
    unmetNeeds: [
      "Blood Bank Component Separation"
    ],
    summaryNote: "High density commercial village with optimal healthcare infrastructure provided by Wavanje CHC."
  },
  {
    id: "vlg-12",
    name: "Morbe",
    district: "Devgad Rural Block",
    population: 760,
    households: 150,
    lat: 16.3150,
    lng: 73.3320,
    nearestFacilityId: "fac-3",
    nearestFacilityName: "Chandanpur Rural Health Centre",
    nearestFacilityType: "Rural Health Centre",
    distance: 12.4,
    travelTime: 45,
    accessibilityScore: 28,
    accessibilityCategory: "Poor",
    roadCondition: "Unpaved Rocky Dirt Trail",
    terrainType: "Isolated Coastal Hillside",
    publicTransportFrequency: "Once daily",
    factors: {
      distanceScore: 24,
      travelTimeScore: 22,
      facilityCapabilityScore: 30,
      connectivityScore: 22,
      populationPressureScore: 42
    },
    availableServicesWithin5km: [
      "Periodic ASHA Worker Visit",
      "Basic Oral Medications"
    ],
    unmetNeeds: [
      "All-Weather Road Infrastructure",
      "Local Health Sub-Centre or Mobile Clinic",
      "Emergency Maternal Delivery Service",
      "Rapid Ambulance Transit Time (<30 min)"
    ],
    summaryNote: "Severely underserved isolated settlement. Highest travel time (45 mins) and farthest from secondary medical care."
  }
];

export const getVillageById = (id) => {
  return RURAL_VILLAGES.find(v => v.id === id) || RURAL_VILLAGES[0];
};
