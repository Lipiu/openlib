import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Book } from "../../types/types";
import { useNavigate } from "react-router-dom";
import BookForm from "../BookForm/BookForm";
import './Booklist.css';

// [cover, darker spine colour]
const COVERS: [string, string][] = [
    ["#2f4858", "#1c2d38"],
    ["#8c2f39", "#5c1d25"],
    ["#3d5a40", "#273b29"],
    ["#5b3a6b", "#3b2447"],
    ["#1d6a96", "#124560"],
    ["#b5832a", "#7d5819"],
    ["#4a4e69", "#2f3248"],
    ["#2a7f7a", "#19524f"],
];
const HEIGHTS = [214, 220, 226];

// Same ISBN always gets the same look
function lookFor(isbn: string) {
    let hash = 0;
    for (const ch of String(isbn)) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
    const [cover, dark] = COVERS[hash % COVERS.length];
    return {
        cover,
        dark,
        variant: hash % 3,
        height: HEIGHTS[Math.floor(hash / 3) % HEIGHTS.length],
    };
}

function titleSize(title: string): string {
    if (title.length > 40) return " book-title-text--xlong";
    if (title.length > 20) return " book-title-text--long";
    return "";
}

function Booklist(){
    let navigate = useNavigate();
    const [books, setBooks] = useState<Book[]>([]);
    const [freshIsbns, setFreshIsbns] = useState<string[]>([]);
    const knownIsbns = useRef<Set<string> | null>(null);

    const fetchBooks = async () => {
        const response = await fetch('http://localhost:3000/books');

        if(!response.ok){
            throw new Error('Failed to fetch books');
        }
        const data = await response.json();
        const loaded: Book[] = data.filter((book: Book | null) => book !== null)
            .map((book:Book) => ({
                ...book,
                release_date: new Date(book.release_date),
            }));

        // Anything we haven't seen before (after the first load) is a new book
        if (knownIsbns.current) {
            const added = loaded
                .map((b) => b.isbn)
                .filter((isbn) => !knownIsbns.current!.has(isbn));
            if (added.length) setFreshIsbns(added);
        }
        knownIsbns.current = new Set(loaded.map((b) => b.isbn));
        setBooks(loaded);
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

            {books.length === 0 ? (
                <p className="empty">The shelf is empty. Add your first book above.</p>
            ) : (
                <ul className="book-list">
                    {books.map((book) => {
                        const { cover, dark, variant, height } = lookFor(book.isbn);
                        const style = {
                            "--h": `${height}px`,
                            "--cover": cover,
                            "--dark": dark,
                        } as CSSProperties;
                        const isNew = freshIsbns.includes(book.isbn);
                        return (
                            <li className="slot" key={book.isbn}>
                                <article
                                    className={`book book--v${variant}${isNew ? " book--new" : ""}`}
                                    style={style}
                                    tabIndex={0}
                                    aria-label={`${book.title} by ${book.author}, ${book.release_date.getFullYear()}`}
                                >
                                    <div className="book-front">
                                        <span className="book-title"><span className={`book-title-text${titleSize(book.title)}`}>{book.title}</span></span>
                                        <span className="book-rule" />
                                        <span className="book-author">{book.author}</span>
                                        <span className="book-year">{book.release_date.getFullYear()}</span>
                                    </div>
                                    <span className="book-isbn">{book.isbn}</span>
                                </article>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}

export default Booklist;