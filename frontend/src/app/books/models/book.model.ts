import {Category} from './enums/category.model';
import { Note } from "./note.model";
import {Review} from './review.model';
import {ReadingStatus} from './reading-status.model';
import {SafeResourceUrl} from '@angular/platform-browser';

export interface Book {
    id: number;
    name: string;
    author: string;
    category: Category;
    isbn: string;
    publicationYear: number;
    description: string;
    createdAt: Date;
    imageData: SafeResourceUrl;
    review: Review;
    notes: Note[];
    readingStatus: ReadingStatus;
}
