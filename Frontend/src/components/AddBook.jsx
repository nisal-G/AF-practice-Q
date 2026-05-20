import { useState } from "react";
import { useBooks } from "../context/BookContext";

const AddBook = () => {
    const { addBook } = useBooks();
    const [form, setForm] = useState({
        title: "",
        author: "",
        price: "",
        genre: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        // Basic validation
        if (!form.title || !form.author || !form.price || !form.genre) {
            alert("Please fill all fields");
            return;
        }
        addBook({ ...form, price: Number(form.price) });
        setForm({ title: "", author: "", price: "", genre: "" }); // reset
    };

    return (
        <div style={{ marginBottom: "20px" }}>
            <h2>➕ Add a New Book</h2>
            <input
                name="title"
                placeholder="Title"
                value={form.title}
                onChange={handleChange}
            />
            <input
                name="author"
                placeholder="Author"
                value={form.author}
                onChange={handleChange}
            />
            <input
                name="price"
                type="number"
                placeholder="Price"
                value={form.price}
                onChange={handleChange}
            />
            <input
                name="genre"
                placeholder="Genre"
                value={form.genre}
                onChange={handleChange}
            />
            <button onClick={handleSubmit}>Add Book</button>
        </div>
    );
};

export default AddBook;