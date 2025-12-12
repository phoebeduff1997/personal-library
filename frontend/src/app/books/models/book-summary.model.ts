import {Category} from './enums/category.model';
import {ReadingStatus} from './reading-status.model';
import {SafeResourceUrl} from '@angular/platform-browser';

export interface BookSummary {
    id: number;
    name: string;
    author: string;
    category: Category;
    createdAt: Date;
    readingStatus: ReadingStatus;
    rating: number;
    imageData: SafeResourceUrl;
}
