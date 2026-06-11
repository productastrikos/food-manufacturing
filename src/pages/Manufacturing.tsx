import { useAppStore } from "../store/appStore";
import LineTabs from "../components/manufacturing/LineTabs";
import ManufacturingProcess from "../components/manufacturing/ManufacturingProcess";
import { manufacturingLines } from "../mock/manufacturing";
import DigitalTwinLoader from "../components/manufacturing/DigitalTwinLoader";

export default function Manufacturing() {
  const { selectedLine } = useAppStore();

  const currentLine = manufacturingLines.find((line) => line.id === selectedLine);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Manufacturing Operations</h1>
      <LineTabs />
      {selectedLine && <DigitalTwinLoader lineId={selectedLine} />}
      {currentLine && <ManufacturingProcess line={currentLine} />}
      {/* {selectedLine && <DigitalTwinLoader lineId={selectedLine} />} */}

      {!selectedLine && (
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg shadow-xl p-12 text-center border border-blue-500/20">
          <p className="text-slate-400 text-lg">Select a manufacturing line to view the complete process flow</p>
        </div>
      )}
    </div>
  );
}
