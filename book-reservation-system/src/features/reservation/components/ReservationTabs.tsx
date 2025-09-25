import { useState } from "react";

type Tab = "Current" | "Due" | "Previous";

export default function ReservationTabs() {
  const [tab, setTab] = useState<Tab>("Current");

  const text: Record<Tab, string> = {
    Current: "RES-101, RES-102",
    Due: "RES-201 (due 2025-09-28), RES-202 (due 2025-09-30)",
    Previous: "RES-001 (returned), RES-002 (rejected)"
  };

  return (
    <div>
      <div>
        <button onClick={() => setTab("Current")}>Current</button>
        <button onClick={() => setTab("Due")}>Due</button>
        <button onClick={() => setTab("Previous")}>Previous</button>
      </div>

      <p style={{ marginTop: 12 }}>{text[tab]}</p>
    </div>
  );
}
