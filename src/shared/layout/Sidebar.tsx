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
  showOnlineDot?: boolean;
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
    <aside className="w-60 bg-white text-slate-700 flex flex-col h-full border-r rtl:border-r-0 rtl:border-l border-slate-200 shrink-0">
      {/* Mobile Header */}
      <div className="lg:hidden px-4 py-3 border-b border-slate-200 flex items-center justify-between">
        <span className="font-bold text-sm text-slate-900">{mobileTitle}</span>
        <button
          type="button"
          onClick={onClose}
          className="p-1 text-slate-500 hover:text-slate-900 rounded-lg"
          aria-label="Close menu"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-3 px-2.5 space-y-0.5 overflow-y-auto">
        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2.5 mb-1.5">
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
                `flex items-center justify-between px-2.5 py-2 rounded-lg text-[13px] transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 font-semibold'
                    : 'text-slate-600 font-medium hover:bg-slate-100 hover:text-slate-900'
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
                    item.badgeClassName || 'bg-blue-100 text-blue-700'
                  }`}
                >
                  {item.badge}
                </span>
              )}
              {item.alert && <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />}
            </NavLink>
          );
        })}

        {secondaryLink && (
          <div className="pt-4 mt-2 border-t border-slate-100">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2.5 mb-1.5">
              {secondaryLink.sectionLabel}
            </div>
            <Link
              to={secondaryLink.href}
              onClick={onClose}
              className="group flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 bg-slate-50 hover:bg-blue-50 hover:text-blue-700 transition-colors border border-slate-200"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <secondaryLink.icon className="w-4 h-4 text-blue-600 shrink-0" />
                <div className="min-w-0">
                  <span className="block font-semibold truncate">{secondaryLink.title}</span>
                  <span className="text-[10px] text-slate-500 block truncate">
                    {secondaryLink.subtitle}
                  </span>
                </div>
              </div>
              <Chevron className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            </Link>
          </div>
        )}
      </div>

      {/* Profile Footer */}
      <div className="p-2.5 border-t border-slate-200 bg-slate-50/60">
        <Link
          to={profileFooter.to}
          onClick={onClose}
          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-white transition-colors group border border-transparent hover:border-slate-200"
        >
          <div className="relative shrink-0">
            <img
              src={profileFooter.avatar}
              alt={profileFooter.name}
              className="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-200"
            />
            {profileFooter.showOnlineDot && (
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-slate-900 truncate">{profileFooter.name}</p>
            <p className={`text-[11px] text-slate-500 truncate ${profileFooter.subtitleClassName || ''}`}>
              {profileFooter.subtitle}
            </p>
          </div>
          <Chevron className="w-3.5 h-3.5 text-slate-400 shrink-0" />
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

