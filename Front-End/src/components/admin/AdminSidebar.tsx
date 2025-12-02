'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  FileText, 
  Mail, 
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Users,
  Settings,
  Languages,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

interface AdminSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

interface MenuItem {
  href: string;
  label: string;
  icon: any;
  submenu?: { href: string; label: string }[];
}

export function AdminSidebar({ isOpen, onToggle }: AdminSidebarProps) {
  const pathname = usePathname();
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const menuItems: MenuItem[] = [
    { 
      href: '/admin/dashboard', 
      label: 'Dashboard', 
      icon: LayoutDashboard 
    },
    { 
      href: '/admin/pages', 
      label: 'Pages', 
      icon: FileText,
      submenu: [
        { href: '/admin/pages', label: 'All Pages' },
        { href: '/admin/pages/create', label: 'Create Page' },
        { href: '/admin/pages/categories', label: 'Categories' },
      ]
    },
    { 
      href: '/admin/languages', 
      label: 'Languages', 
      icon: Languages,
      submenu: [
        { href: '/admin/languages', label: 'All Languages' },
        { href: '/admin/languages/create', label: 'Add Language' },
      ]
    },
    { 
      href: '/admin/elearning', 
      label: 'eLearning', 
      icon: GraduationCap,
      submenu: [
        { href: '/admin/elearning', label: 'All Courses' },
        { href: '/admin/elearning/create', label: 'Create Course' },
        { href: '/admin/elearning/lessons', label: 'Lessons' },
        { href: '/admin/elearning/students', label: 'Students' },
      ]
    },
    { 
      href: '/admin/enquiries', 
      label: 'Enquiries', 
      icon: Mail 
    },
    { 
      href: '/admin/users', 
      label: 'Users', 
      icon: Users,
      submenu: [
        { href: '/admin/users', label: 'All Users' },
        { href: '/admin/users/roles', label: 'Roles' },
        { href: '/admin/users/permissions', label: 'Permissions' },
      ]
    },
    { 
      href: '/admin/settings', 
      label: 'Settings', 
      icon: Settings 
    },
  ];

  const toggleSubmenu = (label: string) => {
    setOpenSubmenu(openSubmenu === label ? null : label);
  };

  const isActive = (href: string) => pathname === href;
  const isParentActive = (item: MenuItem) => {
    if (pathname === item.href) return true;
    if (item.submenu) {
      return item.submenu.some(sub => pathname === sub.href);
    }
    return false;
  };

  // Close sidebar on mobile when clicking a link
  const handleLinkClick = () => {
    if (isMobile && isOpen) {
      onToggle();
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'bg-gradient-to-b from-gray-900 to-gray-800 text-white transition-all duration-300 flex flex-col border-r border-gray-700 shadow-xl',
          'fixed md:relative inset-y-0 left-0 z-50',
          isMobile ? (isOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64') : (isOpen ? 'w-64' : 'w-20')
        )}
      >
        {/* Header */}
        <div className="p-4 flex items-center justify-between border-b border-gray-700 bg-gray-900/50">
          {(isOpen || !isMobile) && (
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <GraduationCap className="h-5 w-5" />
              </div>
              {isOpen && <h2 className="text-lg font-bold">Admin Panel</h2>}
            </div>
          )}
          <button
            onClick={onToggle}
            className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
            aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          >
            {isMobile && isOpen ? (
              <X size={20} />
            ) : isOpen ? (
              <ChevronLeft size={20} />
            ) : (
              <ChevronRight size={20} />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 overflow-y-auto">
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const hasSubmenu = item.submenu && item.submenu.length > 0;
              const isSubmenuOpen = openSubmenu === item.label;
              const parentActive = isParentActive(item);

              return (
                <li key={item.href}>
                  {/* Main Menu Item */}
                  <div>
                    {hasSubmenu ? (
                      <button
                        onClick={() => (isOpen || isMobile) && toggleSubmenu(item.label)}
                        className={cn(
                          'w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all group',
                          parentActive
                            ? 'bg-primary text-white shadow-lg'
                            : 'hover:bg-gray-700 text-gray-300 hover:text-white'
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <Icon size={20} className={cn(
                            'flex-shrink-0',
                            parentActive && 'drop-shadow-lg'
                          )} />
                          {(isOpen || isMobile) && <span className="font-medium">{item.label}</span>}
                        </div>
                        {(isOpen || isMobile) && hasSubmenu && (
                          <ChevronDown 
                            size={16} 
                            className={cn(
                              'transition-transform',
                              isSubmenuOpen && 'rotate-180'
                            )}
                          />
                        )}
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={handleLinkClick}
                        className={cn(
                          'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group',
                          isActive(item.href)
                            ? 'bg-primary text-white shadow-lg'
                            : 'hover:bg-gray-700 text-gray-300 hover:text-white'
                        )}
                      >
                        <Icon size={20} className={cn(
                          'flex-shrink-0',
                          isActive(item.href) && 'drop-shadow-lg'
                        )} />
                        {(isOpen || isMobile) && <span className="font-medium">{item.label}</span>}
                      </Link>
                    )}
                  </div>

                  {/* Submenu */}
                  {hasSubmenu && (isOpen || isMobile) && isSubmenuOpen && (
                    <ul className="mt-1 ml-4 space-y-1 border-l-2 border-gray-700 pl-4 animate-in slide-in-from-top-2">
                      {item.submenu!.map((subItem) => (
                        <li key={subItem.href}>
                          <Link
                            href={subItem.href}
                            onClick={handleLinkClick}
                            className={cn(
                              'block px-3 py-2 rounded-lg text-sm transition-all',
                              isActive(subItem.href)
                                ? 'bg-primary/20 text-primary font-medium border-l-2 border-primary'
                                : 'text-gray-400 hover:text-white hover:bg-gray-700'
                            )}
                          >
                            {subItem.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        {(isOpen || isMobile) && (
          <div className="p-4 border-t border-gray-700 bg-gray-900/50">
            <div className="text-xs text-gray-400 text-center">
              <p>LinguaLearn Admin</p>
              <p className="mt-1">v1.0.0</p>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
