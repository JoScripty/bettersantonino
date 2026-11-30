import React, { useState } from 'react';
import { X, Menu, ChevronDown, Phone, Search } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { mainNavigation, navKey } from '../../data/navigation';
import type { LanguageType } from '../../types/index';
import { AVAILABLE_LANGUAGES, LANGUAGES } from '../../i18n/languages';
import { site } from '../../config/site';
import { cn } from '../../lib/utils';
import TopBarStatus from './TopBarStatus';

const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation('common');
  const { pathname } = useLocation();
  // The mobile menu is tied to the path it was opened on, so it closes
  // automatically when the route changes.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const isOpen = openOnPath === pathname;
  const setIsOpen = (open: boolean) => setOpenOnPath(open ? pathname : null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const toggleSubmenu = (label: string) => {
    setActiveMenu(activeMenu === label ? null : label);
  };

  const label = (text: string) => t(navKey(text), text);

  const rightLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'whitespace-nowrap px-2 py-2 rounded-md text-sm font-medium transition-colors xl:px-3 xl:text-base',
      isActive
        ? 'text-primary-700 bg-primary-50'
        : 'text-gray-700 hover:text-primary-600'
    );

  const languageSelect = AVAILABLE_LANGUAGES.length > 1 && (
    <select
      aria-label="Language"
      value={i18n.language}
      onChange={e => i18n.changeLanguage(e.target.value as LanguageType)}
      className="text-xs border border-gray-300 rounded px-2 py-1 bg-white text-gray-700 focus:outline-none focus:ring-1 focus:ring-primary-600"
    >
      {AVAILABLE_LANGUAGES.map(code => (
        <option key={code} value={code}>
          {LANGUAGES[code].nativeName}
        </option>
      ))}
    </select>
  );

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-slate-50 border-b border-slate-200 text-slate-600">
        <div className="container mx-auto px-4 flex justify-end items-center gap-4 h-8 text-xs">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <TopBarStatus />
            <Link
              to="/hotlines"
              aria-label="Emergency: 911"
              title="Emergency hotlines"
              className="inline-flex items-center gap-1 font-semibold text-red-600 hover:underline"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              911
            </Link>
            <div className="hidden md:block">{languageSelect}</div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center py-3 gap-4">
          <Link
            to="/"
            className="flex items-center gap-3 min-w-0 w-fit max-w-full"
          >
            {/* BetterSantoNiño.org logo (not the official municipal seal). */}
            <img
              src="/images/logo.webp"
              alt=""
              width={256}
              height={285}
              className="h-12 w-auto shrink-0"
            />
            <span className="min-w-0">
              <span className="block text-gray-900 font-bold leading-tight truncate">
                {site.name}
              </span>
              <span className="block text-xs text-gray-600 truncate">
                Province of {site.province}
              </span>
            </span>
          </Link>

          {/* Desktop navigation (centered) */}
          <div className="hidden lg:flex items-center justify-center gap-1">
            {mainNavigation.map(item => (
              <div
                key={item.label}
                className="relative group flex items-center"
                onBlur={e => {
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    setActiveMenu(null);
                  }
                }}
                onKeyDown={e => {
                  if (e.key === 'Escape') setActiveMenu(null);
                }}
              >
                <NavLink
                  to={item.href}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors',
                      isActive
                        ? 'text-primary-700 bg-primary-50'
                        : 'text-gray-700 hover:text-primary-600'
                    )
                  }
                >
                  {label(item.label)}
                </NavLink>
                {item.children && (
                  // Opens the menu on tap, for touch screens without hover.
                  <button
                    type="button"
                    onClick={() => toggleSubmenu(item.label)}
                    aria-expanded={activeMenu === item.label}
                    aria-label={`${label(item.label)} menu`}
                    className="-ml-2 rounded-md p-2 text-gray-700 hover:text-primary-600"
                  >
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform group-hover:rotate-180',
                        activeMenu === item.label && 'rotate-180'
                      )}
                      aria-hidden="true"
                    />
                  </button>
                )}
                {item.children && (
                  <div
                    className={cn(
                      'absolute left-0 top-full pt-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150 z-50',
                      activeMenu === item.label && 'opacity-100 visible'
                    )}
                  >
                    <div
                      className="py-2 rounded-lg shadow-lg bg-white ring-1 ring-black/5"
                      role="menu"
                    >
                      {item.children.map(child => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700"
                          role="menuitem"
                          onClick={() => setActiveMenu(null)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop navigation (right) */}
          <div className="hidden lg:flex items-center justify-end gap-1 xl:gap-2">
            <NavLink to="/about" className={rightLinkClass}>
              {label('About Us')}
            </NavLink>
            <NavLink to="/hotlines" className={rightLinkClass}>
              {label('Hotlines')}
            </NavLink>
            <NavLink to="/contribute" className={rightLinkClass}>
              {label('Contribute')}
            </NavLink>
            <NavLink
              to="/search"
              aria-label={label('Search')}
              className={({ isActive }) =>
                cn(
                  'p-2 rounded-full transition-colors',
                  isActive
                    ? 'text-primary-700 bg-primary-50'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-primary-600'
                )
              }
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </NavLink>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="lg:hidden justify-self-end inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <span className="sr-only">
              {isOpen ? 'Close main menu' : 'Open main menu'}
            </span>
            {isOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          'lg:hidden max-h-[calc(100dvh-7rem)] overflow-y-auto',
          isOpen ? 'block' : 'hidden'
        )}
      >
        <div className="container mx-auto pt-2 pb-4 space-y-1 border-t border-gray-200 bg-white">
          {mainNavigation.map(item =>
            item.children ? (
              <div key={item.label}>
                <button
                  onClick={() => toggleSubmenu(item.label)}
                  aria-expanded={activeMenu === item.label}
                  className="w-full flex justify-between items-center px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
                >
                  {label(item.label)}
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 transition-transform',
                      activeMenu === item.label && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>
                {activeMenu === item.label && (
                  <div className="pl-6 py-2 space-y-1 bg-gray-50">
                    <Link
                      to={item.href}
                      className="block px-4 py-2 text-sm font-semibold text-primary-700"
                    >
                      {t('navbar.all', {
                        label: label(item.label),
                        defaultValue: 'All {{label}}',
                      })}
                    </Link>
                    {item.children.map(child => (
                      <Link
                        key={child.href}
                        to={child.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
              >
                {label(item.label)}
              </Link>
            )
          )}

          {[
            { text: 'About Us', href: '/about' },
            { text: 'Hotlines', href: '/hotlines' },
            { text: 'Contribute', href: '/contribute' },
            { text: 'Search', href: '/search' },
          ].map(({ text, href }) => (
            <Link
              key={href}
              to={href}
              className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
            >
              {label(text)}
            </Link>
          ))}
          {languageSelect && (
            <div className="px-4 py-3 border-t border-gray-200">
              {languageSelect}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
