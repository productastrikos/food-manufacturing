import ElectricalCard from './services/ElectricalCard';
import CompressedAirCard from './services/CompressedAirCard';
import ChilledWaterCard from './services/ChilledWaterCard';
import ETPCard from './services/ETPCard';
import BMSHVACCard from './services/BMSHVACCard';
import EnergyCard from './services/EnergyCard';
import SteamCard from './services/SteamCard';
import FireSafetyCard from './services/FireSafetyCard';
import YardOpsCard from './services/YardOpsCard';

export default function ServiceGrid() {
  return (
    <div>
      <h2 className="text-3xl font-semibold text-blue-400 mb-6">Shared Services Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <ElectricalCard />
        <SteamCard />
        <ChilledWaterCard />
        <CompressedAirCard />
        <BMSHVACCard />
        <ETPCard />
        <FireSafetyCard />
        <YardOpsCard />
      </div>
    </div>
  );
}
