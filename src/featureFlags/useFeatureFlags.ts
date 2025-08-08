import { useContext } from "react";
import { FeatureFlagContext } from "./featureFlagsContext";

export const useFeatureFlags = () => useContext(FeatureFlagContext);