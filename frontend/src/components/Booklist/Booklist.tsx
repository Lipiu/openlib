import { useEffect, useState } from "react";
import type { Book } from "../../types/types";
import { useNavigate } from "react-router-dom";
import BookForm from "../BookForm/BookForm";
import './Booklist.css';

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
        <div className="page">
                <div className="toolbar">
                    <h1>Booklist</h1>
                    <button onClick={() => navigate('/')}>← Home</button>
                </div>
            
            <BookForm onBookCreated={fetchBooks}/>
            
            <ul className="book-list">
                {books.map((book, index) => (
                <li className="book" key={book.isbn}>
                    <span className="index">{String(index+1)}</span>
                    <span>
                        <span className="title">{book.title}</span>
                        <span className="author">Author: {book.author}</span>
                        <span className="isbn">ISBN: {book.isbn}</span>
                    </span>
                    <span className="year">{book.release_date.getFullYear()}</span>
                </li>
            ))}
            </ul>
        </div>
    );
}

export default Booklist;