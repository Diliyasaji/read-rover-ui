// import { describe, it, expect } from "vitest";
// import { MemoryRouter } from "react-router-dom";
// import { render, screen } from "@testing-library/react";
// import App from "../src/App";

// describe("App routes", () => {
//   it("shows Catalog by default (/)", () => {
//     render(
//       <MemoryRouter initialEntries={["/"]}>
//         <App />
//       </MemoryRouter>
//     );
//     expect(screen.getByRole("heading", { name: /catalog/i })).toBeTruthy();
//   });

//   it("shows Reservations page", () => {
//     render(
//       <MemoryRouter initialEntries={["/reservation"]}>
//         <App />
//       </MemoryRouter>
//     );
//     expect(screen.getByRole("heading", { name: /reservations/i })).toBeTruthy();
//   });

//   it("shows error page for unknown routes", () => {
//     render(
//       <MemoryRouter initialEntries={["/does-not-exist"]}>
        
//         <App />
//       </MemoryRouter>
//     );
//     expect(screen.getByText(/something went wrong/i)).toBeTruthy();
//   });
// });
