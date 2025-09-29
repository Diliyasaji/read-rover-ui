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
      <div className="tab-buttons">
        <button className="btn" onClick={() => setTab("Current")}>Current</button>
        <button className="btn" onClick={() => setTab("Due")}>Due</button>
        <button className="btn" onClick={() => setTab("Previous")}>Previous</button>
      </div>

      <p className="mt-12">{text[tab]}</p>
    </div>
  );
}
