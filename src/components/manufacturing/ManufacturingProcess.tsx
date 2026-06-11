import { useState } from "react";
import { ChevronDown, ChevronRight, Lightbulb, TrendingUp, AlertTriangle, Brain, Wrench } from "lucide-react";
import { ManufacturingLine, ProcessStage, ProcessStep } from "../../mock/manufacturing";
import ProcessStepModal from "./ProcessStepModal";

interface ManufacturingProcessProps {
  line: ManufacturingLine;
}

export default function ManufacturingProcess({ line }: ManufacturingProcessProps) {
  const [expandedStages, setExpandedStages] = useState<Set<string>>(
    new Set(["stage-1", "stage-c1", "stage-lp1", "stage-fm1", "stage-d1", "stage-r1"])
  );
  const [selectedStep, setSelectedStep] = useState<ProcessStep | null>(null);

  const toggleStage = (stageId: string) => {
    const newExpanded = new Set(expandedStages);
    if (newExpanded.has(stageId)) {
      newExpanded.delete(stageId);
    } else {
      newExpanded.add(stageId);
    }
    setExpandedStages(newExpanded);
  };

  const getStageStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "border-green-500/40 bg-green-500/10";
      case "active":
        return "border-blue-500/40 bg-blue-500/10";
      default:
        return "border-slate-600/40 bg-slate-700/20";
    }
  };

  const getStageIndicatorColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500";
      case "active":
        return "bg-blue-500 animate-pulse";
      default:
        return "bg-slate-500";
    }
  };

  const getStepStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/20 border-green-500/30 text-green-400";
      case "active":
        return "bg-blue-500/20 border-blue-500/30 text-blue-400";
      case "warning":
        return "bg-yellow-500/20 border-yellow-500/30 text-yellow-400";
      default:
        return "bg-slate-700/50 border-slate-600/30 text-slate-400";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500/20 border-red-500/40 text-red-400";
      case "medium":
        return "bg-yellow-500/20 border-yellow-500/40 text-yellow-400";
      default:
        return "bg-blue-500/20 border-blue-500/40 text-blue-400";
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-lg shadow-xl p-6 border border-blue-500/20">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">{line.name} Manufacturing</h2>
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${getStageIndicatorColor(line.status)}`} />
            <span className="text-slate-300 text-sm capitalize">{line.status}</span>
            <div className="text-slate-400 text-sm">|</div>
            <span className="text-blue-400 font-semibold">OEE: {line.oee}%</span>
          </div>
        </div>

        {line.aiRecommendations.length > 0 && (
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Brain className="w-5 h-5 text-purple-400" />
              <h3 className="text-lg font-semibold text-purple-400">AI Recommendations</h3>
            </div>
            {line.aiRecommendations.map((rec) => (
              <div key={rec.id} className={`rounded-lg p-4 border ${getPriorityColor(rec.priority)}`}>
                <div className="flex items-start gap-3">
                  {rec.priority === "high" && <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />}
                  {rec.priority === "medium" && <TrendingUp className="w-5 h-5 flex-shrink-0 mt-0.5" />}
                  {rec.priority === "low" && <Lightbulb className="w-5 h-5 flex-shrink-0 mt-0.5" />}
                  <div className="flex-1">
                    <div className="font-semibold mb-1">{rec.message}</div>
                    <div className="text-sm opacity-90">Impact: {rec.impact}</div>
                  </div>
                  <div className="text-xs font-semibold px-2 py-1 rounded uppercase">{rec.priority}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="h-2 bg-slate-700 rounded-full overflow-hidden mb-2">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-500"
            style={{
              width: `${(line.stages.filter((s) => s.status === "completed").length / line.stages.length) * 100}%`,
            }}
          />
        </div>
        <div className="text-xs text-slate-400 text-right">
          {line.stages.filter((s) => s.status === "completed").length} of {line.stages.length} stages completed
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-3">
          <Wrench className="w-5 h-5 text-blue-400" />
          <h3 className="text-lg font-semibold text-blue-400">Process Step</h3>
        </div>
        {line.stages.map((stage, index) => (
          <div
            key={stage.id}
            className={`bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg shadow-xl border transition-all ${getStageStatusColor(
              stage.status
            )}`}
          >
            <button
              onClick={() => toggleStage(stage.id)}
              className="w-full p-5 flex items-center justify-between hover:bg-white/5 transition-colors rounded-lg"
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-700 border border-blue-500/30">
                  <span className="text-blue-400 font-bold">{index + 1}</span>
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-white">{stage.name}</h3>
                  <div className="text-sm text-slate-400 mt-1">
                    {stage.steps.length} steps • {stage.status.charAt(0).toUpperCase() + stage.status.slice(1)}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                {stage.progress > 0 && (
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full transition-all"
                        style={{ width: `${stage.progress}%` }}
                      />
                    </div>
                    <span className="text-white font-semibold w-12 text-right">{stage.progress}%</span>
                  </div>
                )}
                {expandedStages.has(stage.id) ? (
                  <ChevronDown className="w-6 h-6 text-blue-400" />
                ) : (
                  <ChevronRight className="w-6 h-6 text-slate-400" />
                )}
              </div>
            </button>

            {expandedStages.has(stage.id) && (
              <div className="px-5 pb-5 space-y-3">
                <div className="h-px bg-blue-500/20 mb-4" />
                {stage.steps.map((step, stepIndex) => (
                  <button
                    key={step.id}
                    onClick={() => setSelectedStep(step)}
                    className={`w-full rounded-lg p-4 border transition-all hover:scale-[1.02] ${getStepStatusColor(step.status)}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-sm font-bold opacity-50">
                          {index + 1}.{stepIndex + 1}
                        </div>
                        <div className="text-left">
                          <div className="font-semibold">{step.name}</div>
                          <div className="text-xs opacity-75 mt-1">
                            {step.details.duration && `${step.details.duration} • `}
                            {step.details.temperature && `${step.details.temperature} • `}
                            {step.details.workers && `${step.details.workers} workers`}
                          </div>
                        </div>
                      </div>

                      {step.progress > 0 && (
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-1.5 bg-slate-900/50 rounded-full overflow-hidden">
                            <div className="h-full bg-current rounded-full transition-all" style={{ width: `${step.progress}%` }} />
                          </div>
                          <span className="text-xs font-bold w-10 text-right">{step.progress}%</span>
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedStep && <ProcessStepModal step={selectedStep} onClose={() => setSelectedStep(null)} />}
    </div>
  );
}
