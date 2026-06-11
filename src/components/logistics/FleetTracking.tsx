import { useAppStore } from '../../store/appStore';

export default function FleetTracking() {
  const { openModal } = useAppStore();

  return (
    <button
      onClick={() => openModal('fleet-tracking')}
      className="w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-2xl text-left hover:scale-[1.02]"
    >
      <h3 className="text-xl font-semibold text-blue-400 mb-4">Fleet Tracking</h3>
      <div
        id="map"
        className="w-full h-96 bg-slate-700/30 rounded-lg flex items-center justify-center border-2 border-dashed border-blue-500/30"
      >
        <div className="text-center">
          <svg
            className="mx-auto h-16 w-16 text-blue-400 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <p className="text-slate-300">Map integration placeholder</p>
          <p className="text-sm text-slate-400 mt-2">Fleet tracking visualization will be displayed here</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-green-400">24</p>
          <p className="text-sm text-slate-300">In Transit</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-blue-400">8</p>
          <p className="text-sm text-slate-300">Loading</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-slate-300">12</p>
          <p className="text-sm text-slate-300">Idle</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-yellow-400">2</p>
          <p className="text-sm text-slate-300">Delayed</p>
        </div>
      </div>
    </button>
  );
}
