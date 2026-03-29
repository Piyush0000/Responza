'use client';

import { Search, Bell, Wallet, Menu } from '@/components/ui/icons';
import { useWallet } from '@/context/WalletContext';
import styles from './Navbar.module.css';

interface NavbarProps {
  title?: string;
}

export default function Navbar({ title = 'Dashboard' }: NavbarProps) {
  const { address, connect, isConnected } = useWallet();

  const truncate = (str: string) => {
    if (!str) return '';
    return str.slice(0, 6) + '...' + str.slice(-4);
  };


  return (
    <header className={styles.navbar} id="navbar">
      <div className={styles.left}>
        <button className={styles.menuBtn} id="mobile-menu-btn" aria-label="Menu">
          <Menu size={20} />
        </button>
        <h1 className={styles.pageTitle}>{title}</h1>
      </div>

      <div className={styles.searchBox} id="search-box">
        <Search size={16} className={styles.searchIcon} />
        <input
          type="text"
          placeholder="Search surveys, analytics..."
          className={styles.searchInput}
          id="search-input"
        />
        <kbd className={styles.searchKbd}>⌘K</kbd>
      </div>

      <div className={styles.right}>
        <button className={styles.iconBtn} id="notifications-btn" aria-label="Notifications">
          <Bell size={18} />
          {/* Only show dot if there are real notifications */}
        </button>

        <button 
          className={`${styles.walletBtn} ${isConnected ? styles.connected : ''}`} 
          id="wallet-btn"
          onClick={() => !isConnected && connect()}
        >
          <span className={styles.walletDot} />
          <span>{isConnected ? truncate(address!) : 'Connect Wallet'}</span>
          <Wallet size={16} />
        </button>


        <div className={styles.divider} />

        <div className={styles.avatar} id="user-avatar" title="John Doe">
          JD
        </div>
      </div>
    </header>
  );
}

