import { useDetectedInteractions } from "../useDetectedInteractions.ts";
import { Spinner } from "../../../shared/ui/components/Spinner.tsx";
import { Alert } from "../../../shared/ui/components/Alert.tsx";
import { SafeIcon } from "../../../shared/ui/icons/icons.tsx";
import { InteractionWarning } from "./InteractionWarning.tsx";
import { ErrorDisplay } from "../../../shared/ui/components/ErrorDisplay.tsx";

export const DrugsInteractions = () => {
  const { detectedInteractions, isLoading, error, basketSize } =
    useDetectedInteractions();

  if (basketSize === 0) {
    return null;
  }

  if (error) {
    return (
      <ErrorDisplay
        error={error}
        onRetry={() => window.location.reload()}
      />
    );
  }

  if (isLoading) {
    return (
      <>
        <h2>Sprawdzamy Interakcje</h2>
        <Spinner />
      </>
    );
  }

  if (detectedInteractions.length === 0) {
    return (
      <Alert level="info">
        <div>
          <div className="font-semibold mb-1">✓ Brak interakcji</div>
          <div className="text-sm">
            Wybrane leki są bezpieczne do jednoczesnego stosowania
          </div>
        </div>
        <SafeIcon />
      </Alert>
    );
  }

  return (
    <div className="flex flex-col gap-3 my-4">
      {" "}
      {detectedInteractions.map((interaction) => (
        <InteractionWarning
          key={interaction.drugs_id.join("-")}
          level={interaction.level}
          description={interaction.description}
        />
      ))}
    </div>
  );
};
