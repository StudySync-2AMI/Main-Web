import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react';
import { useSharedLanguage } from '../LanguageContext';
import { useDesktopSidebar } from './AppLayout';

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
  const { collapsed: isDesktopCollapsed, toggle: toggleDesktop } = useDesktopSidebar();
  const Chevron = dir === 'rtl' ? ChevronLeft : ChevronRight;

  const renderSidebarContent = (compact: boolean, showDesktopToggle: boolean) => (
    <aside
      className={`bg-[var(--surface-docket)] text-[var(--ink-secondary)] flex flex-col h-full border-r rtl:border-r-0 rtl:border-l border-[var(--border-paper)]/15 shrink-0 transition-[width] duration-300 ease-in-out overflow-hidden ${
        compact ? 'w-[68px]' : 'w-72 max-w-[85vw] lg:w-60'
      }`}
    >
      {/* Mobile Header */}
      <div className="lg:hidden px-4 py-3 border-b border-[var(--border-paper)]/15 flex items-center justify-between bg-[var(--surface-card)]">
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
      <div className={`flex-1 py-3 space-y-1 overflow-y-auto overflow-x-hidden ${compact ? 'px-2' : 'px-2.5'}`}>
        <div
          className={`flex items-center mb-1.5 ${
            compact ? 'justify-center' : 'justify-between px-2.5'
          }`}
        >
          {!compact && (
            <span className="text-[11px] font-bold text-[var(--ink-muted)] uppercase tracking-wider whitespace-nowrap">
              {sectionLabel}
            </span>
          )}
          {showDesktopToggle && (
            <button
              type="button"
              onClick={toggleDesktop}
              title={compact ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-label={compact ? 'Expand sidebar' : 'Collapse sidebar'}
              className="p-1.5 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-card)] transition-colors cursor-pointer"
            >
              {compact ? (
                <PanelLeftOpen className="w-4 h-4 rtl:rotate-180" />
              ) : (
                <PanelLeftClose className="w-4 h-4 rtl:rotate-180" />
              )}
            </button>
          )}
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              title={compact ? item.label : undefined}
              className={({ isActive }) =>
                `flex items-center rounded-lg text-[13px] transition-all duration-200 ${
                  compact ? 'justify-center px-2 py-2.5' : 'justify-between px-2.5 py-2'
                } ${
                  isActive
                    ? 'bg-[var(--accent-oxford)]/10 dark:bg-[#E5BE54]/15 text-[var(--accent-oxford)] dark:text-[#E5BE54] font-semibold'
                    : 'text-[var(--ink-secondary)] font-medium hover:bg-[var(--surface-card)]/70 hover:text-[var(--ink-primary)]'
                }`
              }
            >
              <div className={`flex items-center min-w-0 ${compact ? 'justify-center' : 'gap-2.5'}`}>
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span
                  className={`truncate transition-all duration-200 ${
                    compact ? 'max-w-0 opacity-0 overflow-hidden' : 'max-w-[160px] opacity-100'
                  }`}
                >
                  {item.label}
                </span>
              </div>
              {!compact && item.badge && (
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${
                    item.badgeClassName || 'bg-[var(--accent-oxford)]/15 text-[var(--accent-oxford)] border border-[var(--accent-oxford)]/30'
                  }`}
                >
                  {item.badge}
                </span>
              )}
              {!compact && item.alert && <span className="w-2 h-2 rounded-full bg-[var(--accent-amber)] shrink-0" />}
            </NavLink>
          );
        })}

        {secondaryLink && (
          <div className="pt-4 mt-2 border-t border-[var(--border-paper)]/15">
            {!compact && (
              <div className="text-[11px] font-bold text-[var(--ink-muted)] uppercase tracking-wider px-2.5 mb-1.5 whitespace-nowrap">
                {secondaryLink.sectionLabel}
              </div>
            )}
            <Link
              to={secondaryLink.href}
              onClick={onClose}
              title={compact ? secondaryLink.title : undefined}
              className={`group flex items-center rounded-xl text-xs font-medium text-[var(--ink-primary)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] transition-colors border border-[var(--border-paper)]/15 ${
                compact ? 'justify-center p-2.5' : 'justify-between px-2.5 py-2'
              }`}
            >
              <div className={`flex items-center min-w-0 ${compact ? 'justify-center' : 'gap-2.5'}`}>
                <secondaryLink.icon className="w-4 h-4 text-[var(--accent-oxford)] shrink-0" />
                {!compact && (
                  <div className="min-w-0">
                    <span className="block font-bold truncate">{secondaryLink.title}</span>
                    <span className="text-[10px] text-[var(--ink-muted)] block truncate">
                      {secondaryLink.subtitle}
                    </span>
                  </div>
                )}
              </div>
              {!compact && <Chevron className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />}
            </Link>
          </div>
        )}
      </div>

      {/* Profile Footer */}
      <div className={`border-t border-[var(--border-paper)]/15 bg-[var(--surface-subtle)]/50 ${compact ? 'p-2' : 'p-2.5'}`}>
        <Link
          to={profileFooter.to}
          onClick={onClose}
          title={compact ? `${profileFooter.name} — ${profileFooter.subtitle}` : undefined}
          className={`flex items-center rounded-xl bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] transition-colors group border border-[var(--border-paper)]/15 ${
            compact ? 'justify-center p-1.5' : 'gap-2.5 p-2'
          }`}
        >
          <div className="relative shrink-0">
            <img
              src={profileFooter.avatar}
              alt={profileFooter.name}
              className="w-8 h-8 rounded-lg object-cover border border-[var(--border-paper)]/20"
            />
          </div>
          {!compact && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-[var(--ink-primary)] truncate">{profileFooter.name}</p>
                <p className={`text-[11px] text-[var(--ink-muted)] truncate ${profileFooter.subtitleClassName || ''}`}>
                  {profileFooter.subtitle}
                </p>
              </div>
              <Chevron className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />
            </>
          )}
        </Link>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop Mini-Rail <-> Expanded Sidebar */}
      <div className="hidden lg:flex h-full shrink-0">
        {renderSidebarContent(isDesktopCollapsed, true)}
      </div>

      {/* Mobile Slide-In/Out Drawer */}
      <div
        aria-hidden={!isOpen}
        className={`lg:hidden fixed inset-0 z-50 flex transition-visibility duration-300 ${
          isOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
        }`}
      >
        <div
          onClick={onClose}
          className={`fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity duration-300 ease-out ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          className={`relative z-10 h-full transition-transform duration-300 ease-out ${
            isOpen
              ? 'translate-x-0'
              : dir === 'rtl'
                ? 'translate-x-full'
                : '-translate-x-full'
          }`}
        >
          {renderSidebarContent(false, false)}
        </div>
      </div>
    </>
  );
};
