import React from 'react';
import { Loader2, Video, FileText, Sparkles } from 'lucide-react';

interface ProcessingModalProps {
  isOpen: boolean;
  progress: number;
  currentStep: string;
}

export default function ProcessingModal({ isOpen, progress, currentStep }: ProcessingModalProps) {
  if (!isOpen) return null;

  const steps = [
    { icon: Video, label: 'Extracting audio', threshold: 25 },
    { icon: FileText, label: 'Processing transcript', threshold: 75 },
    { icon: Sparkles, label: 'Finalizing', threshold: 100 },
  ];

  const currentStepIndex = steps.findIndex(step => progress < step.threshold);
  const activeStepIndex = currentStepIndex === -1 ? steps.length - 1 : currentStepIndex;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-surface rounded-xl border border-border shadow-card animate-scale-in">
        <div className="p-8 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6">
            <Loader2 className="w-8 h-8 text-white animate-spin" />
          </div>

          <h3 className="text-xl font-semibold text-text mb-2">Transcribing Video</h3>
          <p className="text-textMuted text-sm mb-6">{currentStep}</p>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-textMuted">Progress</span>
              <span className="text-xs text-text font-medium">{progress}%</span>
            </div>
            <div className="w-full bg-border rounded-full h-2">
              <div 
                className="h-2 bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500 ease-out processing-animation"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === activeStepIndex;
              const isCompleted = index < activeStepIndex || (index === activeStepIndex && progress === 100);
              
              return (
                <div
                  key={step.label}
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                    isActive ? 'bg-primary/10 border border-primary/20' : 
                    isCompleted ? 'bg-success/10 border border-success/20' : 
                    'bg-surface border border-border'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isActive ? 'bg-primary/20' : 
                    isCompleted ? 'bg-success/20' : 
                    'bg-border'
                  }`}>
                    <Icon className={`w-4 h-4 ${
                      isActive ? 'text-primary' : 
                      isCompleted ? 'text-success' : 
                      'text-textMuted'
                    }`} />
                  </div>
                  <span className={`text-sm ${
                    isActive ? 'text-primary font-medium' : 
                    isCompleted ? 'text-success' : 
                    'text-textMuted'
                  }`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-textMuted mt-6">
            This usually takes 30-60 seconds depending on video length
          </p>
        </div>
      </div>
    </div>
  );
}