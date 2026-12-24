import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Info, Lightbulb, ShieldAlert } from 'lucide-react';
import { generateSuggestions } from '../lib/ruleEngine';
import { staggerContainer, staggerItem } from '../lib/animations.js';

export const RiskSuggestionsPanel = ({ scenarioData, simulationResult }) => {
  const suggestions = generateSuggestions(scenarioData || {}, simulationResult || {});

  const getIcon = (type) => {
    switch (type) {
      case 'danger':
        return <AlertTriangle className="w-4 h-4 text-status-danger shrink-0 mt-0.5" />;
      case 'warning':
        return <ShieldAlert className="w-4 h-4 text-status-warning shrink-0 mt-0.5" />;
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-accent-lime shrink-0 mt-0.5" />;
      case 'info':
      default:
        return <Info className="w-4 h-4 text-chart-pale shrink-0 mt-0.5" />;
    }
  };

  const getCardStyle = (type) => {
    switch (type) {
      case 'danger':
        return 'bg-status-danger/10 border-status-danger/35 text-ink-primary';
      case 'warning':
        return 'bg-status-warning/10 border-status-warning/35 text-ink-primary';
      case 'success':
        return 'bg-accent-lime/10 border-accent-lime/35 text-ink-primary';
      case 'info':
      default:
        return 'bg-surface-raised border-surface-border text-ink-primary';
    }
  };

  return (
    <div className="bg-surface-panel border border-surface-border rounded-xl p-4 space-y-4">
      <div className="flex items-center justify-between border-b border-surface-border pb-3">
        <h3 className="text-sm font-semibold text-ink-primary flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-status-warning" />
          Risk Alerts &amp; Insights
        </h3>
        <span className="text-xs text-ink-muted font-mono">
          {suggestions.length} alert{suggestions.length === 1 ? '' : 's'}
        </span>
      </div>

      <div className="space-y-2.5">
        {suggestions.length === 0 ? (
          <p className="text-xs text-ink-muted">No warnings generated for this scenario.</p>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="space-y-2.5"
          >
            {suggestions.map((item) => (
              <motion.div
                key={item.id}
                variants={staggerItem}
                layout
                className={`p-3 rounded-xl border flex items-start gap-3 ${getCardStyle(item.type)}`}
              >
                {getIcon(item.type)}
                <div className="space-y-0.5 min-w-0">
                  <h4 className="text-xs font-semibold tracking-wide uppercase text-ink-primary">
                    {item.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-ink-muted">{item.message}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};
