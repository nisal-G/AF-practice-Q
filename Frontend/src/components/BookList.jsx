import { useBooks } from "../context/BookContext";
import BookCard from "./BookCard";

const BookList = () => {
    const {books} = useBooks();

    return(
        <div>
            <h2>Book List</h2>
            {books.length == 0? (
                <p>No books yet</p>
            ) : (
                books.map((book) => <BookCard key = {book._id} book={book}/>)
            )}
        </div>
    );
};

export default BookList;