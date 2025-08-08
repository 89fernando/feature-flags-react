import { createContext } from "react";

const defaultFlags = {
  newDashboard: false,
  betaChat: false,
};

const defaultLoadingFlags = {
  newDashboard: false,
  betaChat: false,
};

type FeatureFlagContextType = {
    flags: typeof defaultFlags;
    loadingFlags: typeof defaultLoadingFlags;
    isInitialLoading: boolean;
    toggleFlag: (key: keyof typeof defaultFlags) => void;
  };
  
  export const FeatureFlagContext = createContext<FeatureFlagContextType>({
    flags: defaultFlags,
    loadingFlags: defaultLoadingFlags,
    isInitialLoading: true,
    toggleFlag: () => {}, 
  });
  