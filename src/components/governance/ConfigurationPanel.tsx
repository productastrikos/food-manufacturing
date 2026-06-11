import { useAppStore } from '../../store/appStore';

export default function ConfigurationPanel() {
  const { openModal } = useAppStore();

  return (
    <button
      onClick={() => openModal('configuration')}
      className="w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left hover:scale-[1.02]"
    >
      <h3 className="text-xl font-semibold text-blue-400 mb-4">System Configuration</h3>
      <div className="space-y-3">
        <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded">
          <span className="font-medium text-white">User Roles & Permissions</span>
          <span className="text-sm text-blue-400 hover:underline">Edit</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded">
          <span className="font-medium text-white">Workflow Templates</span>
          <span className="text-sm text-blue-400 hover:underline">Edit</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded">
          <span className="font-medium text-white">Notification Settings</span>
          <span className="text-sm text-blue-400 hover:underline">Edit</span>
        </div>
      </div>
    </button>
  );
}
