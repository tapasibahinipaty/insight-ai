
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import CustomerTable from "./CustomerTable";
import { createClient } from "../lib/supabase-browser";

vi.mock("../lib/supabase-browser", () => ({
  createClient: vi.fn(),
}));

describe("CustomerTable", () => {
  it("displays customers fetched from Supabase", async () => {
    const mockCustomers = [
      {
        id: "1",
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
        status: "Active",
        created_at: "2026-12-18T00:00:00.000Z",
      },
    ];

    const mockOrder = vi.fn().mockResolvedValue({
      data: mockCustomers,
      error: null,
    });

    const mockSelect = vi.fn(() => ({
      order: mockOrder,
    }));

    const mockFrom = vi.fn(() => ({
      select: mockSelect,
    }));

    vi.mocked(createClient).mockReturnValue({
      from: mockFrom,
    } as unknown as ReturnType<typeof createClient>);

    render(<CustomerTable />);

    expect(screen.getByText("Loading customers...")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("Rahul Sharma")).toBeInTheDocument();
    });

    expect(screen.getByText("rahul@gmail.com")).toBeInTheDocument();
  });

  it("filters customers when searching by name", async () => {
    const mockCustomers = [
      {
        id: "1",
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
        status: "Active",
        created_at: "2026-12-18T00:00:00.000Z",
      },
      {
        id: "2",
        name: "Priya Das",
        email: "priya@gmail.com",
        status: "Inactive",
        created_at: "2026-12-18T00:00:00.000Z",
      },
    ];

    const mockOrder = vi.fn().mockResolvedValue({
      data: mockCustomers,
      error: null,
    });

    const mockSelect = vi.fn(() => ({
      order: mockOrder,
    }));

    const mockFrom = vi.fn(() => ({
      select: mockSelect,
    }));

    vi.mocked(createClient).mockReturnValue({
      from: mockFrom,
    } as unknown as ReturnType<typeof createClient>);

    render(<CustomerTable />);

    await screen.findByText("Rahul Sharma");

    const searchInput = screen.getByPlaceholderText(
      "Search by name or email..."
    );

    fireEvent.change(searchInput, {
      target: { value: "Priya" },
    });

    expect(screen.getByText("Priya Das")).toBeInTheDocument();
    expect(screen.queryByText("Rahul Sharma")).not.toBeInTheDocument();
  });


  it("displays an error message when Supabase fails", async () => {
  const mockOrder = vi.fn().mockResolvedValue({
    data: null,
    error: { message: "Database error" },
  });

  const mockSelect = vi.fn(() => ({
    order: mockOrder,
  }));

  const mockFrom = vi.fn(() => ({
    select: mockSelect,
  }));

  vi.mocked(createClient).mockReturnValue({
    from: mockFrom,
  } as unknown as ReturnType<typeof createClient>);

  render(<CustomerTable />);

  expect(
    await screen.findByText(
      "Unable to load customers. Please try again."
    )
  ).toBeInTheDocument();
});


it("displays an empty message when there are no customers", async () => {
  const mockOrder = vi.fn().mockResolvedValue({
    data: [],
    error: null,
  });

  const mockSelect = vi.fn(() => ({
    order: mockOrder,
  }));

  const mockFrom = vi.fn(() => ({
    select: mockSelect,
  }));

  vi.mocked(createClient).mockReturnValue({
    from: mockFrom,
  } as unknown as ReturnType<typeof createClient>);

  render(<CustomerTable />);

  expect(
    await screen.findByText("No customers found.")
  ).toBeInTheDocument();
});

});
