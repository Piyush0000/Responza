'use client';

import Sidebar from './Sidebar';
import Navbar from './Navbar';
import styles from './AppLayout.module.css';

interface AppLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export default function AppLayout({ children, title }: AppLayoutProps) {
  return (
    <div className={styles.wrapper}>
      {/* Dynamic Background Mesh */}
      <div className={styles.meshBg}>
        <div className={styles.meshBlob1} />
        <div className={styles.meshBlob2} />
        <div className={styles.meshBlob3} />
      </div>

      <Sidebar />
      <div className={styles.main}>
        <Navbar title={title} />
        <div className={styles.content}>
          <div className="animate-fade-up">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

