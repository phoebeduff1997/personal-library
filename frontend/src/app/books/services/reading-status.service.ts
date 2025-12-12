import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ReadingStatus} from '../models/reading-status.model';
import {Observable} from 'rxjs';
import {DemoModelApi} from '../../demo-model.api';

@Injectable({
    providedIn: 'root'
})
export class ReadingStatusService {
    constructor(private http: HttpClient) {
    }

    saveReadingStatus(bookId: string, readingStatus: ReadingStatus): Observable<ReadingStatus> {
        return this.http.post<ReadingStatus>(DemoModelApi.ReadingStatus.post.saveReview + bookId, readingStatus);
    }
}
