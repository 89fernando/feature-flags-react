import { useFeatureFlags } from "./featureFlags/useFeatureFlags";
import NewDashboard from "./components/NewDashboard";
import BetaChat from "./components/BetaChat";
import AdminPanel from "./components/AdminPanel";
import Skeleton from "./components/Skeleton";
import "./App.css";

export default function App() {
  const { flags, loadingFlags, isInitialLoading } = useFeatureFlags();

  const renderFeature = (
    flagKey: keyof typeof flags,
    Component: React.FC
  ) => {
    if (isInitialLoading || loadingFlags[flagKey]) {
      return (
        <div className="skeleton-wrapper" key={flagKey}>
          <Skeleton />
        </div>
      );
    }

    if (flags[flagKey]) {
      return <Component key={flagKey} />;
    }

    return (
      <p
        key={flagKey}
        className="flag-desativada flex items-center justify-center"
        style={{ height: 55}}
      >
        Flag desativada
      </p>
    
    );
  };

  return (
    <div className="app-container">
      <h1>App com Feature Flags</h1>

      <div className="features-list">
        {renderFeature("newDashboard", NewDashboard)}
        {renderFeature("betaChat", BetaChat)}
      </div>

      <div className="admin-panel">
        <AdminPanel />
      </div>
    </div>
  );
}
