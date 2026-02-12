import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function UpdateItem() {
  const { id } = useParams(); // Get ID from URL
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  //fetch existing data
  useEffect(()=>{
    axios.get(`http://localhost:8080/supermarket/items/${id}`)
    .then((res)=>{
      setName(res.data.name);
      setPrice(res.data.price);
      setQuantity(res.data.quantity);
    })
    .catch((err)=> console.error(err));
  },[])
  
  function handleUpdate(e) {
    e.preventDefault();

      const updatedItem = {
      name: name,
      price: parseFloat(price),
      quantity: parseInt(quantity)
    };

     axios.put(`http://localhost:8080/supermarket/items/${id}`, updatedItem)
      .then((res) => {
        alert("Item updated successfully!");
        navigate("/item"); // go back to list
      })
      .catch((err) => {
        console.error(err);
        alert("Error updating item");
      });
  };

  return (
    <div className="container">
      <h2>Update Item</h2>

      <p>Item ID: {id}</p>

      <form onSubmit={handleUpdate}>
        <input
          type="text"
          placeholder="New name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="number"
          placeholder="New price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="number"
          placeholder="New quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />
        <br /><br />


        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default UpdateItem;
