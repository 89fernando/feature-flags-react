import React, { useEffect } from "react";
import { FeatureFlagContext } from "./featureFlagsContext";

const defaultFlags = {
  newDashboard: false,
  betaChat: false,
};

// Estado de loading por flag — inicializado com false para todas
const defaultLoadingFlags = Object.keys(defaultFlags).reduce((acc, key) => {
    acc[key as keyof typeof defaultFlags] = false;
    return acc;
  }, {} as Record<keyof typeof defaultFlags, boolean>);
  

// Mock de API simulando resposta do backend
const fetchFlagsFromBackend = async (): Promise<typeof defaultFlags> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        newDashboard: true,
        betaChat: false,
      });
    }, 1000); // Simula delay da API
  });
};

export const FeatureFlagProvider = ({ children }: { children: React.ReactNode }) => {
    const [flags, setFlags] = React.useState(defaultFlags);
    const [loadingFlags, setLoadingFlags] = React.useState(defaultLoadingFlags);
    const [isInitialLoading, setIsInitialLoading] = React.useState(true);
  
    useEffect(() => {
      const loadFlags = async () => {
        const fetchedFlags = await fetchFlagsFromBackend();
        setFlags(fetchedFlags);
        setIsInitialLoading(false);
      };
  
      loadFlags();
    }, []);
  
    const toggleFlag = (key: keyof typeof defaultFlags) => {
      setLoadingFlags((prev) => ({ ...prev, [key]: true }));
  
      setTimeout(() => {
        setFlags((prev) => ({ ...prev, [key]: !prev[key] }));
        setLoadingFlags((prev) => ({ ...prev, [key]: false }));
      }, 3000);
    };
  
    return (
      <FeatureFlagContext.Provider
        value={{ flags, toggleFlag, loadingFlags, isInitialLoading }}
      >
        {children}
      </FeatureFlagContext.Provider>
    );
  };
  
