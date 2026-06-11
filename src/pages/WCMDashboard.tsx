// WCMDashboard.tsx
import React, { useMemo, useState, useEffect } from "react";
import ReactECharts from "echarts-for-react";

/**
 * Single-file WCM + Industry 4.0/5.0 Dashboard page (TSX).
 * - Radar chart (top)
 * - Clickable pillar cards -> modal with KPIs + AI advisory
 *
 * Drop this into your React + TypeScript project.
 */

/* -------------------------
   Types
   ------------------------- */
type PillarKey =
  | "Safety"
  | "Cost Deployment"
  | "Quality"
  | "Delivery"
  | "People Development"
  | "Maintenance"
  | "Environment"
  | "IoT"
  | "Big Data"
  | "Cloud"
  | "Cybersecurity"
  | "Autonomous Robots"
  | "Simulation & Digital Twins"
  | "AR"
  | "Additive Manufacturing"
  | "System Integration"
  | "Human-Machine Collaboration"
  | "Personalization"
  | "Sustainability"
  | "Resilience"
  | "Ethical AI";

// interface Pillar {
//   key: PillarKey;
//   short: string;
//   overview: string;
//   kpis: string[];
//   score?: number; // 0-100 for radar / quick health
// }
type KPI = {
  name: string;
  unit: string; // KPI name
  currentValue: number; // Current KPI measurement/value
  effectWeight: number; // How much it affects the overall pillar score (0-1 scale)
  rootCause: string; // Root cause identified for KPI underperformance
  aiAdvice: string; // AI-based advisory or interventions
  simulation: {
    // If AI advice is applied, expected KPI improvement
    improvementValue: number; // Predicted KPI value after intervention
    scoreImpact: number;
    sopChange: string;
    aiIntervention: string;
    efficiencyBoost: string;
    confidence: string; // How much this improvement affects pillar score points
  };
};

type Pillar = {
  key: string;
  short: string;
  overview: string;
  kpis: KPI[];
  score: number; // Current score (0-100)
};
/* -------------------------
   Sample data (replace with real)
   ------------------------- */
// const SAMPLE_PILLARS: Pillar[] = [
//   {
//     key: "Safety",
//     short: "Zero incidents, proactive reporting",
//     overview: "Safety focuses on preventing accidents, reporting near-misses and ensuring PPE and procedures are followed.",
//     score: 82,
//     kpis: [
//       {
//         name: "Accident Frequency Rate (per 1M hours)",
//         currentValue: 1.2,
//         effectWeight: 0.4,
//         rootCause: "Lack of real-time hazard detection and PPE compliance monitoring",
//         aiAdvice: "Deploy computer vision AI for PPE enforcement and hazard identification",
//         simulation: {
//           improvementValue: 0.8,
//           scoreImpact: 4, // Expected increase in pillar score points
//         },
//       },
//       {
//         name: "Near Miss Reporting Rate",
//         currentValue: 60,
//         effectWeight: 0.3,
//         rootCause: "Cultural reluctance to report near misses",
//         aiAdvice: "Implement anonymous AI-assisted reporting tools to encourage near-miss reporting",
//         simulation: {
//           improvementValue: 80,
//           scoreImpact: 3,
//         },
//       },
//       {
//         name: "PPE Compliance (%)",
//         currentValue: 85,
//         effectWeight: 0.2,
//         rootCause: "Inconsistent PPE usage monitoring",
//         aiAdvice: "Automate PPE compliance alerts with AI CCTV monitoring",
//         simulation: {
//           improvementValue: 95,
//           scoreImpact: 2,
//         },
//       },
//       {
//         name: "Safety Training Hours per Employee",
//         currentValue: 12,
//         effectWeight: 0.1,
//         rootCause: "Limited safety refresher trainings",
//         aiAdvice: "Introduce AI-personalized safety training schedules",
//         simulation: {
//           improvementValue: 16,
//           scoreImpact: 1,
//         },
//       },
//     ],
//   },

//   {
//     key: "Cost Deployment",
//     short: "Cost per unit, losses by category",
//     overview: "Cost Deployment measures the impact of losses and cost per unit across production processes.",
//     score: 75,
//     kpis: [
//       {
//         name: "Cost per Unit",
//         currentValue: 12.5,
//         effectWeight: 0.35,
//         rootCause: "Inefficient supply chain and excessive scrap materials",
//         aiAdvice: "Use AI-driven supply chain optimization and scrap detection",
//         simulation: {
//           improvementValue: 10.8,
//           scoreImpact: 4.5,
//         },
//       },
//       {
//         name: "Loss by Category",
//         currentValue: 7.2,
//         effectWeight: 0.25,
//         rootCause: "Unmonitored downtime and variable machine efficiencies",
//         aiAdvice: "Implement AI predictive maintenance and loss tracking",
//         simulation: {
//           improvementValue: 5.5,
//           scoreImpact: 3,
//         },
//       },
//       {
//         name: "Cost Reduction %",
//         currentValue: 8,
//         effectWeight: 0.25,
//         rootCause: "Lack of dynamic pricing and cost monitoring tools",
//         aiAdvice: "Deploy AI-based cost analytics and dynamic pricing engines",
//         simulation: {
//           improvementValue: 14,
//           scoreImpact: 3.8,
//         },
//       },
//       {
//         name: "Waste Cost",
//         currentValue: 3.6,
//         effectWeight: 0.15,
//         rootCause: "Suboptimal waste segregation and recycling processes",
//         aiAdvice: "Use AI-powered waste classification and recycling optimization",
//         simulation: {
//           improvementValue: 2.4,
//           scoreImpact: 2,
//         },
//       },
//     ],
//   },

//   // Quality pillar
//   {
//     key: "Quality",
//     short: "DPMO, yields, customer complaints",
//     overview: "Quality indicates defects, yield (Y in YET), customer complaints and effectiveness of inspection.",
//     score: 68,
//     kpis: [
//       {
//         name: "DPMO (Defects per Million Opportunities)",
//         currentValue: 3500,
//         effectWeight: 0.35,
//         rootCause: "Manual inspection inconsistencies and material quality variability",
//         aiAdvice: "Introduce AI visual inspection and predictive defect models",
//         simulation: {
//           improvementValue: 2200,
//           scoreImpact: 5,
//         },
//       },
//       {
//         name: "Yield (%)",
//         currentValue: 89,
//         effectWeight: 0.25,
//         rootCause: "Variability in process parameters and raw materials",
//         aiAdvice: "Use ML models to adjust process parameters in real time",
//         simulation: {
//           improvementValue: 94,
//           scoreImpact: 3.5,
//         },
//       },
//       {
//         name: "Customer Complaints (count)",
//         currentValue: 120,
//         effectWeight: 0.25,
//         rootCause: "Delayed defect detection and lack of root cause analysis",
//         aiAdvice: "Deploy AI complaints clustering and early defect detection",
//         simulation: {
//           improvementValue: 75,
//           scoreImpact: 3,
//         },
//       },
//       {
//         name: "Rework Rate (%)",
//         currentValue: 7.5,
//         effectWeight: 0.15,
//         rootCause: "Inconsistent adherence to quality standards",
//         aiAdvice: "Implement AI-driven process control and operator feedback",
//         simulation: {
//           improvementValue: 4.5,
//           scoreImpact: 2,
//         },
//       },
//     ],
//   },

//   // Delivery pillar
//   {
//     key: "Delivery",
//     short: "On-time delivery, lead time reduction",
//     overview: "Delivery measures OTDR (on-time delivery rate), throughput and lead time improvement.",
//     score: 90,
//     kpis: [
//       {
//         name: "On-time Delivery Rate",
//         currentValue: 92,
//         effectWeight: 0.4,
//         rootCause: "Limited real-time shipment tracking and route optimization",
//         aiAdvice: "Implement AI-based real-time tracking and dynamic route planning",
//         simulation: {
//           improvementValue: 97,
//           scoreImpact: 3.5,
//         },
//       },
//       {
//         name: "Lead Time",
//         currentValue: 5.3, // days
//         effectWeight: 0.25,
//         rootCause: "Inefficient order processing and bottlenecks in logistics",
//         aiAdvice: "Apply AI predictive analytics to optimize order processing and identify bottlenecks",
//         simulation: {
//           improvementValue: 3.8,
//           scoreImpact: 2.8,
//         },
//       },
//       {
//         name: "Throughput",
//         currentValue: 1200, // units/day
//         effectWeight: 0.2,
//         rootCause: "Suboptimal production scheduling and equipment downtime",
//         aiAdvice: "Deploy AI for production scheduling optimization and downtime prediction",
//         simulation: {
//           improvementValue: 1350,
//           scoreImpact: 1.8,
//         },
//       },
//       {
//         name: "On-time Shipment %",
//         currentValue: 89,
//         effectWeight: 0.15,
//         rootCause: "Lack of proactive shipment delay alerts and coordination",
//         aiAdvice: "Use AI alerting system for shipment delays and improve coordination",
//         simulation: {
//           improvementValue: 95,
//           scoreImpact: 1.2,
//         },
//       },
//     ],
//   },

//   // People Development pillar
//   {
//     key: "People Development",
//     short: "Training, skills & growth",
//     overview: "People Development looks at training hours, skill matrix coverage and employee engagement.",
//     score: 72,
//     kpis: [
//       {
//         name: "Training Hours / Employee",
//         currentValue: 18,
//         effectWeight: 0.4,
//         rootCause: "Limited personalized training paths and manual tracking",
//         aiAdvice: "Integrate AI personalized training plans and automated tracking",
//         simulation: {
//           improvementValue: 24,
//           scoreImpact: 3.2,
//         },
//       },
//       {
//         name: "Skill Matrix Coverage (%)",
//         currentValue: 70,
//         effectWeight: 0.35,
//         rootCause: "Incomplete skill assessments and outdated skill mapping",
//         aiAdvice: "Use AI-driven continuous skill assessment and update skills matrix dynamically",
//         simulation: {
//           improvementValue: 85,
//           scoreImpact: 2.8,
//         },
//       },
//       {
//         name: "Attrition Rate",
//         currentValue: 12,
//         effectWeight: 0.25,
//         rootCause: "Low employee engagement and lack of career path clarity",
//         aiAdvice: "Deploy AI sentiment analysis and career path recommendations",
//         simulation: {
//           improvementValue: 8,
//           scoreImpact: 2.3,
//         },
//       },
//     ],
//   },
//   {
//     key: "Maintenance",
//     short: "MTBF, MTTR, predictive maintenance",
//     overview: "Maintenance focuses on machine reliability (MTBF), repair times (MTTR) and preventive vs corrective mix.",
//     score: 65,
//     kpis: [
//       {
//         name: "MTBF (hrs)",
//         currentValue: 180,
//         effectWeight: 0.35,
//         rootCause: "Reactive maintenance and insufficient predictive monitoring",
//         aiAdvice: "Adopt AI-driven predictive maintenance using vibration and sensor data",
//         simulation: {
//           improvementValue: 240,
//           scoreImpact: 5,
//         },
//       },
//       {
//         name: "MTTR (hrs)",
//         currentValue: 10,
//         effectWeight: 0.25,
//         rootCause: "Inefficient repair processes and lack of standardized repair kits",
//         aiAdvice: "Implement AI-based repair procedure optimizations and modular parts management",
//         simulation: {
//           improvementValue: 6,
//           scoreImpact: 3.5,
//         },
//       },
//       {
//         name: "Planned Maintenance %",
//         currentValue: 55,
//         effectWeight: 0.2,
//         rootCause: "High corrective maintenance ratio and poor scheduling",
//         aiAdvice: "Use AI scheduling tools to increase planned maintenance ratio",
//         simulation: {
//           improvementValue: 78,
//           scoreImpact: 3,
//         },
//       },
//       {
//         name: "OEE Availability",
//         currentValue: 82,
//         effectWeight: 0.2,
//         rootCause: "Unplanned downtime and equipment failure frequency",
//         aiAdvice: "Deploy real-time AI monitoring to reduce downtime and improve availability",
//         simulation: {
//           improvementValue: 90,
//           scoreImpact: 2.5,
//         },
//       },
//     ],
//   },

//   // Environment pillar
//   {
//     key: "Environment",
//     short: "Energy per unit, waste recycling",
//     overview: "Environment tracks energy consumption per unit, recycling rates and waste reduction.",
//     score: 88,
//     kpis: [
//       {
//         name: "Energy per Unit",
//         currentValue: 4.8,
//         effectWeight: 0.4,
//         rootCause: "Inefficient energy usage and outdated equipment",
//         aiAdvice: "Implement AI energy optimization systems and smart metering",
//         simulation: {
//           improvementValue: 3.6,
//           scoreImpact: 4,
//         },
//       },
//       {
//         name: "Waste Recycling Rate",
//         currentValue: 65,
//         effectWeight: 0.3,
//         rootCause: "Incomplete waste segregation and manual recycling operations",
//         aiAdvice: "Use AI-powered waste sorting and recycling process optimization",
//         simulation: {
//           improvementValue: 82,
//           scoreImpact: 3,
//         },
//       },
//       {
//         name: "Emissions tCO2e / unit",
//         currentValue: 1.05,
//         effectWeight: 0.3,
//         rootCause: "High fossil fuel usage and inefficient process emissions control",
//         aiAdvice: "Deploy AI emissions monitoring and transition to low-carbon energy sources",
//         simulation: {
//           improvementValue: 0.75,
//           scoreImpact: 3.5,
//         },
//       },
//     ],
//   },
// ];
const SAMPLE_PILLARS: Pillar[] = [
  {
    key: "Safety",
    short: "Zero incidents, proactive reporting",
    overview: "Safety focuses on preventing accidents, reporting near-misses and ensuring PPE and procedures are followed.",
    score: 72,
    kpis: [
      {
        name: "Accident Frequency Rate",
        currentValue: 1.2,
        unit: "/hr",
        effectWeight: 0.4,
        rootCause:
          "Insufficient real-time detection of on-site hazards, delayed reporting of unsafe conditions, and inconsistent PPE monitoring during shift transitions.",
        aiAdvice:
          "1) Deploy computer vision AI for PPE enforcement and real-time hazard detection.\n2) Implement predictive analytics to anticipate high-risk zones based on past incidents and worker movement patterns.",
        simulation: {
          improvementValue: 0.8,
          scoreImpact: 4,
          sopChange: "Mandate AI-assisted hazard scan and PPE check at the start of every shift.",
          aiIntervention: "Computer Vision PPE/Hazard Monitoring",
          efficiencyBoost: "18%",
          confidence: "92%",
        },
      },

      {
        name: "Near Miss Reporting Rate",
        unit: "%",
        currentValue: 60,
        effectWeight: 0.3,
        rootCause:
          "Workers hesitate to report near-miss events due to fear of blame, lack of anonymity, and absence of an easy mobile-first reporting workflow.",
        aiAdvice:
          "1) Use anonymous AI-powered reporting tools to auto-classify and log near-miss events.\n2) Introduce an NLP chatbot that guides workers to file structured reports in less than 30 seconds.",
        simulation: {
          improvementValue: 80,
          scoreImpact: 3,
          sopChange: "Install digital reporting kiosks with automatic anonymization and category tagging.",
          aiIntervention: "NLP-powered Reporting Assistant",
          efficiencyBoost: "25%",
          confidence: "88%",
        },
      },

      {
        name: "PPE Compliance",
        unit: "%",
        currentValue: 85,
        effectWeight: 0.2,
        rootCause:
          "PPE violations go unnoticed in large coverage areas. Manual checks are inconsistent, and workers occasionally bypass PPE gates during rush hours.",
        aiAdvice:
          "1) Automate PPE enforcement using smart CCTV with real-time alerts.\n2) Implement AI-driven access control where a worker is denied entry if PPE is missing.",
        simulation: {
          improvementValue: 95,
          scoreImpact: 2,
          sopChange: "Enable PPE detection gates and enforce automated alerts for missing PPE.",
          aiIntervention: "CCTV-based PPE Enforcement",
          efficiencyBoost: "12%",
          confidence: "90%",
        },
      },

      {
        name: "Safety Training Hours per Employee",
        unit: "hrs",
        currentValue: 12,
        effectWeight: 0.1,
        rootCause:
          "Training programs are generic, not tailored to worker skill level, and often outdated. Employees forget critical safety procedures due to long gaps between refresher courses.",
        aiAdvice:
          "1) Use AI-personalized training with adaptive difficulty based on employee performance.\n2) Deploy micro-training modules with automated reminders triggered by incident patterns.",
        simulation: {
          improvementValue: 16,
          scoreImpact: 1,
          sopChange: "Mandatory quarterly micro-trainings tailored via AI.",
          aiIntervention: "AI Training Personalization Engine",
          efficiencyBoost: "30%",
          confidence: "85%",
        },
      },
    ],
  },

  {
    key: "Cost Deployment",
    short: "Cost per unit, losses by category",
    overview: "Cost Deployment measures the impact of losses and cost per unit across production processes.",
    score: 75,
    kpis: [
      {
        name: "Cost per Unit",
        unit: "Rs/unit",
        currentValue: 12.5,
        effectWeight: 0.35,
        rootCause:
          "High procurement cost due to poor supplier synchronization, excessive scrap generated during shift changes, and inefficient raw material planning that causes frequent overstocking or emergency purchases.",
        aiAdvice:
          "1) Use AI-driven supply chain optimization to predict demand and auto-balance supplier schedules.\n2) Deploy vision-based scrap detection models to identify material loss in real time.",
        simulation: {
          improvementValue: 10.8,
          scoreImpact: 4.5,
          sopChange: "Automate supplier scheduling and implement AI-based scrap classification.",
          aiIntervention: "Supply Chain Optimization Engine",
          efficiencyBoost: "14%",
          confidence: "91%",
        },
      },

      {
        name: "Loss by Category",
        unit: "Rs/loss",
        currentValue: 7.2,
        effectWeight: 0.25,
        rootCause:
          "Losses remain untracked because downtime reasons are not classified properly, machine efficiencies vary across shifts, and root cause analysis is performed manually with delay.",
        aiAdvice:
          "1) Implement AI predictive maintenance to detect equipment slowdown before breakdown.\n2) Enable automated loss tagging using machine telemetry and event classification AI.",
        simulation: {
          improvementValue: 5.5,
          scoreImpact: 3,
          sopChange: "Weekly loss review integrated with AI recommendations and automated tagging.",
          aiIntervention: "Predictive Maintenance Model",
          efficiencyBoost: "22%",
          confidence: "89%",
        },
      },

      {
        name: "Cost Reduction ",
        currentValue: 8,
        unit: "%",
        effectWeight: 0.25,
        rootCause:
          "Cost fluctuation is not monitored in real time, pricing for materials is static, and there is no AI forecasting to benchmark cost trends, leading to missed saving opportunities.",
        aiAdvice:
          "1) Deploy AI-based cost analytics to predict cost spikes and create actionable insights.\n2) Implement dynamic pricing automation to optimize purchase timing and vendor selection.",
        simulation: {
          improvementValue: 14,
          scoreImpact: 3.8,
          sopChange: "Introduce real-time AI-based cost dashboards with predictive alerts.",
          aiIntervention: "Cost Analytics AI",
          efficiencyBoost: "30%",
          confidence: "86%",
        },
      },

      {
        name: "Waste Cost",
        currentValue: 3.6,
        unit: "Rs/waste",
        effectWeight: 0.15,
        rootCause:
          "Waste segregation is inconsistent due to manual sorting, recyclable material is often mixed with general waste, and workers lack feedback on waste generation hotspots.",
        aiAdvice:
          "1) Use AI-powered waste classification systems to identify recyclable materials instantly.\n2) Apply ML-based waste pattern analysis to optimize recycling routes and material reuse.",
        simulation: {
          improvementValue: 2.4,
          scoreImpact: 2,
          sopChange: "Enforce AI-guided waste sorting stations across all production zones.",
          aiIntervention: "AI Waste Classifier",
          efficiencyBoost: "20%",
          confidence: "87%",
        },
      },
    ],
  },
  // QUALITY
  //   {
  //     key: "Quality",
  //     short: "DPMO, yields, customer complaints",
  //     overview: "Quality indicates defects, yield (Y in YET), customer complaints and effectiveness of inspection.",
  //     score: 68,
  //     kpis: [
  //       {
  //         name: "DPMO (Defects per Million Opportunities)",
  //         currentValue: 3500,
  //         unit: "DPMO",
  //         effectWeight: 0.35,
  //         rootCause: "Manual inspection inconsistencies and material quality variability",
  //         aiAdvice: "Introduce AI visual inspection and predictive defect models",
  //         simulation: {
  //           improvementValue: 2200,
  //           scoreImpact: 5,
  //           sopChange: "Enable mandatory AI-assisted QC checks",
  //           aiIntervention: "Vision-Based Surface Defect AI",
  //           efficiencyBoost: "40%",
  //           confidence: "93%",
  //         },
  //       },
  //       {
  //         name: "Yield (%)",
  //         currentValue: 89,
  //         unit: "%",
  //         effectWeight: 0.25,
  //         rootCause: "Variability in process parameters and raw materials",
  //         aiAdvice: "Use ML models to adjust process parameters in real time",
  //         simulation: {
  //           improvementValue: 94,
  //           scoreImpact: 3.5,
  //           sopChange: "Introduce digital twins for process control",
  //           aiIntervention: "Real-time ML Parameter Optimizer",
  //           efficiencyBoost: "12%",
  //           confidence: "90%",
  //         },
  //       },
  //       {
  //         name: "Customer Complaints (count)",
  //         currentValue: 120,
  //         unit: "count",
  //         effectWeight: 0.25,
  //         rootCause: "Delayed defect detection and lack of root cause analysis",
  //         aiAdvice: "Deploy AI complaints clustering and early defect detection",
  //         simulation: {
  //           improvementValue: 75,
  //           scoreImpact: 3,
  //           sopChange: "Automate RCA workflow using AI clustering",
  //           aiIntervention: "Complaint Clustering NLP Engine",
  //           efficiencyBoost: "25%",
  //           confidence: "85%",
  //         },
  //       },
  //       {
  //         name: "Rework Rate (%)",
  //         unit: "%",
  //         currentValue: 7.5,
  //         effectWeight: 0.15,
  //         rootCause: "Inconsistent adherence to quality standards",
  //         aiAdvice: "Implement AI-driven process control and operator feedback",
  //         simulation: {
  //           improvementValue: 4.5,
  //           scoreImpact: 2,
  //           sopChange: "Introduce operator AI assistance during inspections",
  //           aiIntervention: "Process Drift Detection AI",
  //           efficiencyBoost: "18%",
  //           confidence: "88%",
  //         },
  //       },
  //     ],
  //   },
  {
    key: "Quality",
    short: "DPMO, yields, customer complaints",
    overview: "Quality indicates defects, yield, customer complaints, and effectiveness of inspection.",
    score: 68,
    kpis: [
      {
        name: "Defects per Million Opportunities",
        currentValue: 3500,
        unit: "DPMO",
        effectWeight: 0.35,
        rootCause:
          "Inconsistent manual inspection due to operator fatigue, variation in lighting and inspection angle, and fluctuating raw material quality that introduces micro-defects which are not captured early in the process.",
        aiAdvice:
          "1) Introduce AI-based visual inspection to detect micro-defects in real time.\n2) Deploy predictive defect modeling to identify defect patterns before they occur.",
        simulation: {
          improvementValue: 2200,
          scoreImpact: 5,
          sopChange: "Enable mandatory AI-assisted QC checks at all inspection stations.",
          aiIntervention: "Vision-Based Surface Defect AI",
          efficiencyBoost: "40%",
          confidence: "93%",
        },
      },

      {
        name: "Yield ",
        currentValue: 89,
        unit: "%",
        effectWeight: 0.25,
        rootCause:
          "Process instability due to uncontrolled variation in machine settings, inconsistent material batch properties, and lack of continuous monitoring to maintain optimal process windows.",
        aiAdvice:
          "1) Use ML models to adjust process parameters dynamically based on live sensor data.\n2) Deploy an AI digital twin to predict and prevent parameter drift before yield drops.",
        simulation: {
          improvementValue: 94,
          scoreImpact: 3.5,
          sopChange: "Introduce digital twins for real-time process optimization.",
          aiIntervention: "Real-time ML Parameter Optimizer",
          efficiencyBoost: "12%",
          confidence: "90%",
        },
      },

      {
        name: "Customer Complaints",
        currentValue: 120,
        unit: "count",
        effectWeight: 0.25,
        rootCause:
          "Slower detection of internal quality issues, fragmented customer feedback channels, and no automated correlation between complaint categories and upstream process anomalies.",
        aiAdvice:
          "1) Deploy NLP-based clustering to group complaints and identify hidden patterns.\n2) Implement early defect detection AI to flag repeated issues before products leave the factory.",
        simulation: {
          improvementValue: 75,
          scoreImpact: 3,
          sopChange: "Automate Root Cause Analysis workflow using AI complaint clustering.",
          aiIntervention: "Complaint Clustering NLP Engine",
          efficiencyBoost: "25%",
          confidence: "85%",
        },
      },

      {
        name: "Rework Rate",
        currentValue: 7.5,
        unit: "%",
        effectWeight: 0.15,
        rootCause:
          "Operators lack real-time feedback during production, quality standards vary by shift, and process drift goes unnoticed until defects accumulate, triggering avoidable rework cycles.",
        aiAdvice:
          "1) Implement AI-driven process monitoring to predict drift and automatically alert operators.\n2) Deploy AI-guided operator feedback that highlights deviations while production is running.",
        simulation: {
          improvementValue: 4.5,
          scoreImpact: 2,
          sopChange: "Introduce AI assistance during operator inspections.",
          aiIntervention: "Process Drift Detection AI",
          efficiencyBoost: "18%",
          confidence: "88%",
        },
      },
    ],
  },
  // DELIVERY
  //   {
  //     key: "Delivery",
  //     short: "On-time delivery, lead time reduction",
  //     overview: "Delivery measures OTDR (on-time delivery rate), throughput and lead time improvement.",
  //     score: 90,
  //     kpis: [
  //       {
  //         name: "On-time Delivery Rate",
  //         unit: "%",
  //         currentValue: 92,
  //         effectWeight: 0.4,
  //         rootCause: "Limited real-time shipment tracking and route optimization",
  //         aiAdvice: "Implement AI-based real-time tracking and dynamic route planning",
  //         simulation: {
  //           improvementValue: 97,
  //           scoreImpact: 3.5,
  //           sopChange: "Mandate AI GPS routing for all shipments",
  //           aiIntervention: "Predictive Logistics AI",
  //           efficiencyBoost: "8%",
  //           confidence: "93%",
  //         },
  //       },
  //       {
  //         name: "Lead Time",
  //         unit: "days",
  //         currentValue: 5.3,
  //         effectWeight: 0.25,
  //         rootCause: "Inefficient order processing and bottlenecks in logistics",
  //         aiAdvice: "Apply AI predictive analytics to optimize order processing",
  //         simulation: {
  //           improvementValue: 3.8,
  //           scoreImpact: 2.8,
  //           sopChange: "Introduce AI workflow orchestration",
  //           aiIntervention: "Order Flow Optimizer AI",
  //           efficiencyBoost: "22%",
  //           confidence: "89%",
  //         },
  //       },
  //       {
  //         name: "Throughput",
  //         currentValue: 1200,
  //         effectWeight: 0.2,
  //         unit: "units/day",
  //         rootCause: "Suboptimal production scheduling and equipment downtime",
  //         aiAdvice: "Deploy AI for production scheduling and downtime prediction",
  //         simulation: {
  //           improvementValue: 1350,
  //           scoreImpact: 1.8,
  //           sopChange: "Adopt AI-scheduler for all shifts",
  //           aiIntervention: "Production Scheduling AI",
  //           efficiencyBoost: "12%",
  //           confidence: "87%",
  //         },
  //       },
  //       {
  //         name: "On-time Shipment %",
  //         currentValue: 89,
  //         effectWeight: 0.15,
  //         unit: "%",
  //         rootCause: "Lack of proactive shipment delay alerts and coordination",
  //         aiAdvice: "Use AI alerting system for shipment delays",
  //         simulation: {
  //           improvementValue: 95,
  //           scoreImpact: 1.2,
  //           sopChange: "Enable predictive alerting for all dispatches",
  //           aiIntervention: "Shipment Delay Predictor",
  //           efficiencyBoost: "9%",
  //           confidence: "85%",
  //         },
  //       },
  //     ],
  //   },
  {
    key: "Delivery",
    short: "On-time delivery, lead time reduction",
    overview: "Delivery measures OTDR (on-time delivery rate), throughput, logistics efficiency, and lead time improvement.",
    score: 80,
    kpis: [
      {
        name: "On-time Delivery Rate",
        unit: "%",
        currentValue: 92,
        effectWeight: 0.4,
        rootCause:
          "Shipments are not tracked end-to-end in real time, dispatch teams rely on manual calls to confirm movement status, and there is no AI-driven prediction of traffic delays or hub congestion. The lack of intelligent route optimization increases variability in delivery times.",
        aiAdvice:
          "1) Implement AI-based real-time shipment tracking with predictive delay alerts.\n2) Use dynamic AI route planning that adjusts to traffic, weather, and fleet load conditions.",
        simulation: {
          improvementValue: 97,
          scoreImpact: 3.5,
          sopChange: "Mandate AI GPS routing for all shipments with automated delay alerts.",
          aiIntervention: "Predictive Logistics AI",
          efficiencyBoost: "8%",
          confidence: "93%",
        },
      },

      {
        name: "Lead Time",
        unit: "days",
        currentValue: 5.3,
        effectWeight: 0.25,
        rootCause:
          "Order processing is partially manual, causing delays between order confirmation and production scheduling. Workflow bottlenecks occur at material staging and packaging due to poor visibility into queue lengths and operator load balancing.",
        aiAdvice:
          "1) Apply AI predictive analytics to dynamically detect bottlenecks and rebalance workloads.\n2) Deploy AI workflow orchestration to automate order routing, prioritization, and timestamp-level process optimization.",
        simulation: {
          improvementValue: 3.8,
          scoreImpact: 2.8,
          sopChange: "Introduce AI workflow orchestration across order-to-dispatch pipeline.",
          aiIntervention: "Order Flow Optimizer AI",
          efficiencyBoost: "22%",
          confidence: "89%",
        },
      },

      {
        name: "Throughput",
        currentValue: 1200,
        unit: "units/day",
        effectWeight: 0.2,
        rootCause:
          "Production schedules are static and do not react to real-time demand or machine health. Downtime prediction is reactive instead of proactive, causing sudden throughput drops. Lack of AI-based load scheduling causes inefficiencies across shifts.",
        aiAdvice:
          "1) Deploy AI scheduling to dynamically optimize production sequences for maximum throughput.\n2) Use predictive maintenance AI to forecast machine failures and schedule repairs without impacting flow.",
        simulation: {
          improvementValue: 1350,
          scoreImpact: 1.8,
          sopChange: "Adopt AI-based production scheduler for all shifts.",
          aiIntervention: "Production Scheduling AI",
          efficiencyBoost: "12%",
          confidence: "87%",
        },
      },

      {
        name: "On-time Shipment ",
        currentValue: 89,
        unit: "%",
        effectWeight: 0.15,
        rootCause:
          "Delays are detected only after they happen because dispatch tracking is passive. No predictive alerts indicate when a shipment will miss its committed time, and coordination between logistics, warehouse, and customer teams is manual.",
        aiAdvice:
          "1) Use AI to predict late shipments before they occur and trigger priority handling.\n2) Deploy automated coordination alerts that synchronize logistics, warehouse, and customer communication in real time.",
        simulation: {
          improvementValue: 95,
          scoreImpact: 1.2,
          sopChange: "Enable predictive delay alerting for all dispatches.",
          aiIntervention: "Shipment Delay Predictor",
          efficiencyBoost: "9%",
          confidence: "85%",
        },
      },
    ],
  },
  // PEOPLE DEVELOPMENT
  //   {
  //     key: "People Development",
  //     short: "Training, skills & growth",
  //     overview: "People Development looks at training hours, skill matrix coverage and employee engagement.",
  //     score: 72,
  //     kpis: [
  //       {
  //         name: "Training Hours / Employee",
  //         currentValue: 18,
  //         unit: "hrs",
  //         effectWeight: 0.4,
  //         rootCause: "Limited personalized training paths and manual tracking",
  //         aiAdvice: "Integrate AI personalized training plans and automated tracking",
  //         simulation: {
  //           improvementValue: 24,
  //           scoreImpact: 3.2,
  //           sopChange: "Weekly AI-assisted microlearning sessions",
  //           aiIntervention: "AI Learning Recommender",
  //           efficiencyBoost: "22%",
  //           confidence: "90%",
  //         },
  //       },
  //       {
  //         name: "Skill Matrix Coverage (%)",
  //         currentValue: 70,
  //         unit: "%",
  //         effectWeight: 0.35,
  //         rootCause: "Incomplete skill assessments and outdated skill mapping",
  //         aiAdvice: "Use AI-driven continuous skill assessment",
  //         simulation: {
  //           improvementValue: 85,
  //           scoreImpact: 2.8,
  //           sopChange: "Quarterly AI-evaluated skill audit",
  //           aiIntervention: "Skill Mapping AI",
  //           efficiencyBoost: "18%",
  //           confidence: "88%",
  //         },
  //       },
  //       {
  //         name: "Attrition Rate",
  //         currentValue: 12,
  //         unit: "%",
  //         effectWeight: 0.25,
  //         rootCause: "Low employee engagement and career clarity",
  //         aiAdvice: "Deploy AI sentiment analysis and career path recommendations",
  //         simulation: {
  //           improvementValue: 8,
  //           scoreImpact: 2.3,
  //           sopChange: "Introduce AI-driven feedback loop",
  //           aiIntervention: "Sentiment Analysis NLP",
  //           efficiencyBoost: "20%",
  //           confidence: "84%",
  //         },
  //       },
  //     ],
  //   },
  {
    key: "People Development",
    short: "Training, skills & growth",
    overview: "People Development evaluates employee training hours, skill coverage, engagement, and career development effectiveness.",
    score: 72,
    kpis: [
      {
        name: "Training Hours / Employee",
        currentValue: 18,
        unit: "hrs",
        effectWeight: 0.4,
        rootCause:
          "Employees follow generic training programs with little personalization. Tracking completion is manual and error-prone. Some high-impact skills are not covered frequently, leading to skill gaps and inefficiencies.",
        aiAdvice:
          "1) Integrate AI personalized training plans based on employee skill gaps and learning pace.\n2) Automate tracking of completion, microlearning progress, and skill validation using AI dashboards.",
        simulation: {
          improvementValue: 24,
          scoreImpact: 3.2,
          sopChange: "Weekly AI-assisted microlearning sessions with automatic progress tracking.",
          aiIntervention: "AI Learning Recommender",
          efficiencyBoost: "22%",
          confidence: "90%",
        },
      },
      {
        name: "Skill Matrix Coverage ",
        currentValue: 70,
        unit: "%",
        effectWeight: 0.35,
        rootCause:
          "Skill assessments are incomplete and infrequent. Skills mapping is outdated and doesn't reflect actual capabilities. Managers lack real-time insights into skill gaps for critical roles, leading to mismatched project assignments.",
        aiAdvice:
          "1) Use AI-driven continuous skill assessment and gap detection.\n2) Provide AI suggestions for targeted upskilling, mentoring, and project alignment.",
        simulation: {
          improvementValue: 85,
          scoreImpact: 2.8,
          sopChange: "Quarterly AI-evaluated skill audits and tailored learning paths.",
          aiIntervention: "Skill Mapping AI",
          efficiencyBoost: "18%",
          confidence: "88%",
        },
      },
      {
        name: "Attrition Rate",
        currentValue: 12,
        unit: "%",
        effectWeight: 0.25,
        rootCause:
          "Employees have low engagement due to unclear career paths, insufficient feedback, and limited recognition. HR teams lack predictive insights to intervene proactively for retention.",
        aiAdvice:
          "1) Deploy AI sentiment analysis and predictive attrition modeling to identify at-risk employees.\n2) Recommend personalized career paths and engagement activities using AI insights.",
        simulation: {
          improvementValue: 8,
          scoreImpact: 2.3,
          sopChange: "Introduce AI-driven feedback loops and proactive retention programs.",
          aiIntervention: "Sentiment Analysis NLP",
          efficiencyBoost: "20%",
          confidence: "84%",
        },
      },
    ],
  },
  // MAINTENANCE
  //   {
  //     key: "Maintenance",
  //     short: "MTBF, MTTR, predictive maintenance",
  //     overview: "Maintenance focuses on machine reliability, repair times and preventive vs corrective mix.",
  //     score: 65,
  //     kpis: [
  //       {
  //         name: "MTBF (hrs)",
  //         currentValue: 180,
  //         unit: "hrs",
  //         effectWeight: 0.35,
  //         rootCause: "Reactive maintenance and insufficient predictive monitoring",
  //         aiAdvice: "Adopt AI-driven predictive maintenance",
  //         simulation: {
  //           improvementValue: 240,
  //           scoreImpact: 5,
  //           sopChange: "Shift to predictive-first maintenance plan",
  //           aiIntervention: "Sensor Fusion Predictive AI",
  //           efficiencyBoost: "32%",
  //           confidence: "95%",
  //         },
  //       },
  //       {
  //         name: "MTTR (hrs)",
  //         unit: "hrs",
  //         currentValue: 10,
  //         effectWeight: 0.25,
  //         rootCause: "Inefficient repair processes and lack of standardized kits",
  //         aiAdvice: "Implement AI repair optimization workflows",
  //         simulation: {
  //           improvementValue: 6,
  //           scoreImpact: 3.5,
  //           sopChange: "Introduce guided AI repair steps",
  //           aiIntervention: "Repair Optimization AI",
  //           efficiencyBoost: "28%",
  //           confidence: "90%",
  //         },
  //       },
  //       {
  //         name: "Planned Maintenance %",
  //         currentValue: 55,
  //         unit: "%",
  //         effectWeight: 0.2,
  //         rootCause: "High corrective maintenance ratio and poor scheduling",
  //         aiAdvice: "Use AI scheduling to increase planned maintenance",
  //         simulation: {
  //           improvementValue: 78,
  //           scoreImpact: 3,
  //           sopChange: "Weekly AI scheduling review",
  //           aiIntervention: "Maintenance Scheduler AI",
  //           efficiencyBoost: "35%",
  //           confidence: "92%",
  //         },
  //       },
  //       {
  //         name: "OEE Availability",
  //         currentValue: 82,
  //         effectWeight: 0.2,
  //         unit: "%",
  //         rootCause: "Unplanned downtime and equipment failures",
  //         aiAdvice: "Deploy real-time AI for downtime prediction",
  //         simulation: {
  //           improvementValue: 90,
  //           scoreImpact: 2.5,
  //           sopChange: "Integrate downtime predictor into SCADA",
  //           aiIntervention: "Downtime Prediction Model",
  //           efficiencyBoost: "12%",
  //           confidence: "89%",
  //         },
  //       },
  //     ],
  //   },
  {
    key: "Maintenance",
    short: "MTBF, MTTR, predictive maintenance",
    overview: "Maintenance evaluates machine reliability, repair efficiency, and preventive vs corrective maintenance effectiveness.",
    score: 65,
    kpis: [
      {
        name: "MTBF ",
        currentValue: 180,
        unit: "hrs",
        effectWeight: 0.35,
        rootCause:
          "Maintenance is mostly reactive; sensors are underutilized for early warning. Historical failure data is not leveraged, leading to repeated breakdowns.",
        aiAdvice:
          "1) Adopt AI-driven predictive maintenance using sensor data and historical failures.\n2) Implement anomaly detection to preempt potential breakdowns.",
        simulation: {
          improvementValue: 240,
          scoreImpact: 5,
          sopChange: "Shift to predictive-first maintenance plan with AI monitoring alerts.",
          aiIntervention: "Sensor Fusion Predictive AI",
          efficiencyBoost: "32%",
          confidence: "95%",
        },
      },
      {
        name: "MTTR",
        currentValue: 10,
        unit: "hrs",
        effectWeight: 0.25,
        rootCause:
          "Repair workflows are inconsistent; technicians lack guided repair instructions. Spare parts and kits are often unavailable or misplaced.",
        aiAdvice:
          "1) Implement AI-assisted repair optimization to guide technicians step-by-step.\n2) Optimize spare parts allocation using AI for faster resolution.",
        simulation: {
          improvementValue: 6,
          scoreImpact: 3.5,
          sopChange: "Introduce guided AI repair steps and predictive parts availability.",
          aiIntervention: "Repair Optimization AI",
          efficiencyBoost: "28%",
          confidence: "90%",
        },
      },
      {
        name: "Planned Maintenance ",
        currentValue: 55,
        unit: "%",
        effectWeight: 0.2,
        rootCause: "High corrective maintenance ratio due to poor scheduling. Planned work is delayed and insufficiently tracked.",
        aiAdvice: "1) Use AI scheduling to maximize planned maintenance coverage.\n2) Predict bottlenecks and dynamically adjust schedules.",
        simulation: {
          improvementValue: 78,
          scoreImpact: 3,
          sopChange: "Weekly AI scheduling review and dynamic adjustment of preventive tasks.",
          aiIntervention: "Maintenance Scheduler AI",
          efficiencyBoost: "35%",
          confidence: "92%",
        },
      },
      {
        name: "OEE Availability",
        currentValue: 82,
        unit: "%",
        effectWeight: 0.2,
        rootCause: "Frequent unplanned downtime due to equipment failures. Lack of real-time monitoring reduces visibility on critical assets.",
        aiAdvice: "1) Deploy AI real-time downtime prediction.\n2) Automate early alerts for bottlenecks to minimize production loss.",
        simulation: {
          improvementValue: 90,
          scoreImpact: 2.5,
          sopChange: "Integrate downtime predictor AI into SCADA and maintenance dashboards.",
          aiIntervention: "Downtime Prediction Model",
          efficiencyBoost: "12%",
          confidence: "89%",
        },
      },
    ],
  },
  // ENVIRONMENT
  //   {
  //     key: "Environment",
  //     short: "Energy per unit, waste recycling",
  //     overview: "Environment tracks energy consumption per unit, recycling rates and waste reduction.",
  //     score: 88,
  //     kpis: [
  //       {
  //         name: "Energy per Unit",
  //         currentValue: 4.8,
  //         unit: "kWh/unit",
  //         effectWeight: 0.4,
  //         rootCause: "Inefficient energy usage and outdated equipment",
  //         aiAdvice: "Implement AI energy optimization systems",
  //         simulation: {
  //           improvementValue: 3.6,
  //           scoreImpact: 4,
  //           sopChange: "Align equipment runtime with AI demand forecast",
  //           aiIntervention: "Energy Optimization AI",
  //           efficiencyBoost: "22%",
  //           confidence: "93%",
  //         },
  //       },
  //       {
  //         name: "Waste Recycling Rate",
  //         currentValue: 65,
  //         unit: "%",
  //         effectWeight: 0.3,
  //         rootCause: "Incomplete waste segregation and manual sorting",
  //         aiAdvice: "Use AI-powered waste sorting",
  //         simulation: {
  //           improvementValue: 82,
  //           scoreImpact: 3,
  //           sopChange: "Install AI waste sorting stations",
  //           aiIntervention: "Recycling Optimization AI",
  //           efficiencyBoost: "18%",
  //           confidence: "89%",
  //         },
  //       },
  //       {
  //         name: "Emissions tCO2e / unit",
  //         currentValue: 1.05,

  //         unit: "tCO2e/unit",
  //         effectWeight: 0.3,
  //         rootCause: "High fossil fuel usage and inefficient process emissions",
  //         aiAdvice: "Deploy AI emissions monitoring",
  //         simulation: {
  //           improvementValue: 0.75,
  //           scoreImpact: 3.5,
  //           sopChange: "Switch to AI-managed low-carbon process schedule",
  //           aiIntervention: "Emission Monitoring AI",
  //           efficiencyBoost: "28%",
  //           confidence: "92%",
  //         },
  //       },
  //     ],
  //   },
  {
    key: "Environment",
    short: "Energy per unit, waste recycling",
    overview: "Environment tracks energy consumption per unit, recycling rates, and waste reduction for sustainable operations.",
    score: 78,
    kpis: [
      {
        name: "Energy per Unit",
        currentValue: 4.8,
        unit: "kWh/unit",
        effectWeight: 0.4,
        rootCause:
          "Inefficient energy usage due to outdated equipment and suboptimal process scheduling. Lack of continuous monitoring leads to unnoticed energy spikes.",
        aiAdvice:
          "1) Implement AI energy optimization systems to dynamically manage equipment load.\n2) Use AI predictive scheduling to reduce peak energy usage and identify energy-saving opportunities.",
        simulation: {
          improvementValue: 3.6,
          scoreImpact: 4,
          sopChange: "Align equipment runtime with AI demand forecast and schedule low-energy periods automatically.",
          aiIntervention: "Energy Optimization AI",
          efficiencyBoost: "22%",
          confidence: "93%",
        },
      },
      {
        name: "Waste Recycling Rate",
        currentValue: 65,
        unit: "%",
        effectWeight: 0.3,
        rootCause: "Incomplete waste segregation, manual sorting errors, and inconsistent recycling tracking result in suboptimal recovery rates.",
        aiAdvice:
          "1) Use AI-powered waste sorting for automated classification and segregation.\n2) Implement AI analytics to track and optimize recycling performance across all processes.",
        simulation: {
          improvementValue: 82,
          scoreImpact: 3,
          sopChange: "Install AI waste sorting stations and track recycling metrics in real-time dashboards.",
          aiIntervention: "Recycling Optimization AI",
          efficiencyBoost: "18%",
          confidence: "89%",
        },
      },
      {
        name: "Emissions",
        currentValue: 1.05,
        unit: "tCO2e/unit",
        effectWeight: 0.3,
        rootCause: "High fossil fuel usage, inefficient process emissions, and lack of real-time monitoring of emission sources.",
        aiAdvice:
          "1) Deploy AI emissions monitoring to continuously measure and predict emission hotspots.\n2) Optimize process scheduling and fuel mix with AI to reduce carbon intensity per unit.",
        simulation: {
          improvementValue: 0.75,
          scoreImpact: 3.5,
          sopChange: "Switch to AI-managed low-carbon process schedule with automated alerts for emission deviations.",
          aiIntervention: "Emission Monitoring AI",
          efficiencyBoost: "28%",
          confidence: "92%",
        },
      },
    ],
  },
];

/* -------------------------
   Helper: generate simple AI advice based on score & keywords
   (You can replace this with a call to your AI service)
   ------------------------- */
function generateAIAdvisory(pillar: Pillar): string[] {
  const base: string[] = [];

  const score = typeof pillar.score === "number" ? pillar.score : 70;

  // Generic suggestions by score buckets
  if (score >= 85) {
    base.push(
      `Performance strong (${score}). Consider scaling best-practices across other lines.`,
      "Capture case studies and automate reporting to preserve gains."
    );
  } else if (score >= 70) {
    base.push(
      `Healthy but improvable (${score}). Focus on targeted optimizations.`,
      "Prioritize quick wins: automation of manual checks and KPI dashboards."
    );
  } else if (score >= 50) {
    base.push(
      `Moderate (${score}). Recommend prioritized action plan and pilot projects.`,
      "Deploy focused pilots (e.g., predictive maintenance on 1 line) and measure ROI."
    );
  } else {
    base.push(
      `Low (${score}). Requires rapid intervention and root-cause analysis.`,
      "Run a rapid assessment: telemetry completeness, staffing, and controls."
    );
  }

  // Pillar-specific augmentations
  if (pillar.key === "Maintenance") {
    base.push("Recommend vibration analytics + anomaly detection to reduce MTTR.", "Move >50% tasks to predictive maintenance within 6-9 months.");
  } else if (pillar.key === "Quality") {
    base.push("Apply AI-powered visual inspection at high-def bottlenecks.", "Use defect clustering to isolate root causes by machine/shift.");
  } else if (pillar.key === "Safety") {
    base.push("Introduce near-miss digital logging and incentivize reporting.", "Consider Computer Vision for PPE & zone intrusion monitoring.");
  } else if (pillar.key === "Cybersecurity") {
    base.push(
      "Prioritize asset inventory & network segmentation for OT environments.",
      "Patch management automation and least-privilege access controls."
    );
  } else if (pillar.key === "Sustainability") {
    base.push(
      "Target energy efficiency projects with quick paybacks and measure CO₂e reductions.",
      "Evaluate circularity pilots for high-volume consumables."
    );
  }

  // Limit to 6 suggestions
  return base.slice(0, 6);
}

/* -------------------------
   Radar chart component
   ------------------------- */
// const RadarChart: React.FC<{ pillars: Pillar[] }> = ({ pillars }) => {
//   const radarData = useMemo(() => {
//     const indicator = pillars
//       .slice(0, 7) // show first 7 WCM pillars in radar (adjust as needed)
//       .map((p) => ({ name: p.key, max: 100 }));

//     const values = pillars.slice(0, 7).map((p) => p.score ?? 0);

//     return { indicator, values };
//   }, [pillars]);

//   const option = useMemo(
//     () => ({
//       title: {
//         text: "WCM KPI Radar Overview",
//         left: "center",
//       },
//       tooltip: {
//         show: true,
//       },
//       radar: {
//         indicator: radarData.indicator,
//         radius: 100,
//         splitNumber: 5,
//         shape: "polygon",
//         name: {
//           textStyle: {
//             color: "#333",
//             fontSize: 12,
//           },
//         },
//       },
//       series: [
//         {
//           type: "radar",
//           data: [
//             {
//               value: radarData.values,
//               name: "WCM Score",
//               areaStyle: {
//                 opacity: 0.2,
//               },
//               lineStyle: {
//                 width: 2,
//               },
//             },
//           ],
//         },
//       ],
//     }),
//     [radarData]
//   );

