import { useEffect, useState } from "react";

export default function Billing() {
  const [items, setItems] = useState([]); // stock from database
  const [lines, setLines] = useState([]); // items in this bill
  const [id, setId] = useState("");
  const [qty, setQty] = useState("");
  const [customer, setCustomer] = useState("");
  const [paid, setPaid] = useState("");

  const load = () => fetch("/items").then(r => r.json()).then(setItems);
  useEffect(() => { load(); }, []);

  const total = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);

  function addLine(e) {
    e.preventDefault();
    const item = items.find(i => i._id === id);
    setLines([...lines, { id, name: item.name, price: item.price, quantity: Number(qty) }]);
    setQty("");
  }

  async function saveBill() {
    const res = await fetch("/bills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customer, items: lines,
        paid: paid === "" ? undefined : Number(paid) }), // empty means fully paid
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message);
    alert("Saved. Still to pay: ₹" + data.due);
    setLines([]); setCustomer(""); setPaid(""); load();
  }

  return (
    <main>
      <h1>New Bill</h1>
      <form onSubmit={addLine}>
        <select value={id} onChange={e => setId(e.target.value)} required>
          <option value="">Choose item</option>
          {items.map(i => <option key={i._id} value={i._id}>{i.name} (₹{i.price})</option>)}
        </select>
        <input type="number" min="0.01" step="any" placeholder="Quantity" value={qty} onChange={e => setQty(e.target.value)} required />
        <button>Add</button>
      </form>
      <ul>
        {lines.map((l, n) => <li key={n}>{l.name}: {l.quantity} × ₹{l.price}</li>)}
      </ul>
      <h2>Total: ₹{total}</h2>
      <input placeholder="Customer (for credit)" value={customer} onChange={e => setCustomer(e.target.value)} />
      <input type="number" min="0" step="any" placeholder="Paid (empty = full)" value={paid} onChange={e => setPaid(e.target.value)} />
      <button onClick={saveBill} disabled={lines.length === 0}>Save bill</button>
    </main>
  );
}