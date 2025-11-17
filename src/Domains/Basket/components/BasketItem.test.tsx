import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BasketItem } from "./BasketItem";

vi.mock("../../../shared/ui/components/Button", () => ({
  Button: ({
    onClick,
    icon,
  }: {
    onClick: () => void;
    icon: React.ReactNode;
  }) => (
    <button onClick={onClick} data-testid="remove-button">
      {icon}
    </button>
  ),
}));

vi.mock("../../../shared/ui/icons/icons", () => ({
  TrashIcon: () => <span data-testid="trash-icon">🗑</span>,
}));

describe("BasketItem", () => {
  it("should render drug name", () => {
    const mockOnRemove = vi.fn();

    render(<BasketItem id="1" name="Aspirin" onRemove={mockOnRemove} />);

    expect(screen.getByText("Aspirin")).toBeInTheDocument();
  });

  it("should call onRemove with drug id when button clicked", async () => {
    const user = userEvent.setup();
    const mockOnRemove = vi.fn();

    render(<BasketItem id="1" name="Aspirin" onRemove={mockOnRemove} />);

    const removeButton = screen.getByTestId("remove-button");
    await user.click(removeButton);

    expect(mockOnRemove).toHaveBeenCalledWith("1");
    expect(mockOnRemove).toHaveBeenCalledOnce();
  });

  it("should render trash icon", () => {
    const mockOnRemove = vi.fn();

    render(<BasketItem id="1" name="Aspirin" onRemove={mockOnRemove} />);

    expect(screen.getByTestId("trash-icon")).toBeInTheDocument();
  });

  it("should handle different drug IDs and names", async () => {
    const user = userEvent.setup();
    const mockOnRemove = vi.fn();

    render(<BasketItem id="123" name="Ibuprofen" onRemove={mockOnRemove} />);

    expect(screen.getByText("Ibuprofen")).toBeInTheDocument();

    const removeButton = screen.getByTestId("remove-button");
    await user.click(removeButton);

    expect(mockOnRemove).toHaveBeenCalledWith("123");
  });
});
