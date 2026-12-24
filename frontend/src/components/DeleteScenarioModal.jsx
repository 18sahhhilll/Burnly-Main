import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Trash2, X } from 'lucide-react';
import { backdropVariants, modalVariants } from '../lib/animations.js';

export const DeleteScenarioModal = ({
  isOpen,
  scenario,
  isLastScenario,
  onClose,
  onConfirmDelete,
}) => {
  return (
    <AnimatePresence>
      {isOpen && scenario && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            variants={backdropVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 bg-black/75"
            onClick={onClose}
          />

          <motion.div
            variants={modalVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative bg-surface-panel border border-surface-border rounded-xl w-full max-w-md p-5 space-y-5 text-ink-primary z-10"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <h3 className="text-base font-semibold text-ink-primary flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-status-danger" />
                Delete Scenario
              </h3>
              <button
                onClick={onClose}
                className="text-ink-muted hover:text-ink-primary p-1 rounded-lg hover:bg-surface-raised transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isLastScenario ? (
              <div className="space-y-4">
                <p className="text-xs text-ink-muted leading-relaxed bg-status-warning/10 border border-status-warning/35 p-3.5 rounded-xl">
                  You cannot delete <span className="font-semibold text-ink-primary">&quot;{scenario.title}&quot;</span> because it is your only remaining scenario. At least one scenario must remain active in Burnly.
                </p>

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-xs font-semibold text-accent-ink bg-accent-lime hover:opacity-90 rounded-lg cursor-pointer"
                  >
                    Understood
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-ink-muted leading-relaxed">
                  Are you sure you want to delete <span className="font-semibold text-ink-primary">&quot;{scenario.title}&quot;</span>? This action cannot be undone.
                </p>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-xs font-medium text-ink-muted hover:text-ink-primary bg-surface-raised border border-surface-border rounded-lg cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onConfirmDelete(scenario._id || scenario.id);
                      onClose();
                    }}
                    className="px-4 py-2 text-xs font-semibold text-accent-ink bg-status-danger hover:opacity-90 rounded-lg cursor-pointer flex items-center gap-1.5"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Scenario
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
