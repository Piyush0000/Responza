'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface WalletContextType {
  address: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
  isConnected: boolean;
}

const WalletContext = createContext<WalletContextType>({
  address: null,
  connect: async () => {},
  disconnect: () => {},
  isConnected: false,
});

export const WalletProvider = ({ children }: { children: React.ReactNode }) => {
  const [address, setAddress] = useState<string | null>(null);

  const connect = async () => {
    if (typeof window !== 'undefined' && (window as any).ethereum) {
      try {
        const accounts = await (window as any).ethereum.request({ method: 'eth_requestAccounts' });
        if (accounts.length > 0) {
          setAddress(accounts[0]);
          localStorage.setItem('swipeq_wallet', accounts[0]);
        }
      } catch (err) {
        console.error('Connection failed', err);
      }
    } else {
      alert('MetaMask not found. Please install it to use Web3 features.');
    }
  };

  const disconnect = () => {
    setAddress(null);
    localStorage.removeItem('swipeq_wallet');
  };

  useEffect(() => {
    const saved = localStorage.getItem('swipeq_wallet');
    if (saved) setAddress(saved);

    if (typeof window !== 'undefined' && (window as any).ethereum) {
      (window as any).ethereum.on('accountsChanged', (accounts: string[]) => {
        if (accounts.length > 0) {
          setAddress(accounts[0]);
          localStorage.setItem('swipeq_wallet', accounts[0]);
        } else {
          disconnect();
        }
      });
    }
  }, []);

  return (
    <WalletContext.Provider value={{ address, connect, disconnect, isConnected: !!address }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => useContext(WalletContext);
