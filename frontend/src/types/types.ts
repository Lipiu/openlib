export type Book = {
    isbn: string;
    title: string;
    author: string;
    release_date: Date;
}

export type AddBookFormProps = {
    onBookCreated: () => void;
}