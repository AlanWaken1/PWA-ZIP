import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { LayoutDashboard, Package, AlertTriangle, BarChart3, Users, Settings, HelpCircle, LogOut, Activity } from 'lucide-react';
import { Badge } from './ui/badge';
import { useAuth } from '../contexts/AuthContext';

interface HospitalSidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function HospitalSidebar({ currentPage, onPageChange }: HospitalSidebarProps) {
  const { signOut } = useAuth();
  const sidebarRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sidebarRef.current,
        { x: -100, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      );

      gsap.fromTo(
        menuItemsRef.current.filter(item => item !== null),
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          delay: 0.3,
        }
      );
    }, sidebarRef);

    return () => ctx.revert();
  }, []);

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'inventario', icon: Package, label: 'Inventario' },
    { id: 'analiticas', icon: Activity, label: 'Analíticas' },
    { id: 'alertas', icon: AlertTriangle, label: 'Alertas', badge: '12' },
    { id: 'reportes', icon: BarChart3, label: 'Reportes' },
    { id: 'personal', icon: Users, label: 'Personal' },
  ];

  const generalItems = [
    { id: 'configuracion', icon: Settings, label: 'Configuración' },
    { id: 'ayuda', icon: HelpCircle, label: 'Ayuda' },
    { id: 'logout', icon: LogOut, label: 'Cerrar Sesión' },
  ];

  return (
    <aside 
      ref={sidebarRef}
      className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-screen flex flex-col transition-colors duration-300"
    >
      <div className="p-6 pb-0">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-600 to-emerald-700 flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-medium text-gray-900 dark:text-gray-100">MediStock</span>
        </div>
      </div>

      {/* Scrollable Menu Section */}
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-4 uppercase tracking-wider">Menú Principal</p>
        <nav className="space-y-1">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <a
                key={item.id}
                ref={(el) => (menuItemsRef.current[index] = el)}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onPageChange(item.id);
                }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white border-l-4 border-emerald-800 hover:shadow-lg hover:shadow-emerald-500/30'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
                onMouseEnter={(e) => {
                  if (!isActive) gsap.to(e.currentTarget, { x: 4, duration: 0.2 });
                }}
                onMouseLeave={(e) => {
                  if (!isActive) gsap.to(e.currentTarget, { x: 0, duration: 0.2 });
                }}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {item.badge && (
                  <Badge variant="secondary" className="ml-auto bg-red-600 text-white hover:bg-red-600">
                    {item.badge}
                  </Badge>
                )}
              </a>
            );
          })}
        </nav>

        {/* General Section */}
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-4 mt-8 uppercase tracking-wider">General</p>
        <nav className="space-y-1">
          {generalItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <a
                key={item.id}
                ref={(el) => (menuItemsRef.current[menuItems.length + index] = el)}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (item.id === 'logout') {
                    signOut();
                  } else {
                    onPageChange(item.id);
                  }
                }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white'
                    : item.id === 'logout'
                    ? 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
                onMouseEnter={(e) => {
                  if (!isActive) gsap.to(e.currentTarget, { x: 4, duration: 0.2 });
                }}
                onMouseLeave={(e) => {
                  if (!isActive) gsap.to(e.currentTarget, { x: 0, duration: 0.2 });
                }}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
