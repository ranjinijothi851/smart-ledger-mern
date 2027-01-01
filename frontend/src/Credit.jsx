import { useEffect, useState } from "react";

export default function Credit() {
  const [list, setList] = useState([]);
  const [info, setInfo] = useState("Loading..."); // shows what happened

  const load = () => fetch("/credits", { cache: "no-store" })
    .then(r => r.text())
    .then(text => {
      setInfo("Server sent: " + text.slice(0, 200));
      setList(JSON.parse(text));
    })
    .catch(err => setInfo(i => i + " | Error: " + err.message));

  useEffect(() => { load(); }, []);

  async function pay(customer) {
    const amount = prompt("Amount paid by " + customer);
    if (!amount) return;
    const res = await fetch("/credits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customer, amount: Number(amount) }),
    });
    if (!res.ok) alert((await res.json()).message);
    load();
  }

  return (
    <main>
      <h1>Credit Ledger</h1>
     
      <table>
        <thead><tr><th>Customer</th><th>Balance (₹)</th><th></th></tr></thead>
        <tbody>
          {list.map(c => (
            <tr key={c.customer}>
              <td>{c.customer}</td><td>{c.amount}</td>
              <td>{c.amount > 0 && <button onClick={() => pay(c.customer)}>Receive</button>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}