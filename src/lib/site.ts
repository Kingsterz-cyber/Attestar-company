export const companyName = "Attestar";
export const companyDescriptor = "ENGINEERING";
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | ${companyName}` },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
export const services = [
  {
    title: "Emergency Generator Repair",
    description:
      "Fast troubleshooting when a generator will not start, shuts down unexpectedly or loses power.",
    points: ["Starting problems", "Unexpected shutdowns", "Power loss"],
  },
  {
    title: "Scheduled Servicing & Filter Changes",
    description:
      "Routine oil and filter changes, fluid checks and safety inspections help prevent sudden breakdowns.",
    points: ["Oil and filter changes", "Fluid checks", "Safety inspections"],
  },
  {
    title: "Automatic Power Switching (ATS Panels)",
    description:
      "Automatic transfer switches start the generator and move the load when grid power fails.",
    points: ["ATS panel checks", "Power transfer", "Control support"],
  },
  {
    title: "Alternator Rewinding & Voltage Tuning",
    description:
      "Help with flickering lights, unstable voltage, alternator winding faults and AVR (automatic voltage regulator) settings.",
    points: ["Alternator rewinding", "Voltage stability", "AVR calibration"],
  },
  {
    title: "Full Load & Power Capacity Testing",
    description:
      "Test generator performance under load and check that it can carry the required equipment.",
    points: ["Load testing", "Capacity checks", "Insulation testing"],
  },
  {
    title: "On-Site Field Troubleshooting & Wiring",
    description:
      "On-site support across Rwanda for panel wiring, safety switches and sensor faults.",
    points: ["Electrical wiring", "Safety interlocks", "Sensor faults"],
  },
];

export const trainingTracks = [
  {
    level: "Foundation",
    duration: "3 days",
    title: "Generator Operation & Daily Care",
    audience: "Facility caretakers, security supervisors and hotel maintenance staff.",
    topics: [
      "Pre-start inspection, emergency stops and daily logbook checks",
      "Fuel cleanliness, air filters and battery electrolyte care",
      "Safe start-up, routine operation and shutdown procedures",
    ],
  },
  {
    level: "Advanced",
    duration: "5 days",
    title: "Electrical Controls & Fault Diagnosis",
    audience: "Electricians, mechanical technicians and site engineers.",
    topics: [
      "Read wiring diagrams and set up Deep Sea or ComAp controllers",
      "Interpret error codes, test oil-pressure and coolant-temperature sensors, and practice replacements",
      "Troubleshoot starter motor and electrical control faults",
    ],
  },
  {
    level: "Specialist",
    duration: "5 days",
    title: "ATS Panels, Alternators & Multi-Unit Sync",
    audience: "Senior industrial engineers, plant managers and electrical contractors.",
    topics: [
      "Automatic transfer switch logic and motor operators",
      "Alternator winding insulation testing with a Megger and AVR stability tuning",
      "Phase synchronization for multi-generator installations",
    ],
  },
] as const;

export const trainingDeliverables = [
  "Hands-on workshop time with running diesel generator sets.",
  "Attestar preventative-maintenance checklists and diagnostic flowcharts.",
  "Certificate of Practical Training Completion issued by Attestar.",
] as const;
