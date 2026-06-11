import { useAppStore } from '../../store/appStore';
import { X } from 'lucide-react';

export default function Modal() {
  const { activeModals, closeModal } = useAppStore();

  if (!activeModals) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            {activeModals.id}
          </h2>
          <button
            onClick={closeModal}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        <div className="p-6">
          <p className="text-gray-600">Modal content for: {activeModals.id}</p>
        </div>
      </div>
    </div>
  );
}
