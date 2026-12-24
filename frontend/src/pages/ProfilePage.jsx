import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useVenture } from '../context/VentureContext.jsx';
import { User, Mail, Building2, Calendar, Shield, Trash2, AlertCircle } from 'lucide-react';

export const ProfilePage = () => {
  const { user, deleteAccount } = useAuth();
  const { activeVenture } = useVenture();

  const handleDeleteAccount = async () => {
    if (
      window.confirm(
        'Are you sure you want to permanently delete your account, ventures, scenarios, and all stored reports? This cannot be undone.'
      )
    ) {
      try {
        await deleteAccount();
      } catch (err) {
        alert(err.message || 'Failed to delete account. Please try again.');
      }
    }
  };

  const InfoRow = ({ icon: Icon, label, value }) => (
    <div className="flex items-center gap-3 py-3 border-b border-surface-border last:border-b-0">
      <Icon className="w-4 h-4 text-ink-muted shrink-0" />
      <span className="text-xs text-ink-muted w-28 shrink-0">{label}</span>
      <span className="text-sm text-ink-primary font-medium truncate">{value || '—'}</span>
    </div>
  );

  return (
    <div className="space-y-4 max-w-2xl">
      <p className="text-xs sm:text-sm text-ink-muted">
        Your account details and active venture information.
      </p>

      {/* Account Info */}
      <div className="bg-surface-panel border border-surface-border rounded-xl overflow-hidden">
        <div className="p-4 border-b border-surface-border flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-surface-raised border border-surface-border text-accent-lime flex items-center justify-center font-semibold text-base uppercase">
            {user?.name ? user.name[0] : 'U'}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-ink-primary truncate">{user?.name || 'Unknown'}</p>
            <p className="text-xs text-ink-muted truncate">{user?.email}</p>
          </div>
        </div>
        <div className="px-4 py-1">
          <InfoRow icon={User} label="Full Name" value={user?.name} />
          <InfoRow icon={Mail} label="Email" value={user?.email} />
        </div>
      </div>

      {/* Active Venture */}
      {activeVenture && (
        <div className="bg-surface-panel border border-surface-border rounded-xl overflow-hidden">
          <div className="p-4 border-b border-surface-border">
            <h3 className="text-sm font-semibold text-ink-primary flex items-center gap-2">
              <Building2 className="w-4 h-4 text-accent-lime" />
              Active Venture
              {activeVenture.isSample && (
                <span className="text-[10px] px-2 py-0.5 bg-status-warning/15 border border-status-warning/40 rounded-full text-status-warning">
                  Sample
                </span>
              )}
            </h3>
          </div>
          <div className="px-4 py-1">
            <InfoRow icon={Building2} label="Name" value={activeVenture.name} />
            <InfoRow icon={Shield} label="Industry" value={activeVenture.industry} />
            <InfoRow icon={Calendar} label="Stage" value={activeVenture.stage} />
            <InfoRow icon={User} label="Business Model" value={activeVenture.businessModel} />
          </div>
        </div>
      )}

      {/* Danger Zone */}
      <div className="bg-surface-panel border border-status-danger/40 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-status-danger/30">
          <h3 className="text-sm font-semibold text-status-danger flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            Danger Zone
          </h3>
        </div>
        <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-ink-primary">Delete Account</p>
            <p className="text-xs text-ink-muted mt-0.5">
              Permanently delete your account and all associated data.
            </p>
          </div>
          <button
            onClick={handleDeleteAccount}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-status-danger/15 hover:bg-status-danger/25 border border-status-danger/40 text-status-danger text-xs font-semibold rounded-lg transition-colors shrink-0 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};
