import { useEffect, useState } from "react";
import API from "../api/axios";

function MenuItems() {

  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);
  const [isTrending, setIsTrending] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const fetchCategories = async () => {
    try {
      const res = await API.get("/categories");
      setCategories(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchItems = async () => {
    try {
      const res = await API.get("/menu");
      setItems(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addItem = async () => {

    if (!name || !price || !category) {
      alert("Please fill all required fields");
      return;
    }

    try {

      const formData = new FormData();

      formData.append("name", name);
      formData.append("price", price);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("isTrending", isTrending);

      if (image) {
        formData.append("image", image);
      }

      await API.post("/menu", formData);

      resetForm();
      fetchItems();

    } catch (error) {
      console.log(error);
    }
  };

  const updateItem = async () => {

    try {

      const formData = new FormData();

      formData.append("name", name);
      formData.append("price", price);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("isTrending", isTrending);

      if (image) {
        formData.append("image", image);
      }

      await API.put(`/menu/${editingId}`, formData);

      resetForm();
      fetchItems();

    } catch (error) {
      console.log(error);
    }
  };

  const deleteItem = async (id) => {
    try {

      if (!window.confirm("Delete this item?")) return;

      await API.delete(`/menu/${id}`);

      fetchItems();

    } catch (error) {
      console.log(error);
    }
  };

  const toggleStock = async (item) => {
    try {

      await API.put(`/menu/${item._id}`, {
        isAvailable: !item.isAvailable
      });

      fetchItems();

    } catch (error) {
      console.log(error);
    }
  };

  const toggleTrending = async (item) => {
    try {

      await API.put(`/menu/${item._id}`, {
        isTrending: !item.isTrending
      });

      fetchItems();

    } catch (error) {
      console.log(error);
    }
  };

  const editItem = (item) => {

    setEditingId(item._id);

    setName(item.name);
    setPrice(item.price);
    setDescription(item.description || "");
    setCategory(item.category?._id || "");
    setIsTrending(item.isTrending || false);

  };

  const resetForm = () => {

    setEditingId(null);
    setName("");
    setPrice("");
    setDescription("");
    setCategory("");
    setImage(null);
    setIsTrending(false);

  };

  useEffect(() => {

    fetchItems();
    fetchCategories();

  }, []);

  return (
    <div style={{ padding: 20 }}>

      <h1>Menu Items</h1>

      <div style={{ marginBottom: 30 }}>

        <input
          placeholder="Item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >

          <option value="">Select Category</option>

          {categories.map((cat) => (

            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>

          ))}

        </select>

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <label style={{ marginLeft: 10 }}>
          <input
            type="checkbox"
            checked={isTrending}
            onChange={(e) => setIsTrending(e.target.checked)}
          />
          Trending 🔥
        </label>

        {editingId ? (

          <>
            <button onClick={updateItem}>
              Update Item
            </button>

            <button onClick={resetForm}>
              Cancel
            </button>
          </>

        ) : (

          <button onClick={addItem}>
            Add Item
          </button>

        )}

      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>

        {items.map((item) => (

          <li
            key={item._id}
            style={{
              border: "1px solid #ddd",
              padding: 15,
              marginBottom: 10
            }}
          >

            {item.image && (

              <img
                src={item.image}
                alt={item.name}
                width="80"
                style={{ marginRight: 10 }}
              />

            )}

            <strong>{item.name}</strong> — ₹{item.price}

            {item.category && (
              <> ({item.category.name}) </>
            )}

            <p>{item.description}</p>

            <p>
              Status:{" "}
              {item.isAvailable ? (
                <span style={{ color: "green" }}>Available</span>
              ) : (
                <span style={{ color: "red" }}>Out of Stock</span>
              )}
            </p>

            <p>
              Trending:{" "}
              {item.isTrending ? (
                <span style={{ color: "orange" }}>Yes 🔥</span>
              ) : (
                <span>No</span>
              )}
            </p>

            <button onClick={() => editItem(item)}>
              Edit
            </button>

            <button
              onClick={() => deleteItem(item._id)}
              style={{ marginLeft: 10 }}
            >
              Delete
            </button>

            <button
              onClick={() => toggleStock(item)}
              style={{ marginLeft: 10 }}
            >
              Toggle Stock
            </button>

            <button
              onClick={() => toggleTrending(item)}
              style={{ marginLeft: 10 }}
            >
              Toggle Trending
            </button>

          </li>

        ))}

      </ul>

    </div>
  );
}

export default MenuItems;