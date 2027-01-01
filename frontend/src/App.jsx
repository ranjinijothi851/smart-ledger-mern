import { useState } from "react";
import Billing from "./Billing";
import Stock from "./Stock";

export default function App() {
  const [page, setPage] = useState("billing");
  return (
    <>
      <nav>
        <button onClick={() => setPage("billing")}>Billing</button>
        <button onClick={() => setPage("stock")}>Stock</button>
      </nav>
      {page === "billing" ? <Billing /> : <Stock />}
    </>
  );
}