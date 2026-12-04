import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useSharedLanguage } from '../LanguageContext';

export interface SidebarNavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  end?: boolean;
  badge?: string;
  badgeClassName?: string;
  alert?: boolean;
}

export interface SidebarSecondaryLink {
  sectionLabel: string;
  href: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface SidebarProfileFooter {
  to: string;
  avatar: string;
  name: string;
  subtitle: string;
  subtitleClassName?: string;
}

interface SharedSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  mobileTitle: string;
  sectionLabel: string;
  navItems: SidebarNavItem[];
  secondaryLink?: SidebarSecondaryLink;
  profileFooter: SidebarProfileFooter;
}

export const SharedSidebar: React.FC<SharedSidebarProps> = ({
  isOpen = false,
  onClose,
  mobileTitle,
  sectionLabel,
  navItems,
  secondaryLink,
  profileFooter,
}) => {
  const { dir } = useSharedLanguage();
  const Chevron = dir === 'rtl' ? ChevronLeft : ChevronRight;

  const sidebarContent = (
    <aside className="w-72 max-w-[85vw] lg:w-60 bg-[var(--surface-docket)] text-[var(--ink-secondary)] flex flex-col h-full border-r-2 rtl:border-r-0 rtl:border-l-2 border-[var(--border-paper)] shrink-0">
      {/* Mobile Header */}
      <div className="lg:hidden px-4 py-3 border-b-2 border-[var(--border-paper)] flex items-center justify-between bg-[var(--surface-card)]">
        <span className="atelier-serif font-bold text-sm text-[var(--ink-primary)]">{mobileTitle}</span>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] rounded-lg cursor-pointer"
          aria-label="Close menu"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-3 px-2.5 space-y-1 overflow-y-auto">
        <div className="text-[11px] font-bold text-[var(--ink-muted)] uppercase tracking-wider px-2.5 mb-1.5">
          {sectionLabel}
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center justify-between px-2.5 py-2 rounded-lg text-[13px] transition-all ${
                  isActive
                    ? 'bg-[var(--accent-yellow)] dark:bg-[#E5BE54]/20 text-[var(--ink-primary)] border-2 border-[var(--border-paper)] dark:border-[#E5BE54]/70 font-bold shadow-[2px_2px_0px_var(--shadow-anchor)]'
                    : 'text-[var(--ink-secondary)] font-medium border-2 border-transparent hover:bg-[var(--surface-card)]/70 hover:text-[var(--ink-primary)]'
                }`
              }
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${
                    item.badgeClassName || 'bg-[var(--accent-oxford)]/15 text-[var(--accent-oxford)] border border-[var(--accent-oxford)]/30'
                  }`}
                >
                  {item.badge}
                </span>
              )}
              {item.alert && <span className="w-2 h-2 rounded-full bg-[var(--accent-amber)] shrink-0" />}
            </NavLink>
          );
        })}

        {secondaryLink && (
          <div className="pt-4 mt-2 border-t-2 border-dashed border-[var(--border-paper)]/30">
            <div className="text-[11px] font-bold text-[var(--ink-muted)] uppercase tracking-wider px-2.5 mb-1.5">
              {secondaryLink.sectionLabel}
            </div>
            <Link
              to={secondaryLink.href}
              onClick={onClose}
              className="group flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium text-[var(--ink-primary)] bg-[var(--surface-card)] hover:bg-[var(--accent-yellow)]/60 transition-all border-2 border-[var(--border-paper)] shadow-[2px_2px_0px_var(--shadow-anchor)] hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <secondaryLink.icon className="w-4 h-4 text-[var(--accent-oxford)] shrink-0" />
                <div className="min-w-0">
                  <span className="block font-bold truncate">{secondaryLink.title}</span>
                  <span className="text-[10px] text-[var(--ink-muted)] block truncate">
                    {secondaryLink.subtitle}
                  </span>
                </div>
              </div>
              <Chevron className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />
            </Link>
          </div>
        )}
      </div>

      {/* Profile Footer */}
      <div className="p-2.5 border-t-2 border-[var(--border-paper)] bg-[var(--surface-subtle)]">
        <Link
          to={profileFooter.to}
          onClick={onClose}
          className="flex items-center gap-2.5 p-2 rounded-xl bg-[var(--surface-card)] hover:-translate-y-0.5 transition-all group border-2 border-[var(--border-paper)] shadow-[2px_2px_0px_var(--shadow-anchor)]"
        >
          <div className="relative shrink-0">
            <img
              src={profileFooter.avatar}
              alt={profileFooter.name}
              className="w-8 h-8 rounded-lg object-cover border border-[var(--border-paper)]"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-[var(--ink-primary)] truncate">{profileFooter.name}</p>
            <p className={`text-[11px] text-[var(--ink-muted)] truncate ${profileFooter.subtitleClassName || ''}`}>
              {profileFooter.subtitle}
            </p>
          </div>
          <Chevron className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />
        </Link>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:flex h-full shrink-0">{sidebarContent}</div>

      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs" onClick={onClose} />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};

