export interface ServiceKPI {
  label: string;
  target: string;
  current: string;
  status: string;
  impact: string;
  color: 'red' | 'yellow' | 'green' | 'blue';
}

export interface ServiceAdvisory {
  priority: string;
  title: string;
  message: string;
  actions: string[];
  color: 'red' | 'yellow' | 'green' | 'blue';
}

export interface ServiceIntegration {
  system: string;
  purpose: string;
}

export interface ServiceData {
  title: string;
  kpis: ServiceKPI[];
  advisories: ServiceAdvisory[];
  integrations: ServiceIntegration[];
  monitoringItems: Array<{
    title: string;
    type: 'chart' | 'value' | 'data';
    value?: string;
    subtitle?: string;
    data?: Array<{ label: string; value: string }>;
  }>;
}

export const servicesData: Record<string, ServiceData> = {
  electrical: {
    title: 'Electrical Network & Power Quality',
    kpis: [
      { label: 'SEC (Specific Energy Consumption)', target: '2.5 kWh/kg', current: '2.9 kWh/kg', status: 'HIGH', impact: '+16% vs target, oven Z3 inefficiency driving', color: 'yellow' },
      { label: 'Peak kVA Demand', target: '1,200 kVA', current: '1,245 kVA', status: 'CRITICAL', impact: 'Exceeded limit, demand charge surcharge applied', color: 'red' },
      { label: 'Power Factor (PF)', target: '>0.95', current: '0.92', status: 'LOW', impact: 'Penalty zone, ₹12k/month extra charges', color: 'yellow' },
      { label: 'THD (Total Harmonic Distortion)', target: '<5%', current: '4.2%', status: 'OK', impact: 'Within IEEE 519 limits', color: 'green' },
    ],
    advisories: [
      {
        priority: 'CRITICAL',
        title: 'Peak Demand Exceeded',
        message: '1,245 kVA drawn at 14:32 (limit: 1,200 kVA). Demand charge penalty: ₹8,500 this month.',
        actions: ['Defer Non-Critical Loads', 'Schedule Maintenance at Off-Peak'],
        color: 'red'
      },
      {
        priority: 'HIGH',
        title: 'POWER FACTOR LOW',
        message: 'PF 0.92 for 2 hours (target >0.95). Penalty accruing: ₹12,000/month.',
        actions: ['Install APFC Capacitor Bank', 'Expected ROI: 18 months'],
        color: 'yellow'
      },
    ],
    integrations: [
      { system: 'ERP', purpose: 'Production schedule sync for demand forecasting' },
      { system: 'SCADA', purpose: 'Real-time equipment status (on/off, kW draw)' },
      { system: 'Utility Billing System', purpose: 'Automatic invoice reconciliation, penalty alerts' },
    ],
    monitoringItems: [
      { title: '24-Hour SEC Profile', type: 'chart', subtitle: 'Overlays production schedule + tariff zones' },
      { title: 'Power Factor Trend', type: 'value', value: '0.92', subtitle: 'Live PF (updates every 5 sec)' },
      { title: 'Demand Forecast vs Actual', type: 'data', data: [
        { label: 'Forecast', value: '1,180 kVA' },
        { label: 'Actual', value: '1,245 kVA' },
        { label: 'Variance', value: '+5.5%' },
      ]},
    ]
  },
  steam: {
    title: 'Steam / Thermic Fluid Systems',
    kpis: [
      { label: 'Boiler Efficiency', target: '>85%', current: '82.5%', status: 'LOW', impact: '+2.5% fuel waste, ₹45k/month extra cost', color: 'yellow' },
      { label: 'Steam Pressure (Header)', target: '8 bar', current: '7.8 bar', status: 'LOW', impact: 'Insufficient for Zone 5 oven', color: 'yellow' },
      { label: 'Condensate Return Rate', target: '>80%', current: '72%', status: 'LOW', impact: 'Water treatment cost +₹18k/month', color: 'red' },
      { label: 'Flue Gas Temp', target: '<180°C', current: '195°C', status: 'HIGH', impact: 'Heat recovery opportunity', color: 'red' },
    ],
    advisories: [
      {
        priority: 'CRITICAL',
        title: 'Boiler Efficiency Degraded',
        message: 'Efficiency 82.5% (target >85%). Root cause: Excess O₂ in flue gas (7.2% vs 3-4% optimal).',
        actions: ['Tune Air-to-Fuel Ratio', 'Expected Savings: ₹45k/month'],
        color: 'red'
      },
      {
        priority: 'HIGH',
        title: 'CONDENSATE RETURN LOW',
        message: '72% return rate (target >80%). Cost impact: ₹18k/month.',
        actions: ['Inspect Steam Traps', 'Typical Issue: Failed traps wasting steam'],
        color: 'yellow'
      },
    ],
    integrations: [
      { system: 'SCADA', purpose: 'Boiler control system (pressure, temp, fuel flow)' },
      { system: 'Production Planning', purpose: 'Steam demand forecast based on line schedule' },
      { system: 'Maintenance', purpose: 'PM calendar for boiler cleaning, tube inspection' },
    ],
    monitoringItems: [
      { title: 'Boiler Efficiency Curve', type: 'value', value: '82.5%', subtitle: 'Real-time efficiency based on sensors' },
      { title: 'Steam Network Schematic', type: 'chart', subtitle: '2D facility map showing steam header' },
      { title: 'Fuel vs Steam Output', type: 'chart', subtitle: 'Correlation chart to identify efficiency drift' },
    ]
  },
  'chilled-water': {
    title: 'Chilled Water / Brine Systems',
    kpis: [
      { label: 'COP (Coefficient of Performance)', target: '4.5', current: '4.2', status: 'LOW', impact: 'Efficiency 93% (vs 100% target), +7% energy waste', color: 'yellow' },
      { label: 'ΔT (Supply-Return Temp Difference)', target: '10°C', current: '8.5°C', status: 'LOW', impact: 'Poor heat exchange, fouling suspected', color: 'red' },
      { label: 'Supply Temp', target: '7°C', current: '7.2°C', status: 'OK', impact: 'Within tolerance', color: 'green' },
      { label: 'Compressor Power', target: '180 kW', current: '195 kW', status: 'HIGH', impact: '+8.3% power draw, efficiency issue', color: 'yellow' },
    ],
    advisories: [
      {
        priority: 'CRITICAL',
        title: 'ΔT DEGRADATION',
        message: 'ΔT 8.5°C (target 10°C). Fouling detected in heat exchanger tubes.',
        actions: ['Schedule Chemical Cleaning', 'Expected COP Recovery: 4.5'],
        color: 'red'
      },
      {
        priority: 'OPTIMIZATION',
        title: 'Flow Rate Optimization',
        message: 'Current flow rate: 450 LPM. Optimal for this load: 420 LPM.',
        actions: ['Reduce Pump Speed by 6%', 'Energy Savings: 12 kW = ₹8k/month'],
        color: 'green'
      },
    ],
    integrations: [
      { system: 'SCADA', purpose: 'Chiller control system (compressor staging, pump VFD)' },
      { system: 'Production', purpose: 'Cooling demand forecast based on line schedule' },
      { system: 'Energy Management', purpose: 'Real-time kW monitoring, cost allocation' },
    ],
    monitoringItems: [
      { title: 'COP Gauge', type: 'value', value: '4.2', subtitle: 'Current COP vs target (4.5)' },
      { title: 'ΔT Trend Chart', type: 'chart', subtitle: '72-hour historical trend' },
      { title: 'Chiller Schematic', type: 'chart', subtitle: 'Real-time temps/pressures' },
    ]
  },
  'compressed-air': {
    title: 'Compressed Air Systems',
    kpis: [
      { label: 'Specific Power', target: '18.0 kW/100cfm', current: '18.5 kW/100cfm', status: 'HIGH', impact: '+2.8% energy waste vs best practice', color: 'yellow' },
      { label: 'Leak Index', target: '<10%', current: '12.3%', status: 'HIGH', impact: '₹2.8 lakh/year wasted energy', color: 'red' },
      { label: 'Header Pressure', target: '7.0-7.5 bar', current: '7.2 bar', status: 'OK', impact: 'Stable, within range', color: 'green' },
      { label: 'Air Demand', target: '-', current: '380 cfm', status: 'OK', impact: '84% utilization (healthy)', color: 'green' },
    ],
    advisories: [
      {
        priority: 'CRITICAL',
        title: 'HIGH LEAK INDEX',
        message: '12.3% air leakage detected (target <10%). Estimated cost: ₹2.8 lakh/year.',
        actions: ['Schedule Ultrasonic Leak Survey', 'Expected Findings: 15-20 leaks'],
        color: 'red'
      },
      {
        priority: 'HIGH',
        title: 'SPECIFIC POWER HIGH',
        message: '18.5 kW/100cfm (2.8% above best practice). Root cause: Intake filter clogged.',
        actions: ['Replace Air Filter', 'Savings: ₹6k/month'],
        color: 'yellow'
      },
    ],
    integrations: [
      { system: 'SCADA', purpose: 'Compressor control (start/stop, load/unload)' },
      { system: 'Production', purpose: 'Air demand forecast based on packaging line schedule' },
      { system: 'Maintenance', purpose: 'Filter replacement PM, oil analysis' },
    ],
    monitoringItems: [
      { title: 'Fleet Status Diagram', type: 'chart', subtitle: '3 compressors status visualization' },
      { title: 'Leak Index', type: 'value', value: '12.3%', subtitle: 'Air leakage vs useful consumption' },
      { title: 'Pressure Trend', type: 'chart', subtitle: '24-hour header pressure stability' },
    ]
  },
  'bms-hvac': {
    title: 'BMS / HVAC / AHUs',
    kpis: [
      { label: 'IAQ Compliance', target: '>95%', current: '99.2%', status: 'EXCELLENT', impact: 'CO₂, temp, humidity all in spec', color: 'green' },
      { label: 'Filter ΔP (Differential Pressure)', target: '<120 Pa', current: '125 Pa', status: 'RISING', impact: 'Filter change due in 3 days', color: 'yellow' },
      { label: 'Supply Air Temp', target: '22°C', current: '22.1°C', status: 'OK', impact: 'Lamination room spec met', color: 'green' },
      { label: 'Relative Humidity', target: '60-70%', current: '55%', status: 'LOW', impact: 'Lamination room needs adjustment', color: 'yellow' },
    ],
    advisories: [
      {
        priority: 'HIGH',
        title: 'FILTER CHANGE DUE',
        message: 'Filter ΔP 125 Pa (limit 150 Pa). Predicted saturation in 3 days.',
        actions: ['Schedule Filter Replacement', 'Downtime: 2 hours, Cost: ₹8,500'],
        color: 'yellow'
      },
      {
        priority: 'OPTIMIZATION',
        title: 'RH OUT OF SPEC',
        message: 'Lamination room RH 55% (target 60-70%). Dough quality at risk.',
        actions: ['Increase Humidifier Output', 'Adjust Setpoint to 65%'],
        color: 'yellow'
      },
    ],
    integrations: [
      { system: 'BMS', purpose: 'AHU control (fan speed, damper positions)' },
      { system: 'Production', purpose: 'Environmental requirements per line' },
      { system: 'Quality', purpose: 'IAQ logs for HACCP compliance' },
    ],
    monitoringItems: [
      { title: 'IAQ Dashboard', type: 'data', data: [
        { label: 'CO₂', value: '350 ppm' },
        { label: 'Temp', value: '22°C' },
        { label: 'RH', value: '55%' },
      ]},
      { title: 'Filter ΔP Trend', type: 'chart', subtitle: '30-day pressure drop trend' },
      { title: 'Zone Heatmap', type: 'chart', subtitle: 'Facility floor plan with temp zones' },
    ]
  },
  etp: {
    title: 'ETP / WWTP & Environmental Compliance',
    kpis: [
      { label: 'pH', target: '6.5-7.5', current: '7.2', status: 'OK', impact: 'Within discharge standard', color: 'green' },
      { label: 'COD (Chemical Oxygen Demand)', target: '<250 mg/L', current: '245 mg/L', status: 'NEAR LIMIT', impact: '98% of limit, rising trend', color: 'yellow' },
      { label: 'BOD (Biological Oxygen Demand)', target: '<30 mg/L', current: '112 mg/L', status: 'OK', impact: 'Below limit', color: 'green' },
      { label: 'Compliance %', target: '>95%', current: '98.5%', status: 'EXCELLENT', impact: 'Only 1.5% exceedances this month', color: 'green' },
    ],
    advisories: [
      {
        priority: 'CRITICAL',
        title: 'COD APPROACHING LIMIT',
        message: 'COD 245 mg/L (limit 250 mg/L). Rising trend: +8 mg/L in 48 hours.',
        actions: ['Increase Dosing by 12%', 'Monitor Hourly'],
        color: 'red'
      },
      {
        priority: 'HIGH',
        title: 'COD/BOD RATIO HIGH',
        message: 'Ratio 2.18 (biodegradability 45%). Pre-treatment needed.',
        actions: ['Add Coagulation Stage', 'Increase Aeration Time by 2 hours'],
        color: 'yellow'
      },
    ],
    integrations: [
      { system: 'SCADA', purpose: 'ETP control (aeration blower, dosing pump)' },
      { system: 'Production', purpose: 'Wastewater generation forecast' },
      { system: 'Regulatory', purpose: 'Auto-reporting to CPCB via OCEMS' },
    ],
    monitoringItems: [
      { title: '7-Day COD Trend', type: 'chart', subtitle: 'COD approaching 250 mg/L limit' },
      { title: 'COD/BOD Ratio', type: 'value', value: '2.18', subtitle: 'Indicates high non-biodegradable fraction' },
      { title: 'ETP Process Flow', type: 'chart', subtitle: 'Schematic with real-time parameters' },
    ]
  },
  'fire-safety': {
    title: 'Fire Safety & EHS',
    kpis: [
      { label: 'Hydrant Pressure', target: '7-8 bar', current: '7.5 bar', status: 'OK', impact: 'Adequate fire-fighting capacity', color: 'green' },
      { label: 'Detector Network', target: '100% Active', current: '127/128 active', status: '1 OFFLINE', impact: 'Oven area detector needs service', color: 'yellow' },
      { label: 'Fire Extinguishers', target: '100% Compliant', current: '100%', status: 'OK', impact: 'All serviced within 12 months', color: 'green' },
      { label: 'Evacuation Time', target: '<5 min', current: '4 min 12 sec', status: 'OK', impact: 'Last drill result', color: 'green' },
    ],
    advisories: [
      {
        priority: 'CRITICAL',
        title: 'DETECTOR OFFLINE',
        message: 'Smoke detector SD-127 (Oven Zone 3) offline for 6 hours. High-risk area.',
        actions: ['Dispatch Technician Immediately', 'Estimated Fix Time: 30 min'],
        color: 'red'
      },
      {
        priority: 'HIGH',
        title: 'DRILL OVERDUE',
        message: 'Last fire drill: 45 days ago. Next drill due in 15 days.',
        actions: ['Schedule Drill for Next Sunday', 'Assign Drill Coordinator'],
        color: 'yellow'
      },
    ],
    integrations: [
      { system: 'Fire Alarm Panel', purpose: 'Detector status, alarm activation' },
      { system: 'CCTV', purpose: 'Video verification of evacuation routes' },
      { system: 'Access Control', purpose: 'Automatic door unlocking during fire' },
    ],
    monitoringItems: [
      { title: 'Fire System Schematic', type: 'chart', subtitle: '2D facility map with detector locations' },
      { title: 'Detector Status Grid', type: 'chart', subtitle: '128 detectors status visualization' },
      { title: 'Pump Test Log', type: 'data', data: [
        { label: 'Last Test', value: '3 days ago' },
        { label: 'Status', value: 'PASS' },
        { label: 'Pressure', value: '7.5 bar' },
      ]},
    ]
  },
  'access-control': {
    title: 'Access Control / Attendance / Canteen',
    kpis: [
      { label: 'Zone Access Compliance', target: '>95%', current: '99.1%', status: 'EXCELLENT', impact: 'Only 0.9% unauthorized attempts', color: 'green' },
      { label: 'MFA (Multi-Factor Auth)', target: '100%', current: '100%', status: 'OK', impact: 'All entries require card + biometric', color: 'green' },
      { label: 'Shift Attendance', target: '>98%', current: '97.8%', status: 'LOW', impact: '3 workers absent, backup assigned', color: 'yellow' },
      { label: 'Canteen Subsidy Utilization', target: '85-90%', current: '87%', status: 'OK', impact: 'Healthy meal uptake', color: 'green' },
    ],
    advisories: [
      {
        priority: 'HIGH',
        title: 'UNAUTHORIZED ENTRY ATTEMPT',
        message: 'Employee ID-4567 attempted entry to Dairy Clean Room without hygiene training.',
        actions: ['Complete Hygiene Training', 'Reauthorize Access'],
        color: 'yellow'
      },
      {
        priority: 'OPTIMIZATION',
        title: 'SHIFT PLANNING ALERT',
        message: 'Day Shift: 3 absentees (Packaging Line-2). Backup operators assigned.',
        actions: ['Review Attendance Pattern', 'Optimize Backup Pool'],
        color: 'green'
      },
    ],
    integrations: [
      { system: 'HRMS', purpose: 'Employee master data, training certificates' },
      { system: 'Canteen System', purpose: 'Meal subsidy deduction, menu planning' },
      { system: 'EHS', purpose: 'Hygiene training verification, PPE compliance' },
    ],
    monitoringItems: [
      { title: 'Access Control Map', type: 'chart', subtitle: 'Facility floor plan with restricted zones' },
      { title: 'Personnel Tracking', type: 'data', data: [
        { label: 'Cold Room', value: '2 personnel' },
        { label: 'Oven Area', value: '1 personnel' },
      ]},
      { title: 'Shift Attendance', type: 'data', data: [
        { label: 'Day Shift', value: '97/100' },
        { label: 'Evening Shift', value: '95/100' },
      ]},
    ]
  },
  cctv: {
    title: 'CCTV / RF / IT Networks',
    kpis: [
      { label: 'CCTV Uptime', target: '>99%', current: '98.7%', status: 'LOW', impact: '3 cameras offline', color: 'yellow' },
      { label: 'RF Coverage', target: '>95%', current: '97.2%', status: 'OK', impact: 'Good floor coverage, 2 dead zones', color: 'green' },
      { label: 'Network Uptime', target: '>99.5%', current: '99.8%', status: 'EXCELLENT', impact: 'Stable connectivity', color: 'green' },
      { label: 'Device Connectivity', target: 'All Connected', current: '234/250', status: 'LOW', impact: '16 devices offline', color: 'yellow' },
    ],
    advisories: [
      {
        priority: 'CRITICAL',
        title: 'CAMERAS OFFLINE',
        message: '3 cameras offline >6 hours (Dock-3, Cold Room-2, Yard). Security gap.',
        actions: ['Dispatch Technician', 'Check Power/Network Cable'],
        color: 'red'
      },
      {
        priority: 'HIGH',
        title: 'DEVICE CONNECTIVITY LOW',
        message: '16 devices offline (mainly tablets in Dispatch area). RF dead zone near metal racking.',
        actions: ['Install RF Repeater', 'Estimated Cost: ₹12k'],
        color: 'yellow'
      },
    ],
    integrations: [
      { system: 'SCADA', purpose: 'Network connectivity for PLCs, HMIs' },
      { system: 'QA Systems', purpose: 'Vision camera network for defect detection' },
      { system: 'Mobile Apps', purpose: 'Operator tablets for production tracking' },
    ],
    monitoringItems: [
      { title: 'CCTV Status Grid', type: 'chart', subtitle: '200 cameras status visualization' },
      { title: 'RF Coverage Heatmap', type: 'chart', subtitle: 'Signal strength across facility' },
      { title: 'Device Health', type: 'data', data: [
        { label: 'Online', value: '234 devices' },
        { label: 'Offline', value: '16 devices' },
      ]},
    ]
  },
  fleet: {
    title: 'Yard / Fleet / Depot / WMS',
    kpis: [
      { label: 'Fleet Utilization', target: '>85%', current: '82%', status: 'LOW', impact: '3 trucks idle, underutilized', color: 'yellow' },
      { label: 'On-Time Delivery', target: '>95%', current: '96.2%', status: 'OK', impact: 'Above target', color: 'green' },
      { label: 'Cold Chain Compliance', target: '100%', current: '98.5%', status: 'LOW', impact: '2 temp excursions logged', color: 'yellow' },
      { label: 'Fuel Cost/km', target: '₹12/km', current: '₹13.2/km', status: 'HIGH', impact: '+10% vs target, route optimization needed', color: 'red' },
    ],
    advisories: [
      {
        priority: 'CRITICAL',
        title: 'COLD CHAIN BREACH',
        message: 'Truck REG-BG-15-CD-6789: Temp 7.8°C (limit 2-8°C). Dairy load at risk.',
        actions: ['Dispatch Technician to Check Reefer', 'Notify QA for Inspection'],
        color: 'red'
      },
      {
        priority: 'HIGH',
        title: 'FLEET UNDERUTILIZED',
        message: '3 trucks idle at depot (12 hours+). Backhaul opportunity available.',
        actions: ['Optimize Route Planning', 'Estimated Savings: ₹4,500/trip'],
        color: 'yellow'
      },
    ],
    integrations: [
      { system: 'GPS Tracking', purpose: 'Real-time truck location, speed, route history' },
      { system: 'Reefer Monitoring', purpose: 'Temperature data loggers in cold chain trucks' },
      { system: 'WMS', purpose: 'Inventory levels, picking tasks, shipping manifest' },
      { system: 'ERP', purpose: 'Sales orders, dispatch schedules, invoice generation' },
    ],
    monitoringItems: [
      { title: 'Fleet Tracking Map', type: 'chart', subtitle: 'Live GPS map with 12 trucks in transit' },
      { title: 'Cold Chain Dashboard', type: 'data', data: [
        { label: 'Truck-A', value: '4.2°C ✓' },
        { label: 'Truck-B', value: '7.8°C ⚠️' },
      ]},
      { title: 'Warehouse Occupancy', type: 'value', value: '54%', subtitle: 'Healthy inventory level' },
    ]
  },
};
