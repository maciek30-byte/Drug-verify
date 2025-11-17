import { Alert } from "../../../shared/ui/components/Alert.tsx";

interface InteractionWarningProps {
  level: "wysoki" | "średni";
  description: string;
}

export const InteractionWarning = ({
  level,
  description,
}: InteractionWarningProps) => {
  return (
    <Alert level={level}>
      <div>
        <div className="font-semibold mb-1">
          Interakcja {level === "wysoki" ? "⚠️ Wysoka" : "⚡ Średnia"}
        </div>
        <div className="text-sm">{description}</div>
      </div>
    </Alert>
  );
};
