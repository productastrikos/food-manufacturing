import { lazy } from "react";

const Dashboard = lazy(() => import("../pages/Dashboard"));
const Manufacturing = lazy(() => import("../pages/Manufacturing"));
const SharedServices = lazy(() => import("../pages/SharedServices"));
const Maintenance = lazy(() => import("../pages/Maintenance"));
const EHS = lazy(() => import("../pages/EHS"));
const Governance = lazy(() => import("../pages/Governance"));
const Quality = lazy(() => import("../pages/Quality"));
const Logistics = lazy(() => import("../pages/Logistics"));
const EnergyUtilities = lazy(() => import("../pages/EnergyUtilities"));
const YardOperations = lazy(() => import("../pages/YardOperations"));
const WCMDashboard = lazy(() => import("../pages/WCMDashboard"));
const Thermic_Page = lazy(() => import("../pages/Thermic_Page"));
const ChilledWater = lazy(() => import("../pages/ChilledWater"));
const CompressedAir = lazy(() => import("../pages/CompressedAir"));
const FireSafety = lazy(() => import("../pages/FireSafety"));
const ETP = lazy(() => import("../pages/ETP"));

export const routes = [
  {
    path: "/",
    element: Dashboard,
    label: "Dashboard",
    showInSidebar: true,
  },
  {
    path: "/manufacturing",
    element: Manufacturing,
    label: "Manufacturing",
    showInSidebar: true,
  },
  {
    path: "/WCMHub",
    // element: WCMHub,
    element: WCMDashboard,
    label: "WCM Hub",
    showInSidebar: true,
  },
  {
    path: "/shared-services",
    element: SharedServices,
    label: "Shared Services",
    showInSidebar: true,
  },
  {
    path: "/energy-utilities",
    element: EnergyUtilities,
    label: "Energy & Utilities",
    showInSidebar: false,
  },
  
  {
    path: "/yard-operations",
    element: YardOperations,
    label: "Yard Operations",
    showInSidebar: false,
  },
  // {
  //   path: "/maintenance",
  //   element: Maintenance,
  //   label: "Maintenance",
  // },
  // {
  //   path: "/ehs",
  //   element: EHS,
  //   label: "EHS",
  // },
  {
    path: "/governance",
    element: Governance,
    label: "Governance",
    showInSidebar: false,
  },
  {
    path: "/quality",
    element: Quality,
    label: "Quality",
    showInSidebar: false,
  },
  {
    path: "/thermic-page",
    element: Thermic_Page,
    label: "Steam / Thermic Fluid Systems",
    showInSidebar: false,
  },
  {
    path: "/chilled-water",
    element: ChilledWater,
    label: "Chilled Water",
    showInSidebar: false,
  },
  {
    path: "/compressed-air",
    element: CompressedAir,
    label: "Compressed Air",
    showInSidebar: false,
  },
  {
    path: "/fire-safety",
    element: FireSafety,
    label: "Fire Safety & EHS",
    showInSidebar: false,
  },
  {
    path: "/etp",
    element: ETP,
    label: "ETP",
    showInSidebar: false,
  }
  // {
  //   path: '/logistics',
  //   element: Logistics,
  //   label: 'Logistics',
  // },
  // {
  //   path: "/WCMHub",
  //   // element: WCMHub,
  //   element: WCMDashboard,
  //   label: "WCMDashboard",
  // },
];
