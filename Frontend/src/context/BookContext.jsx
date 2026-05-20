import { createContext, useContext, useEffect, useState } from "react";

const BookContext = createContext();


// Custom hook for easy access
export const useBooks = () => useContext(BookContext);

export const BookProvider = ({ children }) => {

    const [books, setbooks] = useState([]);

    const API_URI = "http://localhost:3000/api/books";


    // Read - Fetch all books on mount
    const fetchBooks = async () => {

        try{
            const res = await fetch(API_URI);
            const data = await res.json();
            setbooks(data);

        } catch (error) {
            console.error("Fetch error : ", error);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);


    //Create
    const addBook = async (newBook) => {
        const res = await fetch(API_URI, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(newBook),
        });
        const saved = await res.json();
        setbooks([...books, saved]);
    };

    //Update 
    const updateBook = async (id, updatedData) => {
        const res = await fetch(`${API_URI}/${id}` ,{
            method: "PUT",
            headers: { "Content-Type" : "application/json"},
            body: JSON.stringify(updatedData)
        });
        const updated = await res.json();
        setbooks(books.map((b) => (b._id === id? updated : b)));
    };

    //delete
    const deleteBook = async (id) => {
        await fetch(`${API_URI}/${id}`,
            {method : "DELETE"}
        );
        setbooks(books.filter((b) => b._id !== id));
    };

    return (
        <BookContext.Provider 
            value = {{books, fetchBooks, addBook, updateBook, deleteBook}}
        >

            {children}

        </BookContext.Provider>
    );

};