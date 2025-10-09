export interface AddBookDetails{
    bookTitle:string;
    bookDescription:string;
    coverImageUrl:File | string | null;
    bookAuthor:string;
    noOfCopies:number;
    isbnCode:string;
}