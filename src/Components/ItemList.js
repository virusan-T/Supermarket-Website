import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";


function ListItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [soldItems, setSoldItems] = useState([]);  // To track sold items
  const [totalPrice, setTotalPrice] = useState(0);  // To track the total price of sold items
  const [quantitySold, setQuantitySold] = useState(1); // Quantity sold input
  const [showPanel, setShowPanel] = useState(false); // To control visibility of right panel

  // Fetch items from the backend
  const fetchItems = () => {
    axios.get("http://localhost:8080/supermarket/items")
      .then(res => setItems(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => { fetchItems(); }, []);

  // Handle delete item
  const handleDelete = (id) => {
    if (window.confirm("Delete this item?")) {
      axios.delete(`http://localhost:8080/supermarket/items/${id}`)
        .then(() => fetchItems())
        .catch(err => console.error(err));
    }
  };

  // Handle sell item
  const handleSell = (item) => {
    if (item.quantity >= quantitySold) {
      const updatedItem = { ...item, quantity: item.quantity - quantitySold };
      
      // Update the backend
      axios.put(`http://localhost:8080/supermarket/items/${item.id}`, updatedItem)
        .then(() => {
          // Update items list after sale
          fetchItems();

          // Add sold item to the soldItems list
          const soldItem = {
            name: item.name,
            price: item.price,
            quantitySold,
            totalPrice: item.price * quantitySold
          };

          // Add the sold item to the soldItems state
          setSoldItems(prevSoldItems => [
            ...prevSoldItems,
            soldItem
          ]);

          // Update the total price of all sold items
          setTotalPrice(prevTotal => prevTotal + soldItem.totalPrice);

          // Show the right panel when a sale happens
          setShowPanel(true);
        })
        .catch(err => console.error(err));
    } else {
      alert("Not enough stock to sell.");
    }
  };

  // Filter items based on search input
  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

// ... existing imports and functions remain the same ...

  return (
    <div className="container">
      <h2>Item List</h2>
      <input
        className="search-item"
        type="text"
        placeholder="Search items..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      
      <ul>
        {filteredItems.map(item => (
          <li key={item.id}>
            <div className="details">
              <div>{item.name}</div>
              <div className="item-info">
                LKR {item.price} • {item.quantity} in stock
              </div>
            </div>
            
            <div className="actions">
              <Link to={`/update/${item.id}`} className="edit-button">
                <button>Edit</button>
              </Link>
              <button onClick={() => handleDelete(item.id)} className="delete-button">Delete</button>
              <div className="sell-section">
                <input
                  type="number"
                  value={quantitySold}
                  onChange={(e) => setQuantitySold(Number(e.target.value))}
                  min="1"
                  max={item.quantity}
                  className="quantity-input"
                />
                <button onClick={() => handleSell(item)} className="sell-button">Sell</button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* --- RIGHT PANEL MODIFICATION --- */}
      {showPanel && (
        <div className="right-panel">
          {/* Close Button (Cross) */}
          <button className="close-panel" onClick={() => setShowPanel(false)}>
            &times;
          </button>

          <h3>Sold Items</h3>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {soldItems.map((soldItem, index) => (
                <tr key={index}>
                  <td>{soldItem.name}</td>
                  <td>{soldItem.quantitySold}</td>
                  <td>LKR {soldItem.price}</td>
                  <td>LKR {soldItem.totalPrice}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="total-sales">
            Total Sales: LKR {totalPrice}
          </div>
        </div>
      )}
    </div>
  );
}

export default ListItems;