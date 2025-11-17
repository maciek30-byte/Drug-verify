import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { DrugsInteractions } from "./DrugsInteractions";
import * as useDetectedInteractionsModule from "../useDetectedInteractions";

vi.mock("../useDetectedInteractions");
vi.mock("../../../shared/ui/components/Spinner", () => ({
  Spinner: () => <div>Loading...</div>,
}));
vi.mock("../../../shared/ui/components/Alert", () => ({
  Alert: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="alert">{children}</div>
  ),
}));
vi.mock("../../../shared/ui/icons/icons", () => ({
  SafeIcon: () => <div data-testid="safe-icon">✓</div>,
}));
vi.mock("./InteractionWarning", () => ({
  InteractionWarning: ({ level, description }: { level: string; description: string }) => (
    <div data-testid="interaction-warning">
      {level}: {description}
    </div>
  ),
}));
vi.mock("../../../shared/ui/components/ErrorDisplay", () => ({
  ErrorDisplay: ({ error }: { error: Error }) => (
    <div data-testid="error-display">{error.message}</div>
  ),
}));

describe("DrugsInteractions", () => {
  const mockUseDetectedInteractions = vi.mocked(
    useDetectedInteractionsModule.useDetectedInteractions
  );

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should render nothing when basket is empty", () => {
    mockUseDetectedInteractions.mockReturnValue({
      detectedInteractions: [],
      isLoading: false,
      error: null,
      basketSize: 0,
    });

    const { container } = render(<DrugsInteractions />);
    expect(container.firstChild).toBeNull();
  });

  it("should show loading state", () => {
    mockUseDetectedInteractions.mockReturnValue({
      detectedInteractions: [],
      isLoading: true,
      error: null,
      basketSize: 2,
    });

    render(<DrugsInteractions />);
    expect(screen.getByText("Sprawdzamy Interakcje")).toBeInTheDocument();
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("should show error state", () => {
    const error = new Error("Failed to load");
    mockUseDetectedInteractions.mockReturnValue({
      detectedInteractions: [],
      isLoading: false,
      error,
      basketSize: 2,
    });

    render(<DrugsInteractions />);
    expect(screen.getByTestId("error-display")).toHaveTextContent(
      "Failed to load"
    );
  });

  it("should show safe message when no interactions", () => {
    mockUseDetectedInteractions.mockReturnValue({
      detectedInteractions: [],
      isLoading: false,
      error: null,
      basketSize: 2,
    });

    render(<DrugsInteractions />);
    expect(screen.getByText("✓ Brak interakcji")).toBeInTheDocument();
    expect(screen.getByTestId("safe-icon")).toBeInTheDocument();
  });

  it("should display interactions when detected", () => {
    mockUseDetectedInteractions.mockReturnValue({
      detectedInteractions: [
        {
          drugs_id: ["1", "2"],
          level: "wysoki",
          description: "Dangerous interaction",
        },
        {
          drugs_id: ["2", "3"],
          level: "średni",
          description: "Moderate interaction",
        },
      ],
      isLoading: false,
      error: null,
      basketSize: 3,
    });

    render(<DrugsInteractions />);
    const warnings = screen.getAllByTestId("interaction-warning");
    expect(warnings).toHaveLength(2);
    expect(warnings[0]).toHaveTextContent("wysoki: Dangerous interaction");
    expect(warnings[1]).toHaveTextContent("średni: Moderate interaction");
  });
});
