import { useFeatureFlags } from "../featureFlags/useFeatureFlags";

export default function AdminPanel() {
  const { flags, toggleFlag } = useFeatureFlags();

  return (
    <div className="mt-6">
      <h3 className="text-lg font-medium mb-2">Painel de Controle de Flags</h3>
      {Object.entries(flags).map(([key, value]) => (
        <div key={key} className="flex items-center gap-2 mb-2">
          <label className="capitalize">{key}</label>
          <input
            type="checkbox"
            checked={value}
            onChange={() => toggleFlag(key as keyof typeof flags)}
          />
        </div>
      ))}
    </div>
  );
}