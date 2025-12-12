import {ChangeDetectorRef, Component, DestroyRef, inject, OnInit, signal, WritableSignal} from '@angular/core';
import {BookService} from '../services/book.service';
import {BookSummary} from '../models/book-summary.model';
import {TitleCasePipe} from '@angular/common';
import {MatButton} from '@angular/material/button';
import {MatDialog} from '@angular/material/dialog';
import {CreateBookFormDialogComponent} from '../create-book-form-dialog/create-book-form-dialog.component';
import {DomSanitizer} from '@angular/platform-browser';
import {RouterLink} from '@angular/router';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {BookCardComponent} from '../book-card/book-card.component';
import {ImageSanitizerService} from '../services/image-sanitizer.service';

@Component({
  selector: 'app-book-list',
    imports: [
        MatButton,
        RouterLink,
        BookCardComponent
    ],
    providers: [
        TitleCasePipe
    ],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss',
})
export class BookListComponent implements OnInit {

    bookSummaries: WritableSignal<BookSummary[]> = signal<BookSummary[]>([]);

    private destroyRef = inject(DestroyRef);

    constructor(private bookService: BookService, private dialog: MatDialog, private imageSanitizer: ImageSanitizerService) {
    }

    ngOnInit(): void {
        this.bookService.getAllBookSummaries().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: value => {
                for (let bookSummary of value) {
                    //TODO - add default file if none present
                    bookSummary = this.imageSanitizer.sanitizeImageData(bookSummary) as BookSummary;
                }
                this.bookSummaries.set(value);
            }
        });
    }

    openCreateBookDialog(): void {
        this.dialog.open(CreateBookFormDialogComponent,{
            width:"80vw",
            height:"80vh",
            disableClose: true
        }).afterClosed().subscribe({
                next: newBookSummary => {
                    if(newBookSummary) {
                        newBookSummary = this.imageSanitizer.sanitizeImageData(newBookSummary) as BookSummary
                        this.bookSummaries.update(existingBookSummaries => [...existingBookSummaries, newBookSummary]);
                    }
                }
            });
    }
}
