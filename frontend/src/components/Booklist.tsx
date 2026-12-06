import { useEffect, useState } from "react";
import type { Book } from "../types/types";
import { useNavigate } from "react-router-dom";
import AddBookForm from "./AddBookForm";

function Booklist(){
    let navigate = useNavigate();
    const [books, setBooks] = useState<Book[]>([]);

    const fetchBooks = async () => {
        const response = await fetch('http://localhost:3000/books');

        if(!response.ok){
            throw new Error('Failed to fetch books');
        }
        const data = await response.json();
        setBooks(data.filter((book: Book | null) => book !== null)
            .map((book:Book) => ({
                ...book,
                release_date: new Date(book.release_date),
            }))
        );
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    return (
        <div>
            <h1>Booklist</h1>
            <button onClick={() => navigate('/')}>Go to Homepage</button>
            <AddBookForm onBookCreated={fetchBooks}/>

            {books.map(book => (
                <p key={book.isbn}>
                    {book.title}: {book.author} - {book.release_date.getFullYear()} | ISBN: {book.isbn}
                </p>
            ))}
        </div>
    );
}

export default Booklist;