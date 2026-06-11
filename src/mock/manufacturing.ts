export interface ProcessStep {
  id: string;
  name: string;
  status: "completed" | "active" | "pending" | "warning";
  progress: number;
  details: {
    temperature?: string;
    workers?: number;
    duration?: string;
    quality?: string;
    description: string;
    parameters?: { label: string; value: string }[];
  };
}

export interface ProcessStage {
  id: string;
  name: string;
  status: "completed" | "active" | "pending";
  progress: number;
  steps: ProcessStep[];
}

export interface ManufacturingLine {
  id: string;
  name: string;
  status: "running" | "changeover" | "stopped";
  oee: number;
  stages: ProcessStage[];
  aiRecommendations: {
    id: string;
    priority: "high" | "medium" | "low";
    message: string;
    impact: string;
  }[];
}

export const manufacturingLines: ManufacturingLine[] = [
  {
    id: "biscuit",
    name: "Biscuit",
    status: "running",
    oee: 78.5,
    aiRecommendations: [
      {
        id: "ai-1",
        priority: "high",
        message: "Zone 3 temperature deviation detected. Adjust to 185°C for optimal color development.",
        impact: "FPY improvement: +2.3%",
      },
      {
        id: "ai-2",
        priority: "medium",
        message: "Dough mixing time can be reduced by 45 seconds based on viscosity analysis.",
        impact: "Cycle time reduction: 3.2%",
      },
    ],
    stages: [
      {
        id: "stage-1",
        name: "Raw Material Reception & Storage",
        status: "completed",
        progress: 100,
        steps: [
          {
            id: "step-1-1",
            name: "Flour Reception",
            status: "completed",
            progress: 100,
            details: {
              temperature: "18-22°C",
              workers: 3,
              duration: "45 mins",
              quality: "Pass",
              description: "Receiving and quality verification of incoming flour batches",
              parameters: [
                { label: "Batch ID", value: "FL-2024-8821" },
                { label: "Moisture", value: "13.2%" },
                { label: "Protein", value: "11.8%" },
              ],
            },
          },
          {
            id: "step-1-2",
            name: "Sugar & Fat Storage",
            status: "completed",
            progress: 100,
            details: {
              temperature: "20-25°C",
              workers: 2,
              duration: "30 mins",
              quality: "Pass",
              description: "Storage and inventory management of sugar and fat ingredients",
              parameters: [
                { label: "Sugar Grade", value: "Fine Crystal" },
                { label: "Fat Type", value: "Palm Oil" },
                { label: "Stock Level", value: "87%" },
              ],
            },
          },
          {
            id: "step-1-3",
            name: "Metal Detection",
            status: "completed",
            progress: 100,
            details: {
              workers: 1,
              duration: "15 mins",
              quality: "Pass",
              description: "Inline metal detection for food safety compliance",
              parameters: [
                { label: "Fe Sensitivity", value: "1.5mm" },
                { label: "Non-Fe Sensitivity", value: "2.0mm" },
                { label: "Rejects", value: "0" },
              ],
            },
          },
          {
            id: "step-1-4",
            name: "Silo Storage",
            status: "completed",
            progress: 100,
            details: {
              temperature: "18-20°C",
              duration: "Continuous",
              quality: "Monitored",
              description: "Automated silo storage with climate control",
              parameters: [
                { label: "Silo Capacity", value: "45 MT" },
                { label: "Current Level", value: "32 MT" },
                { label: "Humidity", value: "60%" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-2",
        name: "Sieving & Pre-Processing",
        status: "completed",
        progress: 100,
        steps: [
          {
            id: "step-2-1",
            name: "Flour Sieving",
            status: "completed",
            progress: 100,
            details: {
              workers: 2,
              duration: "20 mins",
              quality: "Pass",
              description: "High-frequency sieving to remove impurities and ensure particle uniformity",
              parameters: [
                { label: "Mesh Size", value: "200 micron" },
                { label: "Throughput", value: "850 kg/hr" },
                { label: "Rejects", value: "0.3%" },
              ],
            },
          },
          {
            id: "step-2-2",
            name: "Ingredient Weighing",
            status: "completed",
            progress: 100,
            details: {
              workers: 3,
              duration: "25 mins",
              quality: "Pass",
              description: "Precision weighing of all recipe ingredients with automated batching",
              parameters: [
                { label: "Accuracy", value: "±0.1%" },
                { label: "Flour", value: "500 kg" },
                { label: "Sugar", value: "150 kg" },
                { label: "Fat", value: "75 kg" },
              ],
            },
          },
          {
            id: "step-2-3",
            name: "Mixing Pre-Blend",
            status: "completed",
            progress: 100,
            details: {
              temperature: "22-25°C",
              workers: 2,
              duration: "15 mins",
              quality: "Pass",
              description: "Dry ingredient pre-mixing for uniform distribution",
              parameters: [
                { label: "Mixer Speed", value: "45 RPM" },
                { label: "Blend Time", value: "8 mins" },
                { label: "Uniformity", value: "98.5%" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-3",
        name: "Dough Mixing",
        status: "active",
        progress: 65,
        steps: [
          {
            id: "step-3-1",
            name: "Creaming",
            status: "completed",
            progress: 100,
            details: {
              temperature: "24-26°C",
              workers: 2,
              duration: "12 mins",
              quality: "Pass",
              description: "Fat and sugar creaming phase for aeration and texture",
              parameters: [
                { label: "Mixer Type", value: "Planetary" },
                { label: "Speed", value: "60 RPM" },
                { label: "Aeration", value: "Optimal" },
              ],
            },
          },
          {
            id: "step-3-2",
            name: "Dough Development",
            status: "active",
            progress: 65,
            details: {
              temperature: "26-28°C",
              workers: 2,
              duration: "18 mins",
              quality: "In Progress",
              description: "Gluten network development and dough consistency formation",
              parameters: [
                { label: "Target Temp", value: "27°C" },
                { label: "Current Temp", value: "26.8°C" },
                { label: "Viscosity", value: "Target Range" },
              ],
            },
          },
          {
            id: "step-3-3",
            name: "Texture Validation",
            status: "pending",
            progress: 0,
            details: {
              workers: 1,
              duration: "5 mins",
              description: "QC check for dough consistency, elasticity, and moisture content",
              parameters: [
                { label: "Check Type", value: "Visual + Tactile" },
                { label: "Acceptance", value: "TBD" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-4",
        name: "Forming",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-4-1",
            name: "Sheeting",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "10 mins",
              description: "Rolling dough to uniform thickness using precision rollers",
              parameters: [
                { label: "Thickness", value: "3.5mm" },
                { label: "Speed", value: "25 m/min" },
              ],
            },
          },
          {
            id: "step-4-2",
            name: "Cutting",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "8 mins",
              description: "Die-cutting biscuits into desired shapes",
              parameters: [
                { label: "Die Type", value: "Rotary" },
                { label: "Scrap %", value: "Target <5%" },
              ],
            },
          },
          {
            id: "step-4-3",
            name: "Molding",
            status: "pending",
            progress: 0,
            details: {
              workers: 1,
              duration: "5 mins",
              description: "Surface pattern embossing and final shape formation",
              parameters: [
                { label: "Pattern", value: "Brand Logo" },
                { label: "Pressure", value: "45 PSI" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-5",
        name: "Baking",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-5-1",
            name: "Zone 1: Drying",
            status: "pending",
            progress: 0,
            details: {
              temperature: "150-160°C",
              workers: 1,
              duration: "3 mins",
              description: "Initial moisture removal phase",
              parameters: [
                { label: "Target Temp", value: "155°C" },
                { label: "Moisture Loss", value: "8-10%" },
                { label: "Belt Speed", value: "4.2 m/min" },
              ],
            },
          },
          {
            id: "step-5-2",
            name: "Zone 2: Expansion",
            status: "pending",
            progress: 0,
            details: {
              temperature: "170-180°C",
              workers: 1,
              duration: "4 mins",
              description: "Leavening and volume development",
              parameters: [
                { label: "Target Temp", value: "175°C" },
                { label: "Volume Increase", value: "15-20%" },
              ],
            },
          },
          {
            id: "step-5-3",
            name: "Zone 3: Color Development",
            status: "pending",
            progress: 0,
            details: {
              temperature: "180-190°C",
              workers: 1,
              duration: "5 mins",
              description: "Maillard reaction and crust formation",
              parameters: [
                { label: "Target Temp", value: "185°C" },
                { label: "Color Target", value: "Golden Brown" },
                { label: "Core Temp", value: "95-98°C" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-6",
        name: "Cooling",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-6-1",
            name: "Ambient Cooling",
            status: "pending",
            progress: 0,
            details: {
              temperature: "25-30°C",
              workers: 1,
              duration: "12 mins",
              description: "Controlled ambient cooling to prevent thermal shock",
              parameters: [
                { label: "Cooling Rate", value: "10°C/min" },
                { label: "Target Temp", value: "28°C" },
              ],
            },
          },
          {
            id: "step-6-2",
            name: "Moisture Stabilization",
            status: "pending",
            progress: 0,
            details: {
              temperature: "20-25°C",
              workers: 1,
              duration: "8 mins",
              description: "Final moisture equilibration for crispness",
              parameters: [
                { label: "Target Moisture", value: "2-3%" },
                { label: "RH", value: "50-55%" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-7",
        name: "Sandwiching / Creaming",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-7-1",
            name: "Cream Application",
            status: "pending",
            progress: 0,
            details: {
              temperature: "18-22°C",
              workers: 2,
              duration: "10 mins",
              description: "Automated cream depositing between biscuit halves",
              parameters: [
                { label: "Cream Weight", value: "4.5g ±0.2" },
                { label: "SKU Type", value: "Vanilla Cream" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-8",
        name: "Packaging",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-8-1",
            name: "Primary Wrapping",
            status: "pending",
            progress: 0,
            details: {
              workers: 3,
              duration: "15 mins",
              description: "Flow-wrap packaging for individual packs",
              parameters: [
                { label: "Film Type", value: "Metalized BOPP" },
                { label: "Speed", value: "120 packs/min" },
              ],
            },
          },
          {
            id: "step-8-2",
            name: "Secondary Packing",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "10 mins",
              description: "Carton boxing and sealing",
              parameters: [
                { label: "Packs per Carton", value: "24" },
                { label: "Carton Code", value: "CB-2024" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-9",
        name: "Palletization & Storage",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-9-1",
            name: "Carton Sealing",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "5 mins",
              description: "Automated tape sealing and labeling",
              parameters: [
                { label: "Label Print", value: "Batch + MFD/EXP" },
                { label: "Seal Quality", value: "Auto Check" },
              ],
            },
          },
          {
            id: "step-9-2",
            name: "Dispatch-Ready Pallet",
            status: "pending",
            progress: 0,
            details: {
              workers: 3,
              duration: "12 mins",
              description: "Palletizing and stretch-wrapping for warehouse storage",
              parameters: [
                { label: "Cartons/Pallet", value: "48" },
                { label: "Storage Zone", value: "FG-A12" },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: "cake",
    name: "Cake",
    status: "running",
    oee: 82.1,
    aiRecommendations: [
      {
        id: "ai-c1",
        priority: "medium",
        message: "Batter aeration time optimal. Consider reducing by 30 seconds for efficiency gains.",
        impact: "Throughput: +2.1%",
      },
      {
        id: "ai-c2",
        priority: "low",
        message: "Oven core temperature variance within tolerance. No action required.",
        impact: "Quality: Stable",
      },
    ],
    stages: [
      {
        id: "stage-c1",
        name: "Raw Material QC",
        status: "completed",
        progress: 100,
        steps: [
          {
            id: "step-c1-1",
            name: "Flour & Sugar Reception",
            status: "completed",
            progress: 100,
            details: {
              temperature: "18-22°C",
              workers: 2,
              duration: "30 mins",
              quality: "Pass",
              description: "Quality inspection and storage of dry ingredients",
              parameters: [
                { label: "Flour Type", value: "Cake Flour" },
                { label: "Protein %", value: "8.5%" },
                { label: "Sugar Grade", value: "Caster" },
              ],
            },
          },
          {
            id: "step-c1-2",
            name: "Eggs & Fat QC",
            status: "completed",
            progress: 100,
            details: {
              temperature: "4-6°C",
              workers: 2,
              duration: "20 mins",
              quality: "Pass",
              description: "Cold chain verification and microbiological safety checks",
              parameters: [
                { label: "Egg Grade", value: "Grade A" },
                { label: "Fat Type", value: "Butter Blend" },
                { label: "Micro Test", value: "Negative" },
              ],
            },
          },
          {
            id: "step-c1-3",
            name: "Storage Control",
            status: "completed",
            progress: 100,
            details: {
              temperature: "2-8°C",
              duration: "Continuous",
              quality: "Monitored",
              description: "Automated cold storage with real-time temperature logging",
              parameters: [
                { label: "Zone", value: "Cold Room 3" },
                { label: "Humidity", value: "75%" },
                { label: "Stock Level", value: "92%" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-c2",
        name: "Batter Preparation",
        status: "active",
        progress: 55,
        steps: [
          {
            id: "step-c2-1",
            name: "Liquid Phase Mixing",
            status: "completed",
            progress: 100,
            details: {
              temperature: "22-24°C",
              workers: 2,
              duration: "15 mins",
              quality: "Pass",
              description: "Blending eggs, liquids, and emulsifiers",
              parameters: [
                { label: "Mixer Speed", value: "120 RPM" },
                { label: "Emulsifier", value: "Lecithin" },
              ],
            },
          },
          {
            id: "step-c2-2",
            name: "Aeration",
            status: "active",
            progress: 55,
            details: {
              temperature: "24-26°C",
              workers: 2,
              duration: "12 mins",
              quality: "In Progress",
              description: "High-speed whipping for volume and texture",
              parameters: [
                { label: "Speed", value: "300 RPM" },
                { label: "Target SG", value: "0.45-0.50" },
                { label: "Current SG", value: "0.48" },
              ],
            },
          },
          {
            id: "step-c2-3",
            name: "Emulsification",
            status: "pending",
            progress: 0,
            details: {
              temperature: "26-28°C",
              workers: 2,
              duration: "10 mins",
              description: "Fat incorporation and stabilization",
              parameters: [
                { label: "Fat Temp", value: "28°C" },
                { label: "Mix Time", value: "8 mins" },
              ],
            },
          },
          {
            id: "step-c2-4",
            name: "Batter Viscosity Control",
            status: "pending",
            progress: 0,
            details: {
              workers: 1,
              duration: "5 mins",
              description: "QC check for batter consistency and flow properties",
              parameters: [
                { label: "Viscosity", value: "Target Range" },
                { label: "Method", value: "Brookfield" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-c3",
        name: "Depositing / Panning",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-c3-1",
            name: "Batter Portioning",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "8 mins",
              description: "Automated depositing into baking pans",
              parameters: [
                { label: "Weight/Pan", value: "450g ±5g" },
                { label: "Speed", value: "60 pans/min" },
              ],
            },
          },
          {
            id: "step-c3-2",
            name: "Surface Leveling",
            status: "pending",
            progress: 0,
            details: {
              workers: 1,
              duration: "3 mins",
              description: "Vibration table for even surface finish",
              parameters: [
                { label: "Vibration", value: "50 Hz" },
                { label: "Duration", value: "10 sec" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-c4",
        name: "Baking",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-c4-1",
            name: "Oven Preheat",
            status: "pending",
            progress: 0,
            details: {
              temperature: "180°C",
              workers: 1,
              duration: "20 mins",
              description: "Oven temperature stabilization",
              parameters: [
                { label: "Target", value: "180°C ±2°C" },
                { label: "Oven Type", value: "Deck Oven" },
              ],
            },
          },
          {
            id: "step-c4-2",
            name: "Rising Phase",
            status: "pending",
            progress: 0,
            details: {
              temperature: "170-180°C",
              workers: 1,
              duration: "12 mins",
              description: "Initial batter expansion and structure formation",
              parameters: [{ label: "Height Gain", value: "40-50%" }],
            },
          },
          {
            id: "step-c4-3",
            name: "Crumb Setting",
            status: "pending",
            progress: 0,
            details: {
              temperature: "180-185°C",
              workers: 1,
              duration: "18 mins",
              description: "Final baking and internal structure formation",
              parameters: [
                { label: "Core Temp", value: "98-100°C" },
                { label: "Color", value: "Golden" },
              ],
            },
          },
          {
            id: "step-c4-4",
            name: "Core Temperature Validation",
            status: "pending",
            progress: 0,
            details: {
              workers: 1,
              duration: "2 mins",
              description: "Probe test for doneness verification",
              parameters: [{ label: "Min Core Temp", value: "98°C" }],
            },
          },
        ],
      },
      {
        id: "stage-c5",
        name: "Depanning",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-c5-1",
            name: "Cooling Pans",
            status: "pending",
            progress: 0,
            details: {
              temperature: "60-70°C",
              workers: 2,
              duration: "8 mins",
              description: "Partial cooling before depanning to prevent collapse",
              parameters: [{ label: "Cool Time", value: "5-8 mins" }],
            },
          },
          {
            id: "step-c5-2",
            name: "Non-Stick Release",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "5 mins",
              description: "Gentle removal from pans to preserve shape",
              parameters: [
                { label: "Method", value: "Auto Depanner" },
                { label: "Damage Rate", value: "<1%" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-c6",
        name: "Cooling",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-c6-1",
            name: "Tunnel Cooling",
            status: "pending",
            progress: 0,
            details: {
              temperature: "20-25°C",
              workers: 1,
              duration: "25 mins",
              description: "Controlled air cooling tunnel",
              parameters: [
                { label: "Air Speed", value: "3 m/s" },
                { label: "Exit Temp", value: "25°C" },
              ],
            },
          },
          {
            id: "step-c6-2",
            name: "Moisture Equalisation",
            status: "pending",
            progress: 0,
            details: {
              temperature: "22-24°C",
              workers: 1,
              duration: "15 mins",
              description: "Resting period for uniform moisture distribution",
              parameters: [{ label: "RH", value: "60-65%" }],
            },
          },
        ],
      },
      {
        id: "stage-c7",
        name: "Creaming / Icing / Decoration",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-c7-1",
            name: "Icing Application",
            status: "pending",
            progress: 0,
            details: {
              temperature: "18-20°C",
              workers: 3,
              duration: "12 mins",
              description: "Automated or manual decoration as per SKU",
              parameters: [
                { label: "Type", value: "Fondant/Buttercream" },
                { label: "Coverage", value: "Full/Partial" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-c8",
        name: "Slicing",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-c8-1",
            name: "Portion Slicing",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "10 mins",
              description: "Precision blade cutting for loaf cakes",
              parameters: [
                { label: "Slice Thickness", value: "25mm ±2mm" },
                { label: "Speed", value: "40 slices/min" },
              ],
            },
          },
          {
            id: "step-c8-2",
            name: "Crumb Inspection",
            status: "pending",
            progress: 0,
            details: {
              workers: 1,
              duration: "5 mins",
              description: "Visual QC for texture, color, and uniformity",
              parameters: [{ label: "Reject Rate", value: "<2%" }],
            },
          },
        ],
      },
      {
        id: "stage-c9",
        name: "Packaging",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-c9-1",
            name: "MAP Packaging",
            status: "pending",
            progress: 0,
            details: {
              temperature: "20-22°C",
              workers: 2,
              duration: "12 mins",
              description: "Modified atmosphere packaging for shelf life extension",
              parameters: [
                { label: "Gas Mix", value: "N2:CO2 70:30" },
                { label: "Seal Integrity", value: "Auto Check" },
              ],
            },
          },
          {
            id: "step-c9-2",
            name: "Box Packing",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "8 mins",
              description: "Secondary carton packaging",
              parameters: [{ label: "Units/Carton", value: "12" }],
            },
          },
        ],
      },
      {
        id: "stage-c10",
        name: "Case Packing & Dispatch",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-c10-1",
            name: "Palletization",
            status: "pending",
            progress: 0,
            details: {
              workers: 3,
              duration: "15 mins",
              description: "Pallet stacking and wrapping for dispatch",
              parameters: [
                { label: "Cartons/Pallet", value: "36" },
                { label: "Storage", value: "FG-B08" },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: "laminated-pastry",
    name: "Laminated Pastry",
    status: "running",
    oee: 75.8,
    aiRecommendations: [
      {
        id: "ai-lp1",
        priority: "high",
        message: "Fat block temperature at 16°C. Optimal lamination requires 14-15°C. Adjust refrigeration.",
        impact: "Flakiness quality: +15%",
      },
      {
        id: "ai-lp2",
        priority: "medium",
        message: "Proofing humidity can be increased to 78% for better volume rise.",
        impact: "Volume: +3.5%",
      },
    ],
    stages: [
      {
        id: "stage-lp1",
        name: "Raw Material Prep",
        status: "completed",
        progress: 100,
        steps: [
          {
            id: "step-lp1-1",
            name: "Flour Hydration",
            status: "completed",
            progress: 100,
            details: {
              temperature: "20-22°C",
              workers: 2,
              duration: "20 mins",
              quality: "Pass",
              description: "Flour and water mixing for base dough",
              parameters: [
                { label: "Hydration %", value: "55%" },
                { label: "Flour Type", value: "Bread Flour" },
              ],
            },
          },
          {
            id: "step-lp1-2",
            name: "Fat Block Temp Check",
            status: "completed",
            progress: 100,
            details: {
              temperature: "14-15°C",
              workers: 1,
              duration: "10 mins",
              quality: "Pass",
              description: "Temperature verification for lamination butter",
              parameters: [
                { label: "Fat Type", value: "Lamination Butter" },
                { label: "Current Temp", value: "14.5°C" },
              ],
            },
          },
          {
            id: "step-lp1-3",
            name: "Salt/Sugar Mixing",
            status: "completed",
            progress: 100,
            details: {
              workers: 1,
              duration: "8 mins",
              quality: "Pass",
              description: "Dry ingredient pre-mixing",
              parameters: [
                { label: "Salt %", value: "2%" },
                { label: "Sugar %", value: "6%" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-lp2",
        name: "Dough Mixing",
        status: "completed",
        progress: 100,
        steps: [
          {
            id: "step-lp2-1",
            name: "Gluten Development",
            status: "completed",
            progress: 100,
            details: {
              temperature: "24-26°C",
              workers: 2,
              duration: "15 mins",
              quality: "Pass",
              description: "Kneading for gluten network formation",
              parameters: [
                { label: "Mix Speed", value: "80 RPM" },
                { label: "Mix Time", value: "12 mins" },
              ],
            },
          },
          {
            id: "step-lp2-2",
            name: "Resting Period",
            status: "completed",
            progress: 100,
            details: {
              temperature: "18-20°C",
              workers: 1,
              duration: "30 mins",
              quality: "Pass",
              description: "Dough relaxation before lamination",
              parameters: [
                { label: "Rest Time", value: "30 mins" },
                { label: "Coverage", value: "Plastic Sheet" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-lp3",
        name: "Lamination",
        status: "active",
        progress: 70,
        steps: [
          {
            id: "step-lp3-1",
            name: "Dough Sheeting",
            status: "completed",
            progress: 100,
            details: {
              temperature: "18-20°C",
              workers: 2,
              duration: "10 mins",
              quality: "Pass",
              description: "Rolling dough to uniform thickness",
              parameters: [
                { label: "Thickness", value: "10mm" },
                { label: "Sheet Size", value: "60x80 cm" },
              ],
            },
          },
          {
            id: "step-lp3-2",
            name: "Fat Layering",
            status: "completed",
            progress: 100,
            details: {
              temperature: "14-16°C",
              workers: 2,
              duration: "8 mins",
              quality: "Pass",
              description: "Placement of fat block on dough",
              parameters: [
                { label: "Fat Weight", value: "40% of dough" },
                { label: "Distribution", value: "Uniform" },
              ],
            },
          },
          {
            id: "step-lp3-3",
            name: "Folding Cycles (3-4 Turns)",
            status: "active",
            progress: 70,
            details: {
              temperature: "16-18°C",
              workers: 2,
              duration: "45 mins",
              quality: "In Progress",
              description: "Multiple fold cycles with resting between each",
              parameters: [
                { label: "Total Turns", value: "4" },
                { label: "Current Turn", value: "3" },
                { label: "Rest/Turn", value: "10 mins" },
                { label: "Expected Layers", value: "81" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-lp4",
        name: "Sheeting & Cutting",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-lp4-1",
            name: "Final Sheet Thickness Control",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "10 mins",
              description: "Rolling to final product thickness",
              parameters: [
                { label: "Target Thickness", value: "3mm" },
                { label: "Tolerance", value: "±0.2mm" },
              ],
            },
          },
          {
            id: "step-lp4-2",
            name: "Shape Cutting",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "8 mins",
              description: "Die cutting into desired shapes",
              parameters: [
                { label: "Shape", value: "Triangle/Square" },
                { label: "Scrap %", value: "<8%" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-lp5",
        name: "Proofing",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-lp5-1",
            name: "Humidity Control",
            status: "pending",
            progress: 0,
            details: {
              temperature: "28-32°C",
              workers: 1,
              duration: "60 mins",
              description: "Controlled proofing chamber for yeast activity",
              parameters: [
                { label: "Temp", value: "30°C" },
                { label: "RH", value: "75%" },
              ],
            },
          },
          {
            id: "step-lp5-2",
            name: "Volume Rise",
            status: "pending",
            progress: 0,
            details: {
              temperature: "28-32°C",
              workers: 1,
              duration: "60 mins",
              description: "Monitoring volume increase",
              parameters: [{ label: "Target Rise", value: "50-70%" }],
            },
          },
          {
            id: "step-lp5-3",
            name: "Yeast Activity Monitoring",
            status: "pending",
            progress: 0,
            details: {
              workers: 1,
              duration: "5 mins",
              description: "Visual and tactile check for proof readiness",
              parameters: [{ label: "Test", value: "Poke Test" }],
            },
          },
        ],
      },
      {
        id: "stage-lp6",
        name: "Baking",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-lp6-1",
            name: "Color Development",
            status: "pending",
            progress: 0,
            details: {
              temperature: "200-210°C",
              workers: 1,
              duration: "18 mins",
              description: "High-temperature baking for golden color",
              parameters: [
                { label: "Target Temp", value: "205°C" },
                { label: "Core Temp", value: "95-98°C" },
              ],
            },
          },
          {
            id: "step-lp6-2",
            name: "Flakiness Formation",
            status: "pending",
            progress: 0,
            details: {
              temperature: "200-210°C",
              workers: 1,
              duration: "18 mins",
              description: "Steam release creates distinct layers",
              parameters: [{ label: "Layer Separation", value: "Visual Check" }],
            },
          },
        ],
      },
      {
        id: "stage-lp7",
        name: "Cooling",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-lp7-1",
            name: "Layer Stabilization",
            status: "pending",
            progress: 0,
            details: {
              temperature: "22-25°C",
              workers: 1,
              duration: "15 mins",
              description: "Ambient cooling to preserve flaky texture",
              parameters: [{ label: "Cool Time", value: "12-15 mins" }],
            },
          },
        ],
      },
      {
        id: "stage-lp8",
        name: "Application (Seasoning / Sugar Dusting)",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-lp8-1",
            name: "Seasoning/Dusting",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "8 mins",
              description: "Flavor application as per SKU requirement",
              parameters: [
                { label: "Type", value: "Sugar/Salt/Savory" },
                { label: "Coverage", value: "Even" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-lp9",
        name: "Packaging",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-lp9-1",
            name: "Flow Wrap",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "10 mins",
              description: "Automated flow wrapping",
              parameters: [{ label: "Speed", value: "80 packs/min" }],
            },
          },
          {
            id: "step-lp9-2",
            name: "Carton Box",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "8 mins",
              description: "Secondary packaging",
              parameters: [{ label: "Packs/Carton", value: "20" }],
            },
          },
          {
            id: "step-lp9-3",
            name: "Palletizing",
            status: "pending",
            progress: 0,
            details: {
              workers: 3,
              duration: "12 mins",
              description: "Pallet stacking and wrapping",
              parameters: [{ label: "Cartons/Pallet", value: "40" }],
            },
          },
        ],
      },
    ],
  },
  {
    id: "flour-mill",
    name: "Flour Mill",
    status: "running",
    oee: 88.3,
    aiRecommendations: [
      {
        id: "ai-fm1",
        priority: "medium",
        message: "Tempering rest time can be optimized to 16 hours for this wheat variety.",
        impact: "Energy savings: 4.2%",
      },
      {
        id: "ai-fm2",
        priority: "low",
        message: "Plansifter performance stable. Maintenance scheduled in 48 hours.",
        impact: "Uptime: Optimal",
      },
    ],
    stages: [
      {
        id: "stage-fm1",
        name: "Wheat Intake & Grading",
        status: "completed",
        progress: 100,
        steps: [
          {
            id: "step-fm1-1",
            name: "Impurity Testing",
            status: "completed",
            progress: 100,
            details: {
              workers: 2,
              duration: "20 mins",
              quality: "Pass",
              description: "Visual and automated inspection for foreign materials",
              parameters: [
                { label: "Foreign Matter", value: "<0.5%" },
                { label: "Damaged Kernels", value: "<2%" },
              ],
            },
          },
          {
            id: "step-fm1-2",
            name: "Moisture Test",
            status: "completed",
            progress: 100,
            details: {
              workers: 1,
              duration: "15 mins",
              quality: "Pass",
              description: "NIR moisture analysis",
              parameters: [
                { label: "Moisture %", value: "11.5%" },
                { label: "Target", value: "10-12%" },
              ],
            },
          },
          {
            id: "step-fm1-3",
            name: "Variety Segregation",
            status: "completed",
            progress: 100,
            details: {
              workers: 3,
              duration: "30 mins",
              quality: "Pass",
              description: "Sorting by wheat variety and grade",
              parameters: [
                { label: "Variety", value: "Durum/Hard/Soft" },
                { label: "Grade", value: "A/B/C" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-fm2",
        name: "Cleaning",
        status: "completed",
        progress: 100,
        steps: [
          {
            id: "step-fm2-1",
            name: "Pre-Cleaner",
            status: "completed",
            progress: 100,
            details: {
              workers: 1,
              duration: "10 mins",
              quality: "Pass",
              description: "Removal of large impurities",
              parameters: [
                { label: "Screen Size", value: "8mm" },
                { label: "Throughput", value: "10 TPH" },
              ],
            },
          },
          {
            id: "step-fm2-2",
            name: "Destoner",
            status: "completed",
            progress: 100,
            details: {
              workers: 1,
              duration: "8 mins",
              quality: "Pass",
              description: "Gravity separation for stone removal",
              parameters: [{ label: "Efficiency", value: "99.5%" }],
            },
          },
          {
            id: "step-fm2-3",
            name: "Magnet Separator",
            status: "completed",
            progress: 100,
            details: {
              workers: 1,
              duration: "5 mins",
              quality: "Pass",
              description: "Magnetic metal extraction",
              parameters: [
                { label: "Type", value: "Permanent Magnet" },
                { label: "Fe Removal", value: "100%" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-fm3",
        name: "Tempering",
        status: "active",
        progress: 45,
        steps: [
          {
            id: "step-fm3-1",
            name: "Water Addition",
            status: "completed",
            progress: 100,
            details: {
              workers: 1,
              duration: "15 mins",
              quality: "Pass",
              description: "Controlled moisture addition",
              parameters: [
                { label: "Water %", value: "2.5%" },
                { label: "Target Moisture", value: "14-15%" },
              ],
            },
          },
          {
            id: "step-fm3-2",
            name: "Rest Time (8-24 hrs)",
            status: "active",
            progress: 45,
            details: {
              temperature: "20-22°C",
              duration: "18 hrs",
              quality: "In Progress",
              description: "Wheat conditioning for optimal milling",
              parameters: [
                { label: "Elapsed", value: "8 hrs" },
                { label: "Remaining", value: "10 hrs" },
                { label: "Temp", value: "21°C" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-fm4",
        name: "Grinding & Break Rolls",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-fm4-1",
            name: "Break System 1-5",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "20 mins",
              description: "Sequential fluted roll grinding",
              parameters: [
                { label: "Roll Gap B1", value: "0.8mm" },
                { label: "Roll Gap B5", value: "0.2mm" },
              ],
            },
          },
          {
            id: "step-fm4-2",
            name: "Bran Separation",
            status: "pending",
            progress: 0,
            details: {
              workers: 1,
              duration: "10 mins",
              description: "Sifting to separate bran from endosperm",
              parameters: [{ label: "Mesh", value: "Multiple grades" }],
            },
          },
          {
            id: "step-fm4-3",
            name: "Endosperm Release",
            status: "pending",
            progress: 0,
            details: {
              workers: 1,
              duration: "15 mins",
              description: "Liberation of starchy endosperm",
              parameters: [{ label: "Extraction", value: "75-78%" }],
            },
          },
        ],
      },
      {
        id: "stage-fm5",
        name: "Reduction Rolls",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-fm5-1",
            name: "Flour Size Reduction",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "18 mins",
              description: "Smooth roll grinding to fine flour",
              parameters: [
                { label: "Passes", value: "4-6" },
                { label: "Final Size", value: "<150 micron" },
              ],
            },
          },
          {
            id: "step-fm5-2",
            name: "Smooth Rollers",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "15 mins",
              description: "Final particle size refinement",
              parameters: [
                { label: "Roll Surface", value: "Smooth" },
                { label: "Gap", value: "0.05-0.1mm" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-fm6",
        name: "Sifting",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-fm6-1",
            name: "Vibro Sifters",
            status: "pending",
            progress: 0,
            details: {
              workers: 1,
              duration: "12 mins",
              description: "Multi-deck sifting for flour grading",
              parameters: [
                { label: "Decks", value: "6-8" },
                { label: "Frequency", value: "1500 RPM" },
              ],
            },
          },
          {
            id: "step-fm6-2",
            name: "Plansifter",
            status: "pending",
            progress: 0,
            details: {
              workers: 1,
              duration: "10 mins",
              description: "High-efficiency plan sifter",
              parameters: [{ label: "Capacity", value: "2 TPH" }],
            },
          },
          {
            id: "step-fm6-3",
            name: "Flour Grading",
            status: "pending",
            progress: 0,
            details: {
              workers: 1,
              duration: "8 mins",
              description: "Separation into flour grades",
              parameters: [{ label: "Grades", value: "Maida/Atta/Rawa" }],
            },
          },
        ],
      },
      {
        id: "stage-fm7",
        name: "Blending",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-fm7-1",
            name: "Specific Grades Blending",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "15 mins",
              description: "Recipe-based flour blending",
              parameters: [
                { label: "Target", value: "Maida/Atta/Rawa" },
                { label: "Protein", value: "As per spec" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-fm8",
        name: "Flour Fortification",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-fm8-1",
            name: "Micronutrient Addition",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "10 mins",
              description: "Iron, folic acid, and vitamin addition",
              parameters: [
                { label: "Iron (ppm)", value: "28-60" },
                { label: "Folic Acid (ppm)", value: "75-125" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-fm9",
        name: "Packing & Storage",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-fm9-1",
            name: "Bagging",
            status: "pending",
            progress: 0,
            details: {
              workers: 3,
              duration: "12 mins",
              description: "Automated bagging system",
              parameters: [
                { label: "Bag Size", value: "5kg / 10kg / 50kg" },
                { label: "Speed", value: "10 bags/min" },
              ],
            },
          },
          {
            id: "step-fm9-2",
            name: "Pallet Storage",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "10 mins",
              description: "Organized warehouse stacking",
              parameters: [{ label: "Zone", value: "FM-A06" }],
            },
          },
          {
            id: "step-fm9-3",
            name: "Warehouse Dispatch",
            status: "pending",
            progress: 0,
            details: {
              workers: 3,
              duration: "15 mins",
              description: "Loading for distribution",
              parameters: [{ label: "FIFO", value: "Enforced" }],
            },
          },
        ],
      },
    ],
  },
  {
    id: "dairy",
    name: "Dairy",
    status: "running",
    oee: 91.2,
    aiRecommendations: [
      {
        id: "ai-d1",
        priority: "low",
        message: "Pasteurization temperature consistent at 72°C. No adjustments needed.",
        impact: "Quality: Stable",
      },
      {
        id: "ai-d2",
        priority: "medium",
        message: "Homogenizer pressure can be increased to 180 bar for improved fat distribution.",
        impact: "Texture quality: +2%",
      },
    ],
    stages: [
      {
        id: "stage-d1",
        name: "Raw Milk Collection",
        status: "completed",
        progress: 100,
        steps: [
          {
            id: "step-d1-1",
            name: "Milk Reception",
            status: "completed",
            progress: 100,
            details: {
              temperature: "4°C",
              workers: 2,
              duration: "30 mins",
              quality: "Pass",
              description: "Receiving tanker milk with initial quality checks",
              parameters: [
                { label: "Volume", value: "5000 L" },
                { label: "Temp at Arrival", value: "6°C" },
                { label: "Organoleptic", value: "Pass" },
              ],
            },
          },
          {
            id: "step-d1-2",
            name: "Chilling at 4°C",
            status: "completed",
            progress: 100,
            details: {
              temperature: "4°C",
              workers: 1,
              duration: "20 mins",
              quality: "Pass",
              description: "Rapid chilling to inhibit bacterial growth",
              parameters: [
                { label: "Chilling Time", value: "15 mins" },
                { label: "Target Temp", value: "4°C" },
              ],
            },
          },
          {
            id: "step-d1-3",
            name: "Fat/SNF QC",
            status: "completed",
            progress: 100,
            details: {
              workers: 1,
              duration: "10 mins",
              quality: "Pass",
              description: "Lab analysis for fat and solids-not-fat content",
              parameters: [
                { label: "Fat %", value: "3.8%" },
                { label: "SNF %", value: "8.6%" },
                { label: "Analyzer", value: "Milkoscan" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-d2",
        name: "Filtration & Clarification",
        status: "completed",
        progress: 100,
        steps: [
          {
            id: "step-d2-1",
            name: "Removal of Foreign Particles",
            status: "completed",
            progress: 100,
            details: {
              workers: 1,
              duration: "15 mins",
              quality: "Pass",
              description: "Centrifugal clarification to remove impurities",
              parameters: [
                { label: "Clarifier Speed", value: "6500 RPM" },
                { label: "Flow Rate", value: "5000 LPH" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-d3",
        name: "Standardization",
        status: "completed",
        progress: 100,
        steps: [
          {
            id: "step-d3-1",
            name: "Adjust Fat & SNF Ratios",
            status: "completed",
            progress: 100,
            details: {
              workers: 2,
              duration: "20 mins",
              quality: "Pass",
              description: "Blending to achieve target fat and SNF levels",
              parameters: [
                { label: "Target Fat", value: "3.5%" },
                { label: "Target SNF", value: "8.5%" },
                { label: "Method", value: "Inline Blending" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-d4",
        name: "Homogenization",
        status: "active",
        progress: 60,
        steps: [
          {
            id: "step-d4-1",
            name: "Pressure 150-200 bar",
            status: "active",
            progress: 60,
            details: {
              temperature: "60-65°C",
              workers: 1,
              duration: "18 mins",
              quality: "In Progress",
              description: "High-pressure homogenization for fat globule reduction",
              parameters: [
                { label: "Stage 1 Pressure", value: "180 bar" },
                { label: "Stage 2 Pressure", value: "50 bar" },
                { label: "Current Progress", value: "60%" },
              ],
            },
          },
          {
            id: "step-d4-2",
            name: "Fat Globule Size Control",
            status: "pending",
            progress: 0,
            details: {
              workers: 1,
              duration: "5 mins",
              description: "Microscopic verification of fat globule size",
              parameters: [{ label: "Target Size", value: "<2 micron" }],
            },
          },
        ],
      },
      {
        id: "stage-d5",
        name: "Pasteurization",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-d5-1",
            name: "HTST Method (72°C for 15 sec)",
            status: "pending",
            progress: 0,
            details: {
              temperature: "72°C",
              workers: 1,
              duration: "15 sec",
              description: "High-temperature short-time pasteurization",
              parameters: [
                { label: "Temp", value: "72°C ±1°C" },
                { label: "Hold Time", value: "15 sec" },
                { label: "Method", value: "Plate Heat Exchanger" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-d6",
        name: "Cooling",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-d6-1",
            name: "Rapid Cool to 4°C",
            status: "pending",
            progress: 0,
            details: {
              temperature: "4°C",
              workers: 1,
              duration: "8 mins",
              description: "Fast chilling post-pasteurization",
              parameters: [
                { label: "Target", value: "4°C" },
                { label: "Cooling Rate", value: "10°C/min" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-d7",
        name: "Filling & Packaging",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-d7-1",
            name: "Pouch Packaging",
            status: "pending",
            progress: 0,
            details: {
              temperature: "4°C",
              workers: 3,
              duration: "20 mins",
              description: "Aseptic filling into pouches",
              parameters: [
                { label: "Pouch Size", value: "500ml / 1L" },
                { label: "Speed", value: "100 pouches/min" },
              ],
            },
          },
          {
            id: "step-d7-2",
            name: "Bottle Filling",
            status: "pending",
            progress: 0,
            details: {
              temperature: "4°C",
              workers: 2,
              duration: "15 mins",
              description: "PET bottle filling and capping",
              parameters: [
                { label: "Bottle Size", value: "500ml / 1L" },
                { label: "Speed", value: "80 bottles/min" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-d8",
        name: "Cold Storage",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-d8-1",
            name: "2-4°C Holding",
            status: "pending",
            progress: 0,
            details: {
              temperature: "2-4°C",
              workers: 2,
              duration: "Continuous",
              description: "Cold chain storage before distribution",
              parameters: [
                { label: "Zone", value: "Cold Room 5" },
                { label: "Capacity", value: "10000 L" },
              ],
            },
          },
          {
            id: "step-d8-2",
            name: "Distribution-Ready",
            status: "pending",
            progress: 0,
            details: {
              temperature: "2-4°C",
              workers: 3,
              duration: "20 mins",
              description: "Crate loading and dispatch preparation",
              parameters: [
                { label: "Vehicle", value: "Refrigerated Van" },
                { label: "FIFO", value: "Enforced" },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: "rusk",
    name: "Rusk",
    status: "changeover",
    oee: 0,
    aiRecommendations: [
      {
        id: "ai-r1",
        priority: "high",
        message: "Line currently under changeover. Estimated restart in 25 minutes.",
        impact: "OEE: Resuming soon",
      },
    ],
    stages: [
      {
        id: "stage-r1",
        name: "Dough Preparation",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-r1-1",
            name: "Sugar Syrup Mix",
            status: "pending",
            progress: 0,
            details: {
              temperature: "30-35°C",
              workers: 2,
              duration: "15 mins",
              description: "Dissolving sugar in water for syrup preparation",
              parameters: [
                { label: "Sugar %", value: "12%" },
                { label: "Water Temp", value: "32°C" },
              ],
            },
          },
          {
            id: "step-r1-2",
            name: "Dough Knead",
            status: "pending",
            progress: 0,
            details: {
              temperature: "26-28°C",
              workers: 2,
              duration: "18 mins",
              description: "Mixing flour, yeast, fat, and syrup into dough",
              parameters: [
                { label: "Mix Time", value: "15 mins" },
                { label: "Speed", value: "60 RPM" },
              ],
            },
          },
          {
            id: "step-r1-3",
            name: "Resting",
            status: "pending",
            progress: 0,
            details: {
              temperature: "28-30°C",
              workers: 1,
              duration: "20 mins",
              description: "Dough relaxation for gluten development",
              parameters: [{ label: "Rest Time", value: "20 mins" }],
            },
          },
        ],
      },
      {
        id: "stage-r2",
        name: "Molding",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-r2-1",
            name: "Dough Division",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "10 mins",
              description: "Dividing dough into uniform portions",
              parameters: [{ label: "Weight/Piece", value: "800g ±10g" }],
            },
          },
          {
            id: "step-r2-2",
            name: "Loaf Molding",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "8 mins",
              description: "Shaping dough into loaf form",
              parameters: [{ label: "Mold Size", value: "20x10x8 cm" }],
            },
          },
        ],
      },
      {
        id: "stage-r3",
        name: "First Proofing",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-r3-1",
            name: "Fermentation (28-32°C)",
            status: "pending",
            progress: 0,
            details: {
              temperature: "28-32°C",
              workers: 1,
              duration: "60 mins",
              description: "Yeast fermentation in controlled environment",
              parameters: [
                { label: "Temp", value: "30°C" },
                { label: "RH", value: "80%" },
              ],
            },
          },
          {
            id: "step-r3-2",
            name: "Volume Increase",
            status: "pending",
            progress: 0,
            details: {
              temperature: "28-32°C",
              workers: 1,
              duration: "60 mins",
              description: "Monitoring dough rise",
              parameters: [{ label: "Target Rise", value: "60-80%" }],
            },
          },
        ],
      },
      {
        id: "stage-r4",
        name: "First Baking",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-r4-1",
            name: "Core Bake",
            status: "pending",
            progress: 0,
            details: {
              temperature: "180-190°C",
              workers: 1,
              duration: "25 mins",
              description: "Baking loaves until fully cooked",
              parameters: [
                { label: "Oven Temp", value: "185°C" },
                { label: "Core Temp", value: "95-98°C" },
              ],
            },
          },
          {
            id: "step-r4-2",
            name: "Crumb Formation",
            status: "pending",
            progress: 0,
            details: {
              temperature: "180-190°C",
              workers: 1,
              duration: "25 mins",
              description: "Internal structure development",
              parameters: [{ label: "Crumb Color", value: "Light Golden" }],
            },
          },
        ],
      },
      {
        id: "stage-r5",
        name: "Cooling",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-r5-1",
            name: "20-30 mins Ambient Cool",
            status: "pending",
            progress: 0,
            details: {
              temperature: "25-30°C",
              workers: 1,
              duration: "25 mins",
              description: "Cooling loaves before slicing",
              parameters: [{ label: "Target Temp", value: "28°C" }],
            },
          },
        ],
      },
      {
        id: "stage-r6",
        name: "Slicing",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-r6-1",
            name: "Bread Slicing",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "12 mins",
              description: "Precision slicing into uniform pieces",
              parameters: [
                { label: "Slice Thickness", value: "12mm ±1mm" },
                { label: "Slices/Loaf", value: "16-18" },
              ],
            },
          },
          {
            id: "step-r6-2",
            name: "Thickness Control",
            status: "pending",
            progress: 0,
            details: {
              workers: 1,
              duration: "5 mins",
              description: "QC for slice uniformity",
              parameters: [{ label: "Tolerance", value: "±1mm" }],
            },
          },
        ],
      },
      {
        id: "stage-r7",
        name: "Second Baking (Toasting Phase)",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-r7-1",
            name: "Drying",
            status: "pending",
            progress: 0,
            details: {
              temperature: "150-160°C",
              workers: 1,
              duration: "20 mins",
              description: "Low-temperature drying for moisture removal",
              parameters: [
                { label: "Oven Temp", value: "155°C" },
                { label: "Time", value: "18-20 mins" },
              ],
            },
          },
          {
            id: "step-r7-2",
            name: "Crisp Formation",
            status: "pending",
            progress: 0,
            details: {
              temperature: "150-160°C",
              workers: 1,
              duration: "20 mins",
              description: "Achieving signature rusk crunch",
              parameters: [{ label: "Texture", value: "Crispy" }],
            },
          },
          {
            id: "step-r7-3",
            name: "Moisture Reduction <5%",
            status: "pending",
            progress: 0,
            details: {
              workers: 1,
              duration: "5 mins",
              description: "Final moisture check",
              parameters: [
                { label: "Target", value: "<5%" },
                { label: "Method", value: "NIR" },
              ],
            },
          },
        ],
      },
      {
        id: "stage-r8",
        name: "Final Cooling",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-r8-1",
            name: "Cooling Conveyor",
            status: "pending",
            progress: 0,
            details: {
              temperature: "22-25°C",
              workers: 1,
              duration: "15 mins",
              description: "Ambient cooling post-toasting",
              parameters: [{ label: "Cool Time", value: "12-15 mins" }],
            },
          },
        ],
      },
      {
        id: "stage-r9",
        name: "Packaging",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-r9-1",
            name: "Flow Wrap",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "12 mins",
              description: "Moisture-resistant packaging",
              parameters: [
                { label: "Film Type", value: "BOPP" },
                { label: "Speed", value: "70 packs/min" },
              ],
            },
          },
          {
            id: "step-r9-2",
            name: "Bulk Packing",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "10 mins",
              description: "Carton packing",
              parameters: [{ label: "Packs/Carton", value: "24" }],
            },
          },
        ],
      },
      {
        id: "stage-r10",
        name: "Dispatch",
        status: "pending",
        progress: 0,
        steps: [
          {
            id: "step-r10-1",
            name: "Cartonization",
            status: "pending",
            progress: 0,
            details: {
              workers: 2,
              duration: "8 mins",
              description: "Sealing and labeling cartons",
              parameters: [{ label: "Label", value: "Batch + Dates" }],
            },
          },
          {
            id: "step-r10-2",
            name: "Pallet Storage",
            status: "pending",
            progress: 0,
            details: {
              workers: 3,
              duration: "12 mins",
              description: "Warehouse storage and dispatch",
              parameters: [
                { label: "Cartons/Pallet", value: "48" },
                { label: "Zone", value: "FG-C14" },
              ],
            },
          },
        ],
      },
    ],
  },
];

export const mockManufacturingData = {
  lines: manufacturingLines.map((l) => l.name),
};
