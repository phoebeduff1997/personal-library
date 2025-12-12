import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Book} from '../models/book.model';
import {Observable} from 'rxjs';
import {DemoModelApi} from '../../demo-model.api';
import {BookSummary} from '../models/book-summary.model';
import {BookUpload} from '../models/book-upload.model';

@Injectable({
    providedIn: 'root'
})
export class BookService {

    constructor(private http: HttpClient) {
    }

    createBook(bookUpload: BookUpload, file: File): Observable<BookSummary>  {
        const formData: FormData = new FormData();
        formData.append('file', file);
        formData.append('book', JSON.stringify(bookUpload));
        return this.http.post<BookSummary>(DemoModelApi.Book.post.createBook, formData);
    }

    getAllBookSummaries(): Observable<BookSummary[]> {
        return this.http.get<BookSummary[]>(DemoModelApi.Book.get.getAllBookSummaries);
    }

    getBookById(id: string): Observable<Book> {
        let params = new HttpParams();
        params = params.append('id', id);
        return this.http.get<Book>(DemoModelApi.Book.get.getBookById, {params: params});
    }

    deleteBook(id: string): Observable<string> {
        let params = new HttpParams();
        params = params.append('id', id);
        return this.http.delete<string>(DemoModelApi.Book.delete.deleteBook, {params: params});
    }
}
