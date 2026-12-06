import { useEffect, useState } from "react";
import type { Book } from "../types/types";

function Homepage(){
    const [books, setBooks] = useState<Book[]>([]);

    useEffect(() => {
        fetch('http://localhost:3000/books')
            .then(response => response.json())
            .then(data => setBooks(
                data.map((book: Book) => ({
                    ...book,
                    release_date: new Date(book.release_date)
                }))
            ))
            .catch(error => console.error(error));
    }, []);

    return (
        <div>
            <h1>My books</h1>

            {books.map(book => (
                <p key={book.isbn}>
                    {book.title}: {book.author} - {book.release_date.getFullYear()} 
                </p>
            ))}
        </div>
    );
}

export default Homepage;