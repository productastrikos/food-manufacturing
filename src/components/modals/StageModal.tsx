import { UniversalModal, ModalButton } from '../ui/UniversalModal';

interface StageModalProps {
  isOpen: boolean;
  onClose: () => void;
  stage: {
    name: string;
    status: string;
    metric: string;
    content: React.ReactNode;
  };
}

export function StageModal({ isOpen, onClose, stage }: StageModalProps) {
  return (
    <UniversalModal
      isOpen={isOpen}
      onClose={onClose}
      title={stage.name}
      size="lg"
      footer={
        <>
          <ModalButton variant="secondary" onClick={onClose}>
            Close
          </ModalButton>
          <ModalButton variant="primary" onClick={() => {
            alert('Action applied!');
            onClose();
          }}>
            Apply Changes
          </ModalButton>
        </>
      }
    >
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            stage.status === 'Normal' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
            stage.status === 'Warning' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
            'bg-red-500/20 text-red-400 border border-red-500/30'
          }`}>
            {stage.status}
          </span>
          <span className="text-slate-400">{stage.metric}</span>
        </div>

        <div className="prose prose-invert max-w-none">
          {stage.content}
        </div>
      </div>
    </UniversalModal>
  );
}
