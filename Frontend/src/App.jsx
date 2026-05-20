import AddBook from "./components/AddBook";
import BookList from "./components/BookList";

function App() {
    return (
        <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
            <h1>📚 BookHive — Bookstore Management</h1>
            <AddBook />
            <BookList />
        </div>
    );
}

export default App;