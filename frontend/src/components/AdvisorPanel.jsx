import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Compass,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  ArrowRight,
  Loader2,
  RefreshCw,
  Scale,
  ListChecks,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useVenture } from '../context/VentureContext.jsx';

const CONDITION_STYLES = {
  urgent: {
    label: 'Urgent (< 6 mo)',
    badge: 'bg-rose-950/70 text-rose-300 border-rose-800/60',
    icon: AlertTriangle,
  },
  caution: {
    label: 'Caution (6–11 mo)',
    badge: 'bg-amber-950/70 text-amber-300 border-amber-800/60',
    icon: ShieldAlert,
  },
  healthy: {
    label: 'Healthy (12+ mo)',
    badge: 'bg-emerald-950/70 text-emerald-300 border-emerald-800/60',
    icon: CheckCircle2,
  },
};

export const AdvisorPanel = ({ scenarioData }) => {
  const { token } = useAuth();
  const { activeVenture } = useVenture();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [isStale, setIsStale] = useState(false);
  const lastInputsRef = useRef('');

  const serializedInputs = JSON.stringify(scenarioData || {});

  useEffect(() => {
    if (result && lastInputsRef.current && lastInputsRef.current !== serializedInputs) {
      setIsStale(true);
    }
  }, [serializedInputs, result]);

  const handleAnalyze = async () => {
    if (!token) {
      navigate('/login');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/advisor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          inputs: scenarioData || {},
          ventureId: activeVenture?._id,
          venture: {
            industry: activeVenture?.industry,
            stage: activeVenture?.stage,
          },
        }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || 'Failed to evaluate strategic options');
      }

      const data = await res.json();
      setResult(data);
      lastInputsRef.current = serializedInputs;
      setIsStale(false);
    } catch (err) {
      setError(err.message || 'Unable to reach advisor service');
    } finally {
      setLoading(false);
    }
  };

  const cond = result ? CONDITION_STYLES[result.condition] || CONDITION_STYLES.caution : null;
  const CondIcon = cond?.icon;

  return (
    <div className="bg-[#151D2A] border border-[#222E42] rounded-xl p-5 shadow-lg space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#222E42] pb-3">
        <div>
          <h3 className="text-base font-semibold text-white flex items-center gap-2">
            <Compass className="w-4 h-4 text-indigo-400" />
            Strategic Runway Advisor
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Deterministic simulation ranks your options; Gemini explains the trade-offs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {cond && (
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold ${cond.badge}`}>
              <CondIcon className="w-3.5 h-3.5" />
              {cond.label}
            </span>
          )}
          <button
            type="button"
            onClick={handleAnalyze}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Analyzing...
              </>
            ) : result ? (
              <>
                <RefreshCw className="w-3.5 h-3.5" />
                {isStale ? 'Refresh Advice' : 'Re-evaluate'}
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                {token ? 'Evaluate Best Option' : 'Sign In for AI Advice'}
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-rose-950/60 border border-rose-800/70 text-xs text-rose-200 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {isStale && result && (
        <div className="px-3 py-2 rounded-lg bg-amber-950/40 border border-amber-800/50 text-[11px] text-amber-300 flex items-center justify-between gap-2">
          <span>Simulator inputs changed since this analysis.</span>
          <button
            type="button"
            onClick={handleAnalyze}
            className="font-semibold underline hover:text-amber-200 cursor-pointer"
          >
            Update now
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="p-4 rounded-lg bg-[#0E1420] border border-[#222E42] text-xs text-gray-400 flex items-center justify-between gap-4"
          >
            <span>
              Compare keeping your current plan against trimming marketing, freezing planned hiring, or reducing operating costs.
            </span>
            {!token && <ArrowRight className="w-4 h-4 text-gray-500 shrink-0" />}
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            {/* Recommended Option Card */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-950/50 via-[#0E1420] to-[#0E1420] border border-indigo-500/40 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-400/30 text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                    Top Ranked Option
                  </span>
                  <span className="text-[10px] font-mono text-gray-400">
                    {result.advice?.source === 'gemini' ? 'Explained by Gemini' : 'Rule-based summary'}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono">
                  <span className="text-emerald-400 font-semibold">
                    {result.best.runwayMonths ?? 36} mo runway
                  </span>
                  <span className="text-gray-400">
                    Break-even: {result.best.breakEvenMonth ? `Mo ${result.best.breakEvenMonth}` : '> 36 mo'}
                  </span>
                </div>
              </div>

              <h4 className="text-sm font-bold text-white">{result.best.label}</h4>

              <div className="space-y-2 text-xs text-gray-300 leading-relaxed">
                <p>{result.advice?.why}</p>
                <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[#151D2A]/80 border border-[#222E42]">
                  <Scale className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-amber-300">Trade-off: </span>
                    <span className="text-gray-300">{result.advice?.tradeoff}</span>
                  </div>
                </div>
              </div>

              {Array.isArray(result.advice?.nextSteps) && result.advice.nextSteps.length > 0 && (
                <div className="pt-1 space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                    <ListChecks className="w-3.5 h-3.5 text-indigo-400" />
                    Recommended Next Steps
                  </p>
                  <ul className="space-y-1 text-xs text-gray-300">
                    {result.advice.nextSteps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-indigo-400 font-mono text-[11px] mt-0.5">{idx + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* All Ranked Options */}
            <div className="overflow-x-auto rounded-lg border border-[#222E42]">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-[#0E1420] border-b border-[#222E42] text-gray-400 uppercase tracking-wider text-[10px]">
                    <th className="px-3 py-2 text-left">Option</th>
                    <th className="px-3 py-2 text-right">Runway</th>
                    <th className="px-3 py-2 text-right">Break-Even</th>
                    <th className="px-3 py-2 text-right">Initial Burn</th>
                  </tr>
                </thead>
                <tbody>
                  {result.results.map((opt, idx) => (
                    <tr
                      key={opt.id}
                      className={`border-b border-[#222E42]/50 last:border-b-0 ${
                        idx === 0 ? 'bg-indigo-950/20 text-white font-medium' : 'text-gray-300'
                      }`}
                    >
                      <td className="px-3 py-2 flex items-center gap-2">
                        <span className="text-[10px] font-mono text-gray-500">#{idx + 1}</span>
                        <span>{opt.label}</span>
                      </td>
                      <td className="px-3 py-2 text-right font-mono text-emerald-400">
                        {opt.runwayMonths ?? 36} mo
                      </td>
                      <td className="px-3 py-2 text-right font-mono text-gray-300">
                        {opt.breakEvenMonth ? `Mo ${opt.breakEvenMonth}` : 'None'}
                      </td>
                      <td className="px-3 py-2 text-right font-mono text-rose-400">
                        ₹{Math.round(opt.initialBurn || 0).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
