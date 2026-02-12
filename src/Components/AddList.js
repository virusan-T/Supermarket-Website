import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddItem() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    //create item object
    const newItem = {
      name:name,
      price:parseFloat(price),
      quantity:parseInt(quantity)
    };

    axios.post("http://localhost:8080/supermarket/items",newItem)
    .then((res)=>{
      alert("Item add successfully!");
      navigate("/item")
    })
    .catch((err)=>{
      console.error(err);
      alert("Error adding item");
    })
  }

  return (
    <div className="container">
      <h2>Add Item</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="number"
          placeholder="Item price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="number"
          placeholder="Item quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />
        <br /><br />

        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddItem;
