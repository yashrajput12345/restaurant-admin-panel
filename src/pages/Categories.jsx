import { useEffect, useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");

  // fetch categories
  const fetchCategories = async () => {
    try {
      const res = await API.get("/categories");
      setCategories(res.data);
    } catch (error) {
      toast.error("Failed to load categories");
    }
  };

  // add category
  const addCategory = async () => {
    if (!name) return;

    try {
      await API.post("/categories", { name });

      toast.success("Category added");

      setName("");

      fetchCategories();
    } catch (error) {
      toast.error("Failed to add category");
    }
  };

  // delete category
  const deleteCategory = async (id) => {
    try {
      await API.delete(`/categories/${id}`);

      toast.success("Category deleted");

      fetchCategories();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div>

      <h1>Categories</h1>

      <div style={{ marginBottom: 20 }}>

        <input
          placeholder="Category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={addCategory}>Add</button>

      </div>

      <ul>

        {categories.map((cat) => (
          <li key={cat._id} style={{ marginBottom: 10 }}>

            {cat.name}

            <button
              style={{ marginLeft: 10 }}
              onClick={() => deleteCategory(cat._id)}
            >
              Delete
            </button>

          </li>
        ))}

      </ul>

    </div>
  );
}

export default Categories;