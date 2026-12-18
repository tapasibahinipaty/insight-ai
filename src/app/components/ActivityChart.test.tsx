
import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import ActivityChart from "./ActivityChart";

// Mock Recharts because charts need browser dimensions.
vi.mock("recharts", () => ({
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  BarChart: ({ children, data }: { children: React.ReactNode; data: { day: string }[] }) => (
    <div>
      {data.map((item) => (
        <span key={item.day}>{item.day}</span>
      ))}
      {children}
    </div>
  ),
  Bar: () => <div />,
  XAxis: () => <div />,
  YAxis: () => <div />,
  CartesianGrid: () => <div />,
  Tooltip: () => <div />,
}));

describe("ActivityChart", () => {
  it("displays the chart heading and description", () => {
    render(<ActivityChart />);

    expect(screen.getByText("Weekly Activity")).toBeInTheDocument();
    expect(
      screen.getByText("User activity over the last 7 days")
    ).toBeInTheDocument();
  });

  it("displays all seven days of activity", () => {
    render(<ActivityChart />);

    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    days.forEach((day) => {
      expect(screen.getByText(day)).toBeInTheDocument();
    });
  });
});
