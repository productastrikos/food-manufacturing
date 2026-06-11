import { UniversalModal, ModalButton } from '../ui/UniversalModal';
import { useEffect, useRef } from 'react';

interface WCMHubModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const wcmPillars = [
  { name: 'Safety', score: 92, color: '#10b981' },
  { name: 'Cost Deploy', score: 78, color: '#3b82f6' },
  { name: 'Focused Improve', score: 85, color: '#8b5cf6' },
  { name: 'Autonomous Maint', score: 88, color: '#f59e0b' },
  { name: 'Quality Control', score: 91, color: '#ef4444' },
  { name: 'Prof Maint', score: 82, color: '#06b6d4' },
  { name: 'Early Mgmt', score: 76, color: '#ec4899' },
];

export function WCMHubModal({ isOpen, onClose }: WCMHubModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isOpen || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const maxRadius = 140;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    [0.2, 0.4, 0.6, 0.8, 1.0].forEach(scale => {
      ctx.beginPath();
      const radius = maxRadius * scale;
      for (let i = 0; i <= wcmPillars.length; i++) {
        const angle = (i / wcmPillars.length) * 2 * Math.PI - Math.PI / 2;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    });

    ctx.strokeStyle = '#334155';
    wcmPillars.forEach((_, i) => {
      const angle = (i / wcmPillars.length) * 2 * Math.PI - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(
        centerX + maxRadius * Math.cos(angle),
        centerY + maxRadius * Math.sin(angle)
      );
      ctx.stroke();
    });

    ctx.beginPath();
    wcmPillars.forEach((pillar, i) => {
      const angle = (i / wcmPillars.length) * 2 * Math.PI - Math.PI / 2;
      const radius = maxRadius * (pillar.score / 100);
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = 'rgba(20, 184, 166, 0.2)';
    ctx.fill();
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 2;
    ctx.stroke();

    wcmPillars.forEach((pillar, i) => {
      const angle = (i / wcmPillars.length) * 2 * Math.PI - Math.PI / 2;
      const radius = maxRadius * (pillar.score / 100);
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);

      ctx.beginPath();
      ctx.arc(x, y, 5, 0, 2 * Math.PI);
      ctx.fillStyle = pillar.color;
      ctx.fill();
    });
  }, [isOpen]);

  return (
    <UniversalModal
      isOpen={isOpen}
      onClose={onClose}
      title="World Class Manufacturing Hub"
      size="xl"
      footer={
        <>
          <ModalButton variant="secondary" onClick={onClose}>
            Close
          </ModalButton>
          <ModalButton variant="primary" onClick={() => {
            alert('Opening detailed pillar analysis...');
          }}>
            Detailed Analysis
          </ModalButton>
        </>
      }
    >
      <div className="space-y-6">
        <div className="flex justify-center">
          <canvas ref={canvasRef} width={400} height={400} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {wcmPillars.map((pillar, idx) => (
            <button
              key={idx}
              onClick={() => alert(`Drilling into ${pillar.name} details...`)}
              className="bg-slate-700/50 hover:bg-slate-700 rounded-lg p-4 text-left transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-slate-200">{pillar.name}</span>
                <span className="text-2xl font-bold" style={{ color: pillar.color }}>
                  {pillar.score}
                </span>
              </div>
              <div className="h-2 bg-slate-600 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${pillar.score}%`, backgroundColor: pillar.color }}
                />
              </div>
            </button>
          ))}
        </div>

        <div className="bg-slate-700/30 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-blue-400 mb-3">Overall Status</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-slate-400 text-sm">Avg Score</div>
              <div className="text-2xl font-bold text-white">84.3</div>
            </div>
            <div>
              <div className="text-slate-400 text-sm">Audits This Month</div>
              <div className="text-2xl font-bold text-white">12</div>
            </div>
            <div>
              <div className="text-slate-400 text-sm">Action Items</div>
              <div className="text-2xl font-bold text-yellow-400">8</div>
            </div>
          </div>
        </div>
      </div>
    </UniversalModal>
  );
}
