import { useState } from "react";
import Billing from "./Billing";
import Stock from "./Stock";
import Credit from "./Credit";

export default function App() {
  const [page, setPage] = useState("billing");
  return (
    <>
      <nav>
        <button onClick={() => setPage("billing")}>Billing</button>
        <button onClick={() => setPage("stock")}>Stock</button>
        <button onClick={() => setPage("credit")}>Credit</button>
      </nav>
      {page === "billing" && <Billing />}
      {page === "stock" && <Stock />}
      {page === "credit" && <Credit />}
    </>
  );
}