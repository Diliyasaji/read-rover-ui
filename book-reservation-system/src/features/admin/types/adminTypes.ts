export interface AddBookDetails{
    bookTitle:string;
    bookDescription:string;
    coverImageUrl:File | null;
    bookAuthor:string;
    noOfCopies:number;
    isbn:string;
}