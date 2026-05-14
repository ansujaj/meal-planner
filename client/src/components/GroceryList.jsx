import { useState } from "react";

function getMonday(date = new Date()) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  return d.toISOString().slice(0, 10);
}

export default function GroceryList() {
  const [week, setWeek] = useState(getMonday());
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const fetchList = async () => {
    const res = await fetch(`/api/grocery-list/${week}`);
    if (res.ok) {
      const data = await res.json();
      setItems(data.items);
    } else {
      setItems([]);
    }
    setLoaded(true);
  };

  return (
    <div className="card">
      <h2>Grocery List</h2>
      <div className="grocery-controls">
        <input type="date" value={week} onChange={(e) => { setWeek(getMonday(e.target.value)); setLoaded(false); }} />
        <button className="btn-primary" onClick={fetchList}>Generate List</button>
      </div>

      {loaded && items.length === 0 && (
        <div className="empty-state">No meals planned for this week yet.</div>
      )}

      {items.length > 0 && (
        <ul className="grocery-items">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
