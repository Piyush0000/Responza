'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ClipboardList,
  PlusCircle,
  BarChart3,
  Gift,
  User,
  ChevronLeft,
  Sparkles,
  ShieldCheck,
} from '@/components/ui/icons';

import styles from './Sidebar.module.css';

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [surveyCount, setSurveyCount] = useState<number | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    async function fetchCount() {
      try {
        const res = await fetch('/api/surveys');
        const data = await res.json();
        setSurveyCount(data.length);
      } catch (error) {
        console.error('Failed to fetch survey count', error);
      }
    }
    fetchCount();
  }, [pathname]); // Refresh when navigating

  const navSections = [
    {
      label: 'Main',
      items: [
        { name: 'Dashboard', href: '/', icon: LayoutDashboard },
        { 
          name: 'Surveys', 
          href: '/surveys', 
          icon: ClipboardList, 
          badge: surveyCount !== null ? surveyCount.toString() : undefined 
        },
        { name: 'Create Survey', href: '/create', icon: PlusCircle },
        { name: 'Responses', href: '/responses', icon: BarChart3 },
      ],
    },

    {
      label: 'Insights',
      items: [
        { name: 'Analytics', href: '/analytics', icon: BarChart3 },
        { name: 'Rewards', href: '/rewards', icon: Gift, badge: '0' },
      ],
    },
    {
      label: 'Trust & Safety',
      items: [
        { name: 'Verify Company', href: '/verify', icon: ShieldCheck },
      ],
    },

    {
      label: 'Account',
      items: [
        { name: 'Profile', href: '/profile', icon: User },
      ],
    },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <aside
      className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}
      id="sidebar"
    >
      <div className={styles.logoArea}>
        <div className={styles.logoIcon}>
          <Sparkles size={18} />
        </div>
        <span className={styles.logoText}>Responza</span>
      </div>

      <nav className={styles.nav}>
        {navSections.map((section) => (
          <div key={section.label}>
            <div className={styles.sectionLabel}>{section.label}</div>
            {section.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navItem} ${isActive(item.href) ? styles.active : ''}`}
                id={`nav-${item.name.toLowerCase().replace(/\s/g, '-')}`}
              >
                <span className={styles.navIcon}>
                  <item.icon size={20} />
                </span>
                <span className={styles.navLabel}>{item.name}</span>
                {item.badge && item.badge !== '0' && (
                  <span className={styles.badge}>{item.badge}</span>
                )}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      <div className={styles.footer}>
        <button
          className={styles.collapseBtn}
          onClick={() => setCollapsed(!collapsed)}
          id="sidebar-collapse-btn"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <ChevronLeft size={18} className={styles.collapseIcon} />
          <span className={styles.collapseLabel}>Collapse</span>
        </button>
      </div>
    </aside>
  );
}