//   return (
//     <div className="w-full max-w-4xl mx-auto">
//       <ReactECharts option={option} style={{ height: 340 }} />
//     </div>
//   );
// };

const RadarChart: React.FC<{ pillars: Pillar[] }> = ({ pillars }) => {
  const radarData = useMemo(() => {
    const indicator = pillars
      .slice(0, 7) // show first 7 WCM pillars
      .map((p) => ({ name: p.key, max: 100 }));

    const values = pillars.slice(0, 7).map((p) => p.score ?? 0);

    return { indicator, values };
  }, [pillars]);

  //   const option = useMemo(
  //     () => ({
  //       title: {
  //         text: "WCM KPI Radar Overview",
  //         left: "center",
  //         top: 10,
  //         textStyle: {
  //           fontSize: 16,
  //           fontWeight: "600",
  //           color: "#f0f0f0",
  //         },
  //       },
  //       tooltip: {
  //         trigger: "item",
  //         formatter: (params: any) => {
  //           return `<strong>${params.seriesName}</strong><br/>${params.value
  //             .map((v: number, i: number) => `${radarData.indicator[i].name}: ${v}`)
  //             .join("<br/>")}`;
  //         },
  //         backgroundColor: "rgba(50,50,50,0.85)",
  //         textStyle: { color: "#fff" },
  //       },
  //       radar: {
  //         radius: "70%",
  //         splitNumber: 5,
  //         shape: "polygon",
  //         name: {
  //           textStyle: {
  //             color: "#cbd5e1",
  //             fontSize: 12,
  //             fontWeight: "500",
  //           },
  //         },
  //         splitLine: {
  //           lineStyle: {
  //             color: ["#64748b", "#475569", "#334155", "#1e293b", "#0f172a"],
  //           },
  //         },
  //         splitArea: {
  //           areaStyle: {
  //             color: ["rgba(99,102,241,0.05)", "rgba(99,102,241,0.1)"],
  //           },
  //         },
  //         axisLine: {
  //           lineStyle: { color: "#64748b" },
  //         },
  //       },
  //       series: [
  //         {
  //           type: "radar",
  //           name: "WCM Score",
  //           data: [
  //             {
  //               value: radarData.values,
  //               name: "WCM Score",
  //               symbol: "circle",
  //               symbolSize: 6,
  //               lineStyle: {
  //                 color: "#6366f1",
  //                 width: 3,
  //               },
  //               areaStyle: {
  //                 color: "rgba(99,102,241,0.3)",
  //               },
  //               itemStyle: {
  //                 color: "#facc15",
  //                 borderColor: "#fbbf24",
  //                 borderWidth: 2,
  //               },
  //             },
  //           ],
  //         },
  //       ],
  //       backgroundColor: "transparent",
  //     }),
  //     [radarData]
  //   );
  const option = useMemo(
    () => ({
      title: {
        text: "",
        left: "center",
        top: 0,
        textStyle: {
          fontSize: 16,
          fontWeight: "600",
          color: "#ffffff",
        },
      },
      tooltip: {
        trigger: "item",
        backgroundColor: "rgba(0,0,0,0.8)",
        textStyle: { color: "#fff" },
        formatter: (params: any) => {
          return `<strong>${params.seriesName}</strong><br/>${params.value
            .map((v: number, i: number) => `${radarData.indicator[i].name}: ${v}`)
            .join("<br/>")}`;
        },
      },
      radar: {
        radius: "70%",
        indicator: radarData.indicator,
        splitNumber: 5,
        shape: "polygon",
        name: {
          textStyle: {
            color: "#e2e8f0", // bright slate
            fontSize: 12,
            fontWeight: 500,
          },
        },
        splitLine: {
          lineStyle: {
            color: ["rgba(255,255,255,0.2)", "rgba(255,255,255,0.25)", "rgba(255,255,255,0.3)", "rgba(255,255,255,0.35)", "rgba(255,255,255,0.4)"],
          },
        },
        splitArea: {
          areaStyle: {
            color: ["rgba(99,102,241,0.08)", "rgba(99,102,241,0.14)"],
          },
        },
        axisLine: {
          lineStyle: { color: "rgba(255,255,255,0.3)" },
        },
      },
      series: [
        {
          type: "radar",
          name: "WCM Score",
          data: [
            {
              value: radarData.values,
              name: "WCM Score",
              symbol: "circle",
              symbolSize: 6,
              lineStyle: {
                color: "#818cf8",
                width: 3,
              },
              areaStyle: {
                color: "rgba(129,140,248,0.4)",
              },
              itemStyle: {
                color: "#facc15",
                borderColor: "#fde047",
                borderWidth: 2,
              },
            },
          ],
        },
      ],
      backgroundColor: "transparent",
    }),
    [radarData]
  );
  return (
    // <div className="w-full max-w-4xl mx-auto p-4 bg-slate-800/50 rounded-xl border border-slate-700 shadow-lg">
    <div className="w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left">
      <ReactECharts option={option} style={{ height: 360 }} />
    </div>
  );
};

/* -------------------------
   Pillar Card component
   ------------------------- */
const PillarCard: React.FC<{
  pillar: Pillar;
  onClick: (p: Pillar) => void;
}> = ({ pillar, onClick }) => {
  // color cue based on score
  const score = pillar.score ?? 70;
  const scoreColor = score >= 80 ? "bg-emerald-400" : score >= 65 ? "bg-yellow-400" : "bg-red-400";

  return (
    <button
      onClick={() => onClick(pillar)}
      className="shadow-sm hover:shadow-md transition-shadow rounded-lg p-4 bg-white dark:bg-slate-800 flex flex-col justify-between text-left border"
      title={pillar.short}
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-md font-semibold">{pillar.key}</h4>
          <div className={`w-10 h-6 rounded-full ${scoreColor} text-xs flex items-center justify-center text-white`}>{score}</div>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300">{pillar.short}</p>
      </div>

      <div className="mt-4 text-xs text-slate-500">
        <span className="italic">Click for details & AI advisory</span>
      </div>
    </button>
  );
};

/* -------------------------
   Modal (simple)
   ------------------------- */
const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  title?: string;
  children?: React.ReactNode;
}> = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
      <div className="relative bg-white dark:bg-slate-900 rounded-lg max-w-4xl w-full mx-auto shadow-xl overflow-auto" style={{ maxHeight: "85vh" }}>
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button className="text-slate-600 hover:text-slate-900" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="p-4">{children}</div>
      </div>
    </div>
  );
};
// const WCMModalContent: React.FC<{ selected: Pillar }> = ({ selected }) => {

