import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Plus } from 'lucide-react';
import { PRESET_SCENARIOS } from '../lib/presets';
import { backdropVariants, modalVariants } from '../lib/animations.js';

export const CreateScenarioModal = ({ isOpen, onClose, onCreate }) => {
  const [title, setTitle] = useState('');
  const [selectedPresetId, setSelectedPresetId] = useState(PRESET_SCENARIOS[0].id);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const chosenPreset = PRESET_SCENARIOS.find((p) => p.id === selectedPresetId);
    const initialData = chosenPreset ? chosenPreset.data : PRESET_SCENARIOS[0].data;

    onCreate({
      title: title.trim(),
      data: JSON.parse(JSON.stringify(initialData)),
    });

    setTitle('');
    setSelectedPresetId(PRESET_SCENARIOS[0].id);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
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
                <Sparkles className="w-4 h-4 text-accent-lime" />
                Create New Scenario
              </h3>
              <button
                onClick={onClose}
                className="text-ink-muted hover:text-ink-primary p-1 rounded-lg hover:bg-surface-raised transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-ink-muted uppercase tracking-wider mb-1.5">
                  Scenario Title
                </label>
                <input
                  type="text"
                  required
                  autoFocus
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Q4 Hiring & Growth Model"
                  className="w-full bg-surface-raised border border-surface-border focus:border-accent-lime focus:ring-1 focus:ring-accent-lime rounded-lg px-3.5 py-2.5 text-sm text-ink-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-muted uppercase tracking-wider mb-1.5">
                  Starting Template / Preset
                </label>
                <div className="space-y-2">
                  {PRESET_SCENARIOS.map((preset) => (
                    <div
                      key={preset.id}
                      onClick={() => setSelectedPresetId(preset.id)}
                      className={`p-3 rounded-xl border cursor-pointer transition-colors flex items-center justify-between ${
                        selectedPresetId === preset.id
                          ? 'bg-accent-lime/10 border-accent-lime'
                          : 'bg-surface-raised border-surface-border hover:border-ink-muted/40'
                      }`}
                    >
                      <div>
                        <h4 className="text-xs font-semibold text-ink-primary">{preset.title}</h4>
                        <p className="text-[11px] text-ink-muted">
                          ₹{(preset.data.startingCash / 100000).toFixed(1)}L starting cash · {preset.data.hiringTimeline.length} hires planned
                        </p>
                      </div>
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                          selectedPresetId === preset.id
                            ? 'border-accent-lime bg-accent-lime'
                            : 'border-surface-border'
                        }`}
                      >
                        {selectedPresetId === preset.id && (
                          <div className="w-1.5 h-1.5 rounded-full bg-accent-ink" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-medium text-ink-muted hover:text-ink-primary bg-surface-raised border border-surface-border rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!title.trim()}
                  className="px-4 py-2 text-xs font-semibold text-accent-ink bg-accent-lime hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg cursor-pointer flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  Create Scenario
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
