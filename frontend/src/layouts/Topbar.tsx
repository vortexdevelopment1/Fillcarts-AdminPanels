import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Menu } from 'lucide-react';
import { useAuthStore } from '../features/auth/authStore';
import { ROLE_LABELS } from '../config/permissions';
import { Badge, Button } from '../components/ui';

interface TopbarProps {
  title: string;
  onOpenMobileMenu: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ title, onOpenMobileMenu }) => {
  const navigate = useNavigate();
  const { user, activeRole, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-neutral bg-card px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-secondary hover:bg-neutral lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-semibold text-primary sm:text-xl">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        {activeRole && <Badge variant="info">{ROLE_LABELS[activeRole]}</Badge>}

        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium text-primary">{user?.name}</p>
        </div>

        <Button variant="ghost" size="sm" onClick={handleLogout} title="Logout">
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  );
};
