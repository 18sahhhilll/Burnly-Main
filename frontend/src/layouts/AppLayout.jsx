import React, { useState } from 'react';
import { Link, NavLink, useNavigate, useLocation, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Flame,
  LayoutDashboard,
  BarChart3,
  TrendingUp,
  Layers,
  Globe,
  Users2,
  MapPin,
  Presentation,
  ShieldAlert,
  Building2,
  User,
  LogOut,
  Plus,
  Trash2,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useVenture } from '../context/VentureContext.jsx';
import { useScenario } from '../context/ScenarioContext.jsx';
import { Toast } from '../components/Toast.jsx';
import { CreateScenarioModal } from '../components/CreateScenarioModal.jsx';
import { DeleteScenarioModal } from '../components/DeleteScenarioModal.jsx';
import { BrandLogo } from '../components/common/BrandLogo.jsx';
import { pageVariants, backdropVariants, slideInLeft } from '../lib/animations.js';

const NAV_GROUPS = [
  {
    label: 'Workspace',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/simulator', label: 'Simulator', icon: BarChart3 },
      { to: '/projections', label: 'Projections', icon: TrendingUp },
      { to: '/compare', label: 'Compare', icon: Layers },
    ],
  },
  {
    label: 'Intelligence',
    items: [
      { to: '/market', label: 'Market', icon: Globe },
      { to: '/competitors', label: 'Competitors', icon: Users2 },
      { to: '/roadmap', label: 'Roadmap', icon: MapPin },
      { to: '/pitch-outline', label: 'Pitch Outline', icon: Presentation },
      { to: '/risk-intelligence', label: 'Risk Intelligence', icon: ShieldAlert },
    ],
  },
  {
    label: 'Account',
    items: [
      { to: '/profile', label: 'Profile', icon: User },
    ],
  },
];

const PAGE_TITLES = {
  '/dashboard': 'Dashboard',
  '/simulator': 'Financial Simulator',
  '/projections': 'Financial Projections',
  '/compare': 'Compare Scenarios',
  '/market': 'Market Intelligence',
  '/competitors': 'Competitor Mapping',
  '/roadmap': 'Execution Roadmap',
  '/pitch-outline': 'Investor Pitch Outline',
  '/risk-intelligence': 'Risk Intelligence',
  '/profile': 'Profile & Venture Setup',
};

const NavItem = ({ to, label, icon: Icon, onNavigate }) => (
  <NavLink
    to={to}
    onClick={onNavigate}
    className={({ isActive }) =>
      `flex items-center gap-2.5 px-3 py-2 rounded-full text-sm font-medium transition-colors ${
        isActive
          ? 'bg-accent-lime text-accent-ink font-semibold'
          : 'text-ink-muted hover:text-ink-primary hover:bg-surface-raised'
      }`
    }
  >
    <Icon className="w-4 h-4 shrink-0" />
    <span className="truncate">{label}</span>
  </NavLink>
);

const Sidebar = ({ onClose }) => (
  <aside className="flex flex-col h-full bg-surface-panel border-r border-surface-border w-60 select-none">
    {/* Brand */}
    <div className="flex items-center justify-between px-4 h-14 border-b border-surface-border shrink-0">
      <Link to="/dashboard" className="flex items-center" onClick={onClose}>
        <BrandLogo variant="mark" />
      </Link>
      {onClose && (
        <button
          onClick={onClose}
          className="lg:hidden text-ink-muted hover:text-ink-primary p-1 rounded-lg transition-colors"
          aria-label="Close navigation"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>

    {/* Nav Groups */}
    <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5" aria-label="Primary navigation">
      {NAV_GROUPS.map((group) => (
        <div key={group.label}>
          <p className="text-[11px] uppercase font-medium tracking-wider text-ink-muted px-3 mb-2">
            {group.label}
          </p>
          <div className="space-y-1">
            {group.items.map((item) => (
              <NavItem key={item.to} {...item} onNavigate={onClose} />
            ))}
          </div>
        </div>
      ))}
    </nav>

    {/* Footer */}
    <div className="px-4 py-3 border-t border-surface-border flex items-center justify-between text-[11px] text-ink-muted">
      <span>© {new Date().getFullYear()} Burnly</span>
      <Link to="/terms" className="hover:text-ink-primary transition-colors">
        Terms
      </Link>
    </div>
  </aside>
);

export const AppLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const { ventures, activeVentureId, setActiveVentureId } = useVenture();
  const {
    scenarios,
    activeScenarioId,
    setActiveScenarioId,
    handleCreateScenario,
    handleDeleteScenario,
    activeScenario,
  } = useScenario();
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [deletingScenario, setDeletingScenario] = useState(null);

  const pageTitle = PAGE_TITLES[location.pathname] || 'Burnly';

  const showToast = (message, type = 'success') => setToast({ message, type });

  const onCreateScenario = async (payload) => {
    const created = await handleCreateScenario(payload);
    if (created) showToast(`Created scenario "${payload.title}"`);
    setIsCreateModalOpen(false);
  };

  const onDeleteScenario = async (targetId) => {
    const ok = await handleDeleteScenario(targetId);
    if (ok) showToast('Scenario deleted successfully');
    else showToast('At least one scenario must remain active', 'error');
    setDeletingScenario(null);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-surface-bg text-ink-primary flex overflow-x-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:w-60 z-20">
        <Sidebar />
      </div>

      {/* Mobile Sidebar drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <motion.div
              variants={backdropVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="fixed inset-0 bg-black/70"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.div
              variants={slideInLeft}
              initial="initial"
              animate="animate"
              exit="exit"
              className="relative flex flex-col w-60 z-50 h-full"
            >
              <Sidebar onClose={() => setSidebarOpen(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main content area */}
      <div className="flex flex-col flex-1 lg:ml-60 min-h-screen min-w-0">
        {/* Slim Top Bar */}
        <header className="sticky top-0 z-30 bg-surface-panel border-b border-surface-border h-14 flex items-center justify-between px-3 sm:px-6 gap-2 sm:gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              className="lg:hidden text-ink-muted hover:text-ink-primary p-1.5 rounded-lg hover:bg-surface-raised transition-colors shrink-0"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-sm sm:text-base font-semibold text-ink-primary truncate">
              {pageTitle}
            </h1>
          </div>

          <div className="flex items-center gap-2 min-w-0">
            {/* Venture Selector */}
            <div className="flex items-center gap-1.5 bg-surface-raised px-2.5 py-1.5 rounded-lg border border-surface-border min-w-0">
              <Building2 className="w-3.5 h-3.5 text-accent-lime shrink-0" />
              <select
                aria-label="Select venture"
                value={activeVentureId || ''}
                onChange={(e) => setActiveVentureId(e.target.value)}
                className="bg-transparent text-xs text-ink-primary focus:outline-none max-w-[110px] sm:max-w-[160px] truncate cursor-pointer"
              >
                {ventures.map((v) => (
                  <option key={v._id || v.id} value={v._id || v.id} className="bg-surface-panel text-ink-primary">
                    {v.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Scenario Selector */}
            <div className="hidden md:flex items-center gap-1.5">
              <select
                aria-label="Select scenario"
                value={activeScenarioId || ''}
                onChange={(e) => setActiveScenarioId(e.target.value)}
                className="bg-surface-raised border border-surface-border text-xs text-ink-primary rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-accent-lime max-w-[150px] truncate cursor-pointer"
              >
                {scenarios.map((s) => (
                  <option key={s.id || s._id} value={s.id || s._id} className="bg-surface-panel text-ink-primary">
                    {s.title}
                  </option>
                ))}
              </select>
              <button
                onClick={() => setIsCreateModalOpen(true)}
                title="Create New Scenario"
                className="px-2.5 py-1.5 bg-accent-lime hover:opacity-90 text-accent-ink font-semibold rounded-lg text-xs inline-flex items-center gap-1 cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New</span>
              </button>
              <button
                onClick={() => activeScenario && setDeletingScenario(activeScenario)}
                title="Delete Active Scenario"
                aria-label="Delete Active Scenario"
                className="p-1.5 bg-surface-raised hover:text-status-danger text-ink-muted border border-surface-border rounded-lg cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* User menu */}
            {user && (
              <div className="flex items-center gap-2 border-l border-surface-border pl-2 sm:pl-3 shrink-0">
                <div className="w-7 h-7 rounded-full bg-surface-raised border border-surface-border text-accent-lime flex items-center justify-center font-semibold text-xs uppercase">
                  {user.name ? user.name[0] : 'U'}
                </div>
                <span className="text-xs text-ink-muted hidden sm:block max-w-[90px] truncate">{user.name}</span>
                <button
                  onClick={handleLogout}
                  title="Logout"
                  aria-label="Logout"
                  className="text-ink-muted hover:text-ink-primary p-1.5 rounded-lg hover:bg-surface-raised transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              {children || <Outlet />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Modals */}
      <CreateScenarioModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={onCreateScenario}
      />
      <DeleteScenarioModal
        isOpen={!!deletingScenario}
        scenario={deletingScenario}
        isLastScenario={scenarios.length <= 1}
        onClose={() => setDeletingScenario(null)}
        onConfirmDelete={onDeleteScenario}
      />

      <AnimatePresence>
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
};