const WCMModalContent: React.FC<{ selected: Pillar; closeModal: () => void }> = ({ selected, closeModal }) => {
  // appliedMap: { [kpiIndex]: true } means applied
  const [appliedMap, setAppliedMap] = useState<Record<number, boolean>>({});
  // dynamicScore = selected.score + sum(applied impacts)
  const [dynamicScore, setDynamicScore] = useState<number>(selected.score ?? 0);

  // derived: sum of all KPI scoreImpacts (used by Apply All)
  const totalPossibleImprovement = useMemo(
    () =>
      (selected.kpis || []).reduce((sum: number, kpi: any) => {
        const v = Number(kpi?.simulation?.scoreImpact ?? 0);
        return sum + (isFinite(v) ? v : 0);
      }, 0),
    [selected]
  );

  // initialize when the selected pillar changes
  useEffect(() => {
    setAppliedMap({});
    setDynamicScore(selected.score ?? 0);
  }, [selected]);

  // toggle a single KPI apply/reset
  const toggleApply = (idx: number) => {
    const impact = Number(selected.kpis[idx]?.simulation?.scoreImpact ?? 0);
    setAppliedMap((prev) => {
      const currently = !!prev[idx];
      const next = { ...prev, [idx]: !currently };
      // update dynamicScore based on toggle
      setDynamicScore((s) => (currently ? s - impact : s + impact));
      return next;
    });
  };

  // apply all KPIs
  const applyAll = () => {
    const newMap: Record<number, boolean> = {};
    selected.kpis.forEach((_: any, i: number) => (newMap[i] = true));
    setAppliedMap(newMap);
    setDynamicScore((selected.score ?? 0) + totalPossibleImprovement);
  };

  // reset all
  const resetAll = () => {
    setAppliedMap({});
    setDynamicScore(selected.score ?? 0);
  };

  return (
    <div className="space-y-6 text-slate-200">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800/60 to-slate-900/50 backdrop-blur-xl border border-slate-600 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold mb-2">{selected.key} </h2>
            <p className="text-slate-400">{selected.overview}</p>
          </div>

          <div className="flex flex-col items-end gap-2">
            {/* <div className="flex gap-2">
              <button
                onClick={applyAll}
                className="px-3 py-2 bg-green-600 hover:bg-green-700 rounded-md text-white text-sm shadow"
                title="Apply all recommendations"
              >
                Apply All
              </button>
              <button onClick={resetAll} className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-md text-white text-sm shadow" title="Reset all">
                Reset All
              </button>
            </div> */}

            {/* <button onClick={closeModal} className="px-3 py-2 bg-slate-600 hover:bg-slate-500 rounded-md text-white text-sm" title="Close">
              Close
            </button> */}
          </div>
        </div>
      </div>

      {/* KPI GRID */}
      <ul className="space-y-4">
        <div className="flex gap-2">
          <button
            onClick={applyAll}
            className="px-3 py-2 bg-purple-600 hover:bg-purple-800 rounded-md text-white text-sm shadow"
            title="Apply all recommendations"
          >
            Apply AI Recommendations
          </button>
          <button onClick={resetAll} className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-md text-white text-sm shadow" title="Reset all">
            Reset All
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
          {selected.kpis.map((kpi: any, idx: number) => {
            const applied = !!appliedMap[idx];
            const presentValue = Number(kpi.currentValue) + Number(kpi.simulation.scoreImpact ?? 0);

            return (
              <li
                key={idx}
                className={`p-5 rounded-xl border shadow-lg transition-all duration-300 ${
                  applied ? "bg-slate-800/30 border-green-500/40 shadow-green-400/10" : "bg-slate-800/50 border-slate-700"
                }`}
              >
                {/* KPI header box */}
                <div className="relative h-32  p-4 rounded-xl border border-slate-600 bg-slate-900/50 shadow-lg backdrop-blur-md justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-lg text-slate-100">{kpi.name}</h3>
                    <p className="text-xs text-slate-400 mt-1">Key Performance Indicator</p>
                  </div>

                  {/* <div className="px-3 py-1 rounded-lg bg-red-600/20 border border-blue-400/40">
                    <span className="text-red-300 text-sm font-mono">{kpi.currentValue}</span>
                  </div> */}
                  {/* <div className="px-3 py-1 rounded-lg bg-blue-600/20 border border-blue-400/40 flex items-baseline gap-1">
                    <span className="text-white-300 text-lg font-mono">{kpi.currentValue}</span>
                    {kpi.unit && <span className="text-white-400 text-[10px] font-semibold opacity-80">{kpi.unit}</span>}
                  </div> */}
                  <div className="flex justify-between items-center mt-3">
                    <div className="px-3 py-1 rounded-lg bg-blue-600/20 border border-blue-400/40 flex items-baseline gap-1">
                      <span className="text-white-300 text-lg font-mono">{kpi.currentValue}</span>
                      {kpi.unit && <span className="text-white-400 text-[10px] font-semibold opacity-80">{kpi.unit}</span>}
                    </div>

                    {/* Effect Weight Display */}
                    <div className="px-2 py-1 rounded-lg bg-green-600/20 border border-green-400/40 text-xs font-semibold text-green-100">
                      Weight: {kpi.effectWeight * 100}%
                    </div>
                  </div>

                  <div className="absolute inset-0 rounded-xl pointer-events-none bg-gradient-to-br from-white/5 to-transparent" />
                </div>

                {/* Default view when not applied */}
                {!applied ? (
                  <div className="space-y-4 mt-4">
                    {/* <div className="p-3 h-45 rounded-lg bg-red-900/20 border border-red-700/30 text-sm"> */}
                    <div className="p-3 h-[150px] rounded-lg bg-red-900/20 border border-red-700/30 text-sm">
                      <strong className="text-red-300">Root Cause:</strong>
                      <p className="text-slate-200">{kpi.rootCause}</p>
                    </div>

                    {/* <div className="p-3 rounded-lg bg-purple-900/20 border border-purple-700/30 text-sm">
                      <strong className="text-purple-300">AI Recommendation:</strong>
                    
                      <div className="space-y-2">
                        {kpi.aiAdvice.split("\n").map((line, i) => (
                          <p key={i} className="text-slate-300 text-sm">
                            {line}
                          </p>
                        ))}
                      </div>
                    </div> */}
                    <div className="p-3 h-[200px] rounded-lg bg-purple-900/20 border border-purple-700/30 text-sm">
                      <strong className="text-purple-300">AI Recommendation:</strong>

                      <div className="space-y-2 mt-2">
                        {kpi.aiAdvice.split("\n").map((line, i) => {
                          const match = line.match(/^(\d+)\)\s*(.*)$/); // Extract "1)" and the text

                          return (
                            <div key={i} className="flex items-start gap-2">
                              {/* Number bubble */}
                              <span className="text-purple-400 font-bold">{match ? `${match[1]})` : `${i + 1})`}</span>

                              {/* Advice text */}
                              <p className="text-slate-300 text-sm">{match ? match[2] : line}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      onClick={() => toggleApply(idx)}
                      className="w-full mt-3 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-900 shadow"
                    >
                      Apply AI Recommendation
                    </button>
                  </div>
                ) : (
                  /* Applied view */
                  <div className="space-y-4 mt-4 animate-fadeIn">
                    <div className="flex justify-between text-sm items-center">
                      <div>
                        <span className="text-slate-400">Current</span>
                        <div className="font-mono text-red-400 text-lg">{kpi.currentValue}</div>
                      </div>

                      <div className="text-center">
                        <span className="text-purple-400">AI Improved</span>
                        <div className="font-mono text-purple-300 text-xl font-bold animate-pulse">{kpi.simulation.improvementValue}</div>
                      </div>

                      {/* <div className="text-right">
                        <span className="text-slate-400">AI Improved</span>
                        <div className="font-mono text-green-400 text-lg">{kpi.simulation.improvementValue}</div>
                      </div> */}
                    </div>

                    {/* progress bar */}
                    <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-green-400 transition-all duration-700"
                        style={{
                          width: `${Math.min(100, Number(kpi.simulation.scoreImpact ?? 0) * 10)}%`,
                        }}
                      />
                    </div>

                    <div className="flex gap-2 flex-wrap">
                      <span className="text-xs px-3 py-1 rounded-full bg-green-700/40 text-green-300 border border-green-500/30">
                        +{kpi.simulation.scoreImpact} Score
                      </span>

                      {/* {kpi.simulation.efficiencyBoost && (
                        <span className="text-xs px-3 py-1 rounded-full bg-blue-700/40 text-blue-300 border border-blue-500/30">
                          {kpi.simulation.efficiencyBoost}
                        </span>
                      )} */}

                      <span className="text-xs px-3 py-1 rounded-full bg-purple-700/40 text-purple-300 border border-purple-500/30">AI Applied</span>
                    </div>

                    {kpi.simulation.sopChange && (
                      <div className="p-3 rounded-lg bg-green-900/20 border border-green-700/30 text-sm">
                        <strong className="text-green-300">SOP Update:</strong>
                        <p className="text-slate-200">{kpi.simulation.sopChange}</p>
                      </div>
                    )}

                    {kpi.simulation.aiIntervention && (
                      <div className="p-3 rounded-lg bg-blue-900/20 border border-blue-700/30 text-sm">
                        <strong className="text-blue-300">AI Intervention:</strong>
                        <p className="text-slate-200">{kpi.simulation.aiIntervention}</p>
                      </div>
                    )}

                    <button
                      onClick={() => toggleApply(idx)}
                      className="w-full mt-3 px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 shadow"
                    >
                      Reset
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </div>
      </ul>

      {/* AI TRANSFORMATION SUMMARY */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 backdrop-blur-lg border border-indigo-700 shadow-xl">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-semibold mb-4 text-indigo-300">AI Transformation Summary</h3>

          <div className="space-y-2 text-sm text-slate-300">
            <div>
              Base Score: <strong className="text-white ml-1">{selected.score} score</strong>
            </div>
            <div>
              Improved Score: <strong className="text-green-300 ml-1">{dynamicScore.toFixed(1)} score</strong>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* DYNAMIC SCORE RING */}
          <div className="flex items-center justify-center">
            <div className="relative w-36 h-36">
              <svg className="absolute inset-0" viewBox="0 0 36 36">
                <path className="text-slate-700" stroke="currentColor" strokeWidth="3" fill="none" d="M18 2a16 16 0 1 1 0 32 16 16 0 1 1 0-32" />
                <path
                  className="text-green-400 transition-all duration-700"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={`${Math.min(100, dynamicScore) * 3.6}, 360`}
                  d="M18 2a16 16 0 1 1 0 32 16 16 0 1 1 0-32"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <div className="text-xl font-bold text-green-300">{dynamicScore.toFixed(1)} score</div>
                <div className="text-xs text-slate-400">Projected</div>
              </div>
            </div>
          </div>

          {/* BENEFITS + CHECKBOX LIST */}
          <div className="md:col-span-2 space-y-3">
            {selected.kpis.map((kpi: any, idx: number) => {
              const checked = !!appliedMap[idx];
              return (
                <label
                  key={idx}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                    checked ? "bg-slate-800/30 border border-green-500/30" : "bg-transparent"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleApply(idx)}
                    className="w-4 h-4 rounded border-slate-500 text-green-400 bg-slate-900"
                  />
                  <div>
                    <div className="text-sm text-slate-300">
                      <strong className="text-green-300">{kpi.name}</strong> →{" "}
                      <span className="text-slate-400">{kpi.simulation.aiIntervention || "AI optimization applied"}</span>
                    </div>
                    <div className="text-xs text-slate-400 mt-1">+{kpi.simulation.scoreImpact} Score</div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-end gap-3">
        <button onClick={closeModal} className="px-5 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600">
          Close
        </button>
      </div>
    </div>
  );
};

export const WCMDashboard: React.FC = () => {
  const [pillars] = useState<Pillar[]>(SAMPLE_PILLARS);
  const [selected, setSelected] = useState<Pillar | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  // place this at the top inside your modal component
  const [appliedMap, setAppliedMap] = useState<{ [key: number]: boolean }>({});
  //   const [selectedIndex, setSelectedIndex] = useState(0);
  //   const [applied, setApplied] = useState(false);

  const wcmPillars = useMemo(() => pillars.slice(0, 7), [pillars]);

  function openPillar(p: Pillar) {
    setSelected(p);
    setModalOpen(true);
  }
  function closeModal() {
    setModalOpen(false);
    setSelected(null);
  }

  return (
    <div className="p-6 space-y-8 text-white">
      {/* HEADER */}
      {/* <header className="bg-gradient-to-r from-indigo-700/40 to-purple-700/40 p-6 rounded-xl shadow-xl border border-white/10 backdrop-blur-xl"> */}
      <header className="">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">WCM Hub</h1>
            <p className="text-sm text-slate-300 mt-1">Holistic excellence hub — click any pillar for KPIs + AI insights</p>
          </div>

          {/* <button
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition shadow-lg"
            onClick={() => {
              if (selected) {
                alert("AI Advisory refreshed (demo)");
              } else {
                alert("Open any pillar to refresh AI advisory.");
              }
            }}
          >
            Refresh AI Advisory
          </button> */}
        </div>
      </header>

      {/* RADAR SECTION */}
      <section className="bg-slate-800/40 p-6 rounded-xl border border-slate-700 shadow-lg backdrop-blur-xl">
        <h2 className="text-lg font-semibold mb-4">Performance Radar (WCM Pillars)</h2>
        <RadarChart pillars={wcmPillars} />
      </section>

      {/* WCM PillARs */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Core WCM Pillars</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wcmPillars.map((p) => (
            <div
              key={p.key}
              className="cursor-pointer bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left"
              onClick={() => openPillar(p)}
            >
              <h3 className="text-lg font-bold mb-2">{p.key}</h3>
              <p className="text-sm text-slate-300 line-clamp-3">{p.overview}</p>
              <div className="mt-3 text-sm font-semibold text-indigo-400">Score: {p.score} / 100</div>
            </div>
          ))}
        </div>
      </section>

      {/* INDUSTRY 4.0 / 5.0 */}
      {/* <section>
        <h2 className="text-xl font-semibold mb-4">Industry 4.0 / 5.0 Pillars</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {pillars.slice(7).map((p) => (
            <div
              key={p.key}
              className="cursor-pointer bg-slate-800/60 p-5 rounded-2xl border border-slate-700 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 hover:bg-slate-800"
              onClick={() => openPillar(p)}
            >
              <h3 className="text-lg font-bold mb-2">{p.short}</h3>
              <p className="text-sm text-slate-300 line-clamp-3">{p.overview}</p>
              <div className="mt-3 text-sm font-semibold text-teal-400">Score: {p.score} / 100</div>
            </div>
          ))}
        </div>
      </section> */}

      {/* AI Floating Button */}
      {/* <button
        onClick={() => {
          const general = {
            key: "General Advisor" as PillarKey,
            short: "AI Advisor",
            overview: "Top-level recommended improvements for all pillars.",
            kpis: ["Quality", "Maintenance", "Safety"],
            score: 75,
          } as Pillar;
          setSelected(general);
          setModalOpen(true);
        }}
        className="fixed bottom-6 right-6 bg-gradient-to-br from-rose-600 to-pink-600 text-white px-5 py-4 shadow-xl rounded-full hover:scale-110 transition-all"
      >
        AI Advisor
      </button> */}

      {/* <Modal open={modalOpen} onClose={closeModal} title={selected?.short ?? "Details"}>
        {selected ? (
          <div className="space-y-6 text-slate-200">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800/60 to-slate-900/50 backdrop-blur-xl border border-slate-600 shadow-xl">
              <h2 className="text-xl font-bold mb-2">{selected.short} – AI Impact Preview</h2>
              <p className="text-slate-400">{selected.overview}</p>
            </div>

            <ul className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
                {selected.kpis.map((kpi, idx) => {
                  const applied = appliedMap[idx] === true;
                  const presentValue = Number(kpi.currentValue) + Number(kpi.simulation.scoreImpact);

                  return (
                    <li key={idx} className="p-5 rounded-xl bg-slate-800/50 border border-slate-700 shadow-lg transition-all duration-300">
                      <div className="relative p-4 rounded-xl border border-slate-600 bg-slate-900/50 shadow-lg backdrop-blur-md flex justify-between items-center">
                        <div>
                          <h3 className="font-semibold text-lg text-slate-100">{kpi.name}</h3>
                          <p className="text-xs text-slate-400 mt-1">Key Performance Indicator</p>
                        </div>

                        <div className="px-3 py-1 rounded-lg bg-red-600/20 border border-red-400/40">
                          <span className="text-red-300 text-sm font-mono">{kpi.currentValue}</span>
                        </div>

                        <div className="absolute inset-0 rounded-xl pointer-events-none bg-gradient-to-br from-white/5 to-transparent"></div>
                      </div>

                      {!applied && (
                        <div className="space-y-4">
                          <div className="p-3 rounded-lg bg-red-900/20 border border-red-700/30 text-sm">
                            <strong className="text-red-300">Root Cause:</strong>
                            <p className="text-slate-200">{kpi.rootCause}</p>
                          </div>

                          <div className="p-3 rounded-lg bg-purple-900/20 border border-purple-700/30 text-sm">
                            <strong className="text-purple-300">AI Recommendation:</strong>
                            <p className="text-slate-200">{kpi.aiAdvice}</p>
                          </div>

                          <button
                            onClick={() => setAppliedMap((prev) => ({ ...prev, [idx]: true }))}
                            className="w-full mt-3 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 shadow"
                          >
                            Apply Recommendation
                          </button>
                        </div>
                      )}

                      {applied && (
                        <div className="space-y-4 animate-fadeIn">
                         
                         
                          <div className="flex justify-between text-sm items-center">
                          
                            <div>
                              <span className="text-slate-400">Current</span>
                              <div className="font-mono text-red-400 text-lg">{kpi.currentValue}</div>
                            </div>

                            
                            <div className="text-center">
                              <span className="text-slate-400">Present</span>
                              <div
                                className="font-mono text-amber-300 text-xl font-bold 
                 animate-pulse drop-shadow-[0_0_6px_rgba(255,200,100,0.6)]"
                              >
                                {(kpi.currentValue + kpi.simulation.scoreImpact).toFixed(2)}
                              </div>
                            </div>

                            
                            <div className="text-right">
                              <span className="text-slate-400">AI Improved</span>
                              <div className="font-mono text-green-400 text-lg">{kpi.simulation.improvementValue}</div>
                            </div>
                          </div>

                          
                          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-purple-500 to-green-400 transition-all duration-700"
                              style={{
                                width: `${Math.min(100, kpi.simulation.scoreImpact * 10)}%`,
                              }}
                            />
                          </div>

                          <div className="flex gap-2 flex-wrap">
                            <span className="text-xs px-3 py-1 rounded-full bg-green-700/40 text-green-300 border border-green-500/30">
                              +{kpi.simulation.scoreImpact} Score
                            </span>

                           

                            <span className="text-xs px-3 py-1 rounded-full bg-purple-700/40 text-purple-300 border border-purple-500/30">
                              AI Applied
                            </span>
                          </div>

                          {kpi.simulation.sopChange && (
                            <div className="p-3 rounded-lg bg-green-900/20 border border-green-700/30 text-sm">
                              <strong className="text-green-300">SOP Update:</strong>
                              <p className="text-slate-200">{kpi.simulation.sopChange}</p>
                            </div>
                          )}

                          {kpi.simulation.aiIntervention && (
                            <div className="p-3 rounded-lg bg-blue-900/20 border border-blue-700/30 text-sm">
                              <strong className="text-blue-300">AI Intervention:</strong>
                              <p className="text-slate-200">{kpi.simulation.aiIntervention}</p>
                            </div>
                          )}

                          <button
                            onClick={() => setAppliedMap((prev) => ({ ...prev, [idx]: false }))}
                            className="w-full mt-3 px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 shadow"
                          >
                            Reset
                          </button>
                        </div>
                      )}
                    </li>
                  );
                })}
              </div>
            </ul>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 backdrop-blur-lg border border-indigo-700 shadow-xl">
              <h3 className="text-lg font-semibold mb-4 text-indigo-300">AI Transformation Summary</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center justify-center">
                  <div className="relative w-32 h-32">
                    <svg className="absolute inset-0" viewBox="0 0 36 36">
                      <path
                        className="text-slate-700"
                        stroke="currentColor"
                        strokeWidth="3"
                        fill="none"
                        d="M18 2a16 16 0 1 1 0 32 16 16 0 1 1 0-32"
                      />
                      <path
                        className="text-green-400"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        fill="none"
                        strokeDasharray={`${selected.totalScore * 3.6}, 360`}
                        d="M18 2a16 16 0 1 1 0 32 16 16 0 1 1 0-32"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-green-300">{selected.totalScore}%</div>
                  </div>
                </div>

                <div className="md:col-span-2 space-y-3">
                  {selected.kpis.map((kpi, idx) => (
                    <div key={idx} className="flex gap-3">
                      <span className="w-2 h-2 rounded-full bg-green-400 mt-2"></span>
                      <p className="text-slate-300 text-sm">
                        <strong className="text-green-300">{kpi.name} improved</strong>→ {kpi.simulation.aiIntervention || "AI optimization applied"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button onClick={closeModal} className="px-5 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600">
                Close
              </button>
            </div>
          </div>
        ) : (
          <div>No pillar selected</div>
        )}
      </Modal> */}
      <Modal open={modalOpen} onClose={closeModal} title={selected?.key ?? "Details"}>
        {selected ? <WCMModalContent selected={selected} closeModal={closeModal} /> : "No pillar selected"}
      </Modal>
    </div>
  );
};

export default WCMDashboard;
