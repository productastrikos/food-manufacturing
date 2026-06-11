import { useAppStore } from '../../store/appStore';

export default function CCMTable() {
  const { openModal } = useAppStore();

  return (
    <button
      onClick={() => openModal('ccm')}
      className="w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left hover:scale-[1.02]"
    >
      <h3 className="text-xl font-semibold text-blue-400 mb-4">Change Control Management</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-700/50">
            <tr>
              <th className="px-4 py-3 text-sm font-semibold text-blue-400">ID</th>
              <th className="px-4 py-3 text-sm font-semibold text-blue-400">Description</th>
              <th className="px-4 py-3 text-sm font-semibold text-blue-400">Status</th>
              <th className="px-4 py-3 text-sm font-semibold text-blue-400">Owner</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            <tr className="hover:bg-slate-700/30">
              <td className="px-4 py-3 text-sm text-slate-200">CCM-2024-045</td>
              <td className="px-4 py-3 text-sm text-slate-200">Recipe modification - Product X</td>
              <td className="px-4 py-3 text-sm">
                <span className="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs border border-yellow-500/30">
                  In Review
                </span>
              </td>
              <td className="px-4 py-3 text-sm text-slate-300">R&D Team</td>
            </tr>
            <tr className="hover:bg-slate-700/30">
              <td className="px-4 py-3 text-sm text-slate-200">CCM-2024-044</td>
              <td className="px-4 py-3 text-sm text-slate-200">Equipment calibration update</td>
              <td className="px-4 py-3 text-sm">
                <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs border border-green-500/30">
                  Approved
                </span>
              </td>
              <td className="px-4 py-3 text-sm text-slate-300">QA Lead</td>
            </tr>
          </tbody>
        </table>
      </div>
    </button>
  );
}
