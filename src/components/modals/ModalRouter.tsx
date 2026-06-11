import { useAppStore } from '../../store/appStore';
import { StageModal } from './StageModal';
import { FlowStageModal } from './FlowStageModal';
import { WCMHubModal } from './WCMHubModal';
import { LineDetailModal } from './LineDetailModal';
import { ContainmentModal } from './ContainmentModal';
import { MaintenanceModal } from './MaintenanceModal';
import ServiceModal from './ServiceModal';

export function ModalRouter() {
  const { activeModal, closeModal } = useAppStore();

  if (!activeModal) return null;

  const { id } = activeModal;

  if (id.startsWith('flow-stage-')) {
    const stageId = id.replace('flow-stage-', '');
    return (
      <FlowStageModal
        isOpen={true}
        onClose={closeModal}
        stageId={stageId}
      />
    );
  }

  if (id === 'wcm-hub') {
    return (
      <WCMHubModal
        isOpen={true}
        onClose={closeModal}
      />
    );
  }

  if (id.startsWith('line-detail-')) {
    const lineId = id.replace('line-detail-', '');
    return (
      <LineDetailModal
        isOpen={true}
        onClose={closeModal}
        lineId={lineId}
      />
    );
  }

  if (id === 'containment-actions') {
    return (
      <ContainmentModal
        isOpen={true}
        onClose={closeModal}
      />
    );
  }

  if (id === 'work-orders') {
    return (
      <MaintenanceModal
        isOpen={true}
        onClose={closeModal}
      />
    );
  }

  if (id.startsWith('service-')) {
    const serviceId = id.replace('service-', '');
    return <ServiceModal serviceId={serviceId} onClose={closeModal} />;
  }

  return null;
}
