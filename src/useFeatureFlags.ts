import { useContext } from "react";
import { FeatureFlagContext } from "./featureFlags/featureFlagsContext";

export const useFeatureFlags = () => useContext(FeatureFlagContext);