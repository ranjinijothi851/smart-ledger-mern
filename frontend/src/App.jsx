import { useEffect, useState } from "react";

export default function App() {
  const [items, setItems] = useState([]); // stock list shown on the page
  const [form, setForm] = useState({ name: "", quantity: "", price: "" });

  // get items from the backend
  const load = () => fetch("/items").then(r => r.json()).then(setItems);
  useEffect(() => { load(); }, []); // run once when the page opens

  // send a new item to the backend
  async function addItem(e) {
    e.preventDefault();
    await fetch("/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ name: "", quantity: "", price: "" });
    load();
  }

  async function removeItem(id) {
    await fetch(`/items/${id}`, { method: "DELETE" });
    load();
  }

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <main>
      <h1>Smart Ledger - Stock</h1>
      <form onSubmit={addItem}>
        <input name="name" placeholder="Item name" value={form.name} onChange={change} required />
        <input name="quantity" type="number" min="0" step="any" placeholder="Quantity" value={form.quantity} onChange={change} required />
        <input name="price" type="number" min="0" step="any" placeholder="Price" value={form.price} onChange={change} required />
        <button>Add</button>
      </form>
      <table>
        <thead><tr><th>Item</th><th>Quantity</th><th>Price (₹)</th><th></th></tr></thead>
        <tbody>
          {items.map(i => (
            <tr key={i._id}>
              <td>{i.name}</td><td>{i.quantity}</td><td>{i.price}</td>
              <td><button onClick={() => removeItem(i._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}