import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAccount } from 'wagmi';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const { address, isConnected } = useAccount();
  const [ecoBalance, setEcoBalance] = useState(0);
  const [reputationScore, setReputationScore] = useState(0);
  const [recycleEvents, setRecycleEvents] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [totalImpact, setTotalImpact] = useState({
    itemsRecycled: 0,
    co2Saved: 0,
    treesPlanted: 0
  });

  // Initialize user data when wallet connects
  useEffect(() => {
    if (isConnected && address) {
      // Load user data from localStorage or API
      const savedData = localStorage.getItem(`greenloop_${address}`);
      if (savedData) {
        const data = JSON.parse(savedData);
        setEcoBalance(data.ecoBalance || 0);
        setReputationScore(data.reputationScore || 0);
        setRecycleEvents(data.recycleEvents || []);
        setAchievements(data.achievements || []);
        setTotalImpact(data.totalImpact || { itemsRecycled: 0, co2Saved: 0, treesPlanted: 0 });
      }
    }
  }, [isConnected, address]);

  // Save data to localStorage when it changes
  useEffect(() => {
    if (isConnected && address) {
      const data = {
        ecoBalance,
        reputationScore,
        recycleEvents,
        achievements,
        totalImpact
      };
      localStorage.setItem(`greenloop_${address}`, JSON.stringify(data));
    }
  }, [isConnected, address, ecoBalance, reputationScore, recycleEvents, achievements, totalImpact]);

  const addRecycleEvent = (event) => {
    const newEvent = {
      ...event,
      eventId: Date.now(),
      userId: address,
      scanTimestamp: new Date().toISOString(),
      verificationStatus: 'verified',
      tokenIssued: event.reward || 10
    };

    setRecycleEvents(prev => [newEvent, ...prev]);
    setEcoBalance(prev => prev + newEvent.tokenIssued);
    setReputationScore(prev => prev + 5);
    
    // Update total impact
    setTotalImpact(prev => ({
      itemsRecycled: prev.itemsRecycled + 1,
      co2Saved: prev.co2Saved + (event.co2Impact || 0.5),
      treesPlanted: Math.floor((prev.itemsRecycled + 1) / 10)
    }));

    // Check for achievements
    checkAchievements(recycleEvents.length + 1);
  };

  const checkAchievements = (totalRecycled) => {
    const newAchievements = [];
    
    if (totalRecycled === 1) {
      newAchievements.push({
        id: 'first_recycle',
        name: 'First Steps',
        description: 'Recycled your first item!',
        badgeUrl: '🌱',
        earnedAt: new Date().toISOString()
      });
    }
    
    if (totalRecycled === 10) {
      newAchievements.push({
        id: 'eco_warrior',
        name: 'Eco Warrior',
        description: 'Recycled 10 items!',
        badgeUrl: '🌿',
        earnedAt: new Date().toISOString()
      });
    }
    
    if (totalRecycled === 50) {
      newAchievements.push({
        id: 'green_champion',
        name: 'Green Champion',
        description: 'Recycled 50 items!',
        badgeUrl: '🏆',
        earnedAt: new Date().toISOString()
      });
    }

    if (newAchievements.length > 0) {
      setAchievements(prev => [...prev, ...newAchievements]);
    }
  };

  const spendTokens = (amount) => {
    if (ecoBalance >= amount) {
      setEcoBalance(prev => prev - amount);
      return true;
    }
    return false;
  };

  const value = {
    ecoBalance,
    reputationScore,
    recycleEvents,
    achievements,
    totalImpact,
    addRecycleEvent,
    spendTokens,
    isConnected,
    address
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};