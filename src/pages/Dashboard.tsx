import OverviewKPIs from "../components/dashboard/OverviewKPIs";
import EndToEndFlow from "../components/dashboard/EndToEndFlow";
// import { DigitalTwin3D } from '../components/dashboard/DigitalTwin3D';
import { useAppStore } from "../store/appStore";
import FoodFactoryBuilding from "../components/dashboard/FoodFactoryBuilding";
export default function Dashboard() {
  const { openModal } = useAppStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        {/* <button
          onClick={() => openModal("wcm-hub")}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-md hover:shadow-lg"
        >
          WCM Hub
        </button> */}
      </div>
      <OverviewKPIs />
      <EndToEndFlow />
      {/* <DigitalTwin3D /> */}
      <div className="relative z-10 min-h-[300px]">
        <FoodFactoryBuilding />
      </div>
    </div>
  );
}
