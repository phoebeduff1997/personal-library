import {Injectable} from '@angular/core';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';
import {BookSummary} from '../models/book-summary.model';
import {Book} from '../models/book.model';

@Injectable({
    providedIn: 'root'
})
export class ImageSanitizerService {
    constructor(private sanitizer: DomSanitizer) {
    }

    sanitizeImageData(bookish: Book | BookSummary): Book | BookSummary {
        if(bookish.imageData) {
            bookish.imageData = this.sanitizer.bypassSecurityTrustResourceUrl(
                `data:image/png;base64, ${bookish.imageData}`);
        }

        return bookish;
    }
}
