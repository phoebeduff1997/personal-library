import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Review} from '../models/review.model';
import {Observable} from 'rxjs';
import {DemoModelApi} from '../../demo-model.api';

@Injectable({
    providedIn: 'root'
})
export class ReviewService {
    constructor(private http: HttpClient) {
    }

    saveReview(bookId: string, review: Review): Observable<Review> {
        return this.http.post<Review>(DemoModelApi.Review.post.saveReview + bookId, review);
    }
}
