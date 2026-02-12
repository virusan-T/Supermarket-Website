import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/supermarket/items")
      .then(res => setItems(res.data))
      .catch(err => console.error(err));
  }, []);

  const totalValue = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container"> 
      <h2>Supermart Dashboard</h2>
      <p>Total Items: {items.length}</p>
      <p>Total Inventory Value: LKR {totalValue}</p>
      <Link to="/item"><button>View Items</button></Link>
      <Link to="/add"><button>Add New Item</button></Link>
    </div>
  );
}

export default Dashboard;
