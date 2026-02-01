import React from 'react';
import { Priority } from '../types';

interface SeverityIndicatorProps {
  priority: Priority;
}

const SeverityIndicator: React.FC<SeverityIndicatorProps> = ({ priority }) => {
  const getLevel = () => {
    switch (priority) {
      case Priority.URGENT: return 4;
      case Priority.HIGH: return 3;
      case Priority.MEDIUM: return 2;
      case Priority.LOW: return 1;
      default: return 1;
    }
  };

  const getColor = () => {
    switch (priority) {
      case Priority.URGENT: return 'bg-critical-600';
      case Priority.HIGH: return 'bg-attention-500'; // High uses Attention color (Orange/Amber)
      case Priority.MEDIUM: return 'bg-attention-400';
      case Priority.LOW: return 'bg-industrial-400';
      default: return 'bg-industrial-300';
    }
  };

  const level = getLevel();
  const activeColor = getColor();

  const getLabel = () => {
    switch (priority) {
      case Priority.URGENT: return 'Urgencia Inmediata';
      case Priority.HIGH: return 'Prioridad Alta';
      case Priority.MEDIUM: return 'Prioridad Estándar';
      case Priority.LOW: return 'Prioridad Baja';
    }
  };

  return (
    <div className="flex flex-col gap-1" title={getLabel()}>
      <div className="flex items-end gap-0.5 h-4">
        {[1, 2, 3, 4].map((bar) => (
          <div
            key={bar}
            className={`w-1 rounded-sm transition-all ${
              bar <= level ? activeColor : 'bg-industrial-200'
            }`}
            style={{ height: `${bar * 25}%` }}
          ></div>
        ))}
      </div>
      <span className={`text-[10px] uppercase font-bold tracking-wider ${
         priority === Priority.URGENT ? 'text-critical-600' : 'text-industrial-400'
      }`}>
        {priority === Priority.URGENT ? 'Urgente' : ''}
      </span>
    </div>
  );
};

export default SeverityIndicator;