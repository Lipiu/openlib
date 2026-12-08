import { useState } from "react";
import type { AddBookFormProps } from "../../types/types";
import './BookForm.css';

function BookForm({onBookCreated}: AddBookFormProps) {
    const [isbn, setIsbn] = useState("");
    const [author, setAuthor] = useState("");
    const [title, setTitle] = useState("");
    const [releaseDate, setReleaseDate] = useState("");
    const [error, setError] = useState("");

    function setFieldToEmpty(){
        setIsbn("");
        setAuthor("");
        setTitle("");
        setReleaseDate("");
    }

    const addBook = async() =>{
        if(!title || !author || !isbn || !releaseDate) {
            setError("Please fill in all fields!");
            return;
        }
        setError("");
        
        try {
            const response = await fetch('http://localhost:3000/books', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ 
                    isbn, 
                    author, 
                    title, 
                    release_date: releaseDate 
                })
            });

            if(!response.ok){
                let message = "Request failed (" + response.status + ")";
                try{
                    const body = await response.json();
                    if(body && Array.isArray(body.message)) {
                        message = body.message.join(", ");
                    } else if(body && typeof body.message === "string") {
                        message = body.message;
                    }
                } catch(e) {
                    console.warn("Response had no JSON body", e);
                }
                setError(message);
                return;
            }
            setFieldToEmpty();
            onBookCreated();
        } catch {
            setError('Could not reach the server!');
        }
    };

   const deleteBook = async (): Promise<void> => {
        const isbnToDelete = window.prompt('Enter ISBN of the book you want to delete: ');
        if(!isbnToDelete || !isbnToDelete.trim()){
            return;
        }
        if(!window.confirm('Delete book with ISBN ' + isbn + '?')) {
            return;
        }
        setError('');

        try {
            const response = await fetch('http://localhost:3000/books/' + encodeURIComponent(isbnToDelete.trim()),
                { method: "DELETE" }
            );

            if(!response.ok){
                let message = "Delete failed (" + response.status + ")";
                try {
                    const body = await response.json();
                    if(body && typeof body.message === "string") {
                        message = body.message;
                    }
                } catch(e) {
                    console.warn("Response had no JSON body", e);
                }
                setError(message);
                return;
            }

            setFieldToEmpty();
            await onBookCreated();
        } catch(e) {
            setError("Could not reach the server!");
        }
    };

    return (
        <div className="add-form">
            {error && <p className="error">{error}</p>}

            <input
                className="full"
                type="text" 
                placeholder="Title*"
                value={title} onChange={e => setTitle(e.target.value)} 
            />

            <input
                type="text"
                placeholder="Author*"
                value={author} onChange={e => setAuthor(e.target.value)} 
            />

            <input
                type="text"
                placeholder="ISBN*"
                value={isbn} onChange={e => setIsbn(e.target.value)} 
            />

            <input
                className="full" type="date"
                value={releaseDate} onChange={e => setReleaseDate(e.target.value)} 
            />

            <div className="buttons">
                <button onClick={addBook}>+ Add book</button>
                <button onClick={deleteBook}>- Delete book</button>
            </div>
        </div>
    );
}

export default BookForm;