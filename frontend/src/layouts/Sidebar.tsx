import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { LogOut, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react';
import { useAuthStore } from '../features/auth/authStore';
import { getMenuKeysForRole, MENU_ITEMS } from '../config/roleMenu';
import { ROLE_DASHBOARD_PATHS } from '../config/permissions';
import { cn } from '../utils/cn';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const navigate = useNavigate();
  const { activeRole, logout } = useAuthStore();
  const [collapsed, setCollapsed] = useState(false);
  const menuKeys = getMenuKeysForRole(activeRole);

  const dashboardPath = activeRole
    ? ROLE_DASHBOARD_PATHS[activeRole]
    : '/';

  const handleLogout = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-primary/50 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex flex-col bg-primary text-background transition-all duration-200 lg:static lg:my-3 lg:ml-3 lg:h-[calc(100vh-1.5rem)] lg:shrink-0 lg:translate-x-0 lg:shadow-xl lg:shadow-primary/15',
          collapsed ? 'w-14 lg:rounded-full' : 'w-60 lg:rounded-3xl',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Header */}
        {collapsed ? (
          <div className="flex flex-col items-center gap-2 px-1.5 pb-2 pt-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/40 text-background">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <circle cx="9" cy="9" r="3" />
                <circle cx="16.5" cy="11.5" r="2.2" />
                <circle cx="11.5" cy="16.5" r="2.2" />
              </svg>
            </div>
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              className="hidden h-9 w-9 items-center justify-center rounded-full bg-secondary/25 text-background/80 transition-colors hover:bg-secondary/40 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary lg:flex"
              aria-label="Expand sidebar"
              title="Expand sidebar"
            >
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between px-4 pb-4 pt-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary/40 text-background">
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <circle cx="9" cy="9" r="3" />
                  <circle cx="16.5" cy="11.5" r="2.2" />
                  <circle cx="11.5" cy="16.5" r="2.2" />
                </svg>
              </div>
              <span className="text-base font-semibold tracking-tight text-background">
                FillCarts
              </span>
            </div>

            <button
              type="button"
              onClick={() => setCollapsed(true)}
              className="hidden rounded-lg p-1.5 text-background/75 transition-colors hover:bg-secondary/25 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary lg:flex"
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
            >
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onCloseMobile}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-background/75 hover:bg-secondary/25 hover:text-background lg:hidden"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Navigation */}
        <nav
          className={cn(
            'flex-1 overflow-y-auto py-2',
            collapsed ? 'space-y-1.5 px-1.5' : 'space-y-1 px-3'
          )}
        >
          {menuKeys.map((key) => {
            const item = MENU_ITEMS[key];
            const to = key === 'dashboard' ? dashboardPath : item.path;
            const IconComponent =
              (Icons[item.iconName as keyof typeof Icons] as React.ComponentType<{
                className?: string;
              }>) || Icons.Circle;

            return (
              <NavLink
                key={key}
                to={to}
                onClick={onCloseMobile}
                title={collapsed ? item.label : undefined}
                aria-label={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  cn(
                    'flex items-center transition-colors',
                    collapsed
                      ? 'mx-auto h-9 w-9 justify-center rounded-full'
                      : 'gap-3 rounded-2xl px-4 py-2.5 text-sm font-medium',
                    isActive
                      ? 'bg-background text-primary shadow-sm'
                      : collapsed
                        ? 'bg-secondary/25 text-background/80 hover:bg-secondary/40 hover:text-background'
                        : 'text-background/80 hover:bg-secondary/20 hover:text-background'
                  )
                }
              >
                <IconComponent className="h-4 w-4 shrink-0" aria-hidden="true" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Logout */}
        <div
          className={cn(
            'border-t border-secondary/30',
            collapsed ? 'px-1.5 py-3' : 'px-3 py-3'
          )}
        >
          <button
            type="button"
            onClick={handleLogout}
            title={collapsed ? 'Logout' : undefined}
            aria-label={collapsed ? 'Logout' : undefined}
            className={cn(
              'flex items-center transition-colors',
              collapsed
                ? 'mx-auto h-9 w-9 justify-center rounded-full bg-secondary/25 text-background/80 hover:bg-secondary/40 hover:text-background'
                : 'w-full gap-3 rounded-2xl px-4 py-2.5 text-sm font-medium text-background/80 hover:bg-secondary/20 hover:text-background'
            )}
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
};
