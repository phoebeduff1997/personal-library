import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {DemoModelApi} from '../../demo-model.api';
import {Note} from '../models/note.model';

@Injectable({
    providedIn: 'root'
})
export class NoteService {
    constructor(private http: HttpClient) {
    }

    saveNote(bookId: string, note: Note): Observable<Note> {
        return this.http.post<Note>(DemoModelApi.Note.post.saveNote + bookId, note);
    }

    deleteNote(id: string): Observable<string> {
        let params = new HttpParams();
        params = params.append('id', id);
        return this.http.delete<string>(DemoModelApi.Note.delete.deleteNote, {params: params})
    }
}
