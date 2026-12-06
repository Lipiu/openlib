import { useState } from "react";
import type { AddBookFormProps } from "../types/types";

function AddBookForm({onBookCreated}: AddBookFormProps) {
    const [isbn, setIsbn] = useState("");
    const [author, setAuthor] = useState("");
    const [title, setTitle] = useState("");
    const [releaseDate, setReleaseDate] = useState("");
    const [error, setError] = useState("");

    const addBook = async() =>{
        if(!isbn || !author || !title || !releaseDate) {
            setError("Please fill in all fields!");
            return;
        }
        setError("");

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

        if(response.ok){
            setIsbn("");
            setAuthor("");
            setTitle("");
            setReleaseDate("");
        }
        onBookCreated();
    };

    return (
        <div>
            {error && <p style={{color: "red"}}>{error}</p>}
            <input 
                type="text" 
                placeholder="ISBN"
                value={isbn}
                onChange={e => setIsbn(e.target.value)}   
            />

            <input 
                type="text" 
                placeholder="Title"
                value={title}
                onChange={e => setTitle(e.target.value)}
            />

            <input 
                type="text" 
                placeholder="Author"
                value={author}
                onChange={e => setAuthor(e.target.value)}
            />

            <input 
                type="date"
                value={releaseDate}
                onChange={e => setReleaseDate(e.target.value)}
            />
            <button onClick={addBook}>Add Book</button>
        </div>
    )
}

export default AddBookForm;