import { useBooks } from "../context/BookContext";

const BookCard = ({ book }) => {
    const { updateBook, deleteBook } = useBooks();

    const handleUpdate = () => {
        updateBook(book._id, {
            ...book,
        });
    };

    const handleDelete = () => {
        deleteBook(book._id);
    };

    return (
        <div style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "12px",
            margin: "10px 0",
            width: "300px",
        }}>
            <h3>{book.title}</h3>
            <p><strong>Author:</strong> {book.author}</p>
            <p><strong>Price:</strong> Rs. {book.price}</p>
            <p><strong>Genre:</strong> {book.genre}</p>
            <p><strong>Stock:</strong> {book.inStock ? "✅ Available" : "❌ Out of stock"}</p>
            <button onClick={handleUpdate}>Update Price</button>
            <button onClick={handleDelete} style={{ marginLeft: "8px" }}>Delete</button>
        </div>
    );
};

export default BookCard;