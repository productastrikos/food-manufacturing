import { useAppStore } from '../../store/appStore';
import { manufacturingLines } from '../../mock/manufacturing';

const lines = manufacturingLines.map(line => ({
  id: line.id,
  name: line.name,
  status: line.status,
  oee: line.oee
}));

export default function LineTabs() {
  const { selectedLine, setSelectedLine } = useAppStore();

  return (
    <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-4 mb-6 border border-blue-500/20">
      <div className="flex gap-3 overflow-x-auto">
        {lines.map((line) => (
          <button
            key={line.id}
            onClick={() => setSelectedLine(line.id)}
            className={`px-6 py-4 rounded-lg font-medium transition-all whitespace-nowrap ${
              selectedLine === line.id
                ? 'bg-blue-600 text-white shadow-lg scale-105'
                : 'bg-slate-700/50 text-slate-200 hover:bg-slate-700 border border-blue-500/20'
            }`}
          >
            <div className="flex flex-col items-start gap-1">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${
                  line.status === 'running' ? 'bg-green-400 animate-pulse' :
                  line.status === 'changeover' ? 'bg-yellow-400 animate-pulse' :
                  'bg-slate-500'
                }`} />
                <span>{line.name}</span>
              </div>
              <div className="text-xs opacity-75">
                OEE: {line.oee}%
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
