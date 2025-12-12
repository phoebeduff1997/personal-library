import {
    AfterViewInit,
    ChangeDetectorRef,
    Component,
    DestroyRef,
    ElementRef,
    inject,
    OnInit,
    signal,
    ViewChild,
    WritableSignal
} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {BookService} from '../services/book.service';
import {Book} from '../models/book.model';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {DomSanitizer} from '@angular/platform-browser';
import {BookCardComponent} from '../book-card/book-card.component';
import {TitleCasePipe} from '@angular/common';
import {BookSummary} from '../models/book-summary.model';
import {BookAdditionalData} from '../models/book-additional-data.model';
import {Status} from '../models/enums/status.model';
import {MatGridList, MatGridTile} from '@angular/material/grid-list';
import {
    MatCard,
    MatCardContent,
    MatCardFooter,
    MatCardHeader,
    MatCardSubtitle,
    MatCardTitle
} from '@angular/material/card';
import {MatButton} from '@angular/material/button';
import {MatDialog, MatDialogConfig} from '@angular/material/dialog';
import {ConfirmDialogComponent} from '../../shared/confirm-dialog/confirm-dialog.component';
import {BookStarRatingComponent} from '../book-star-rating/book-star-rating.component';
import {BookReviewFormDialogComponent} from '../book-review-form-dialog/book-review-form-dialog.component';
import {MatIcon} from '@angular/material/icon';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {NoteService} from '../services/note.service';
import {Note} from '../models/note.model';
import {MatDivider} from '@angular/material/list';
import {ReadingStatus} from '../models/reading-status.model';
import {ImageSanitizerService} from '../services/image-sanitizer.service';

@Component({
    selector: 'app-book-info',
    imports: [
        BookCardComponent,
        MatGridList,
        MatGridTile,
        MatCard,
        MatCardTitle,
        MatCardHeader,
        MatCardSubtitle,
        MatCardContent,
        MatButton,
        BookStarRatingComponent,
        MatIcon,
        MatCardFooter,
        MatFormField,
        MatInput,
        MatLabel,
        ReactiveFormsModule,
        FormsModule,
        MatDivider
    ],
    providers: [
        TitleCasePipe
    ],
    templateUrl: './book-info.component.html',
    styleUrl: './book-info.component.scss',
})
export class BookInfoComponent implements OnInit {

    @ViewChild("txtInput") txtInput: ElementRef | undefined;

    book: WritableSignal<Book> = signal<Book>({} as Book);
    bookSummary: BookSummary = {} as BookSummary;
    bookAdditionalData: BookAdditionalData = {} as BookAdditionalData;
    noteInput: string = '';

    private destroyRef = inject(DestroyRef);

    constructor(private route: ActivatedRoute, private bookService: BookService, private sanitizer: DomSanitizer,
                private ref: ChangeDetectorRef, private dialog: MatDialog, private router: Router,
                private noteService: NoteService, private imageSanitizer: ImageSanitizerService) {
    }

    ngOnInit() {
        let id = this.route.snapshot.params['id'];
        this.bookService.getBookById(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: value => {
                value = this.imageSanitizer.sanitizeImageData(value) as Book;
                this.book.set(value);
                this.bookSummary = this.bookToBookSummaryConverter(value);
                this.bookAdditionalData = this.bookToAdditionalData(value);
                this.ref.detectChanges();
            }
        })
    }

    returnToBooks(): void {
        this.router.navigate(['/books']);
    }

    openConfirmationDialog(): void {
        this.dialog.open(ConfirmDialogComponent, {
            disableClose: true,
            data: {
                title: 'Delete ' + this.book().name + '?',
                message: 'Are you sure you want to delete this book?',
                confirmButtonText: 'Delete',
                cancelButtonText: 'cancel',
                isCancelConfirmation: true
            }
        }).afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe(result => {
           if(result === true) {
               this.bookService.deleteBook(this.book().id.toString()).pipe(takeUntilDestroyed(this.destroyRef))
                   .subscribe({
                       next: value => {
                           this.router.navigate(['/books']);
                       }
                   });
           }
        });
    }

    openReviewDialog(): void {
        const dialogConfig = new MatDialogConfig();

        dialogConfig.disableClose = true;
        dialogConfig.width = "80vw";
        dialogConfig.height = "80vh";
        dialogConfig.data = {
            bookId: this.book().id,
            review: this.book().review
        };

        this.dialog.open(BookReviewFormDialogComponent, dialogConfig).afterClosed()
            .subscribe({
                next: review => {
                    if (review) {
                        let bookWithNewReview: Book = this.book();
                        bookWithNewReview.review = review;
                        this.book.update(oldbook => bookWithNewReview);
                        this.ref.detectChanges();
                    }
                }
            });
    }

    saveNote(): void {
        let noteValueToSave = this.noteInput;
        this.noteInput = '';
        this.noteService.saveNote(this.book().id.toString(), this.createNote(noteValueToSave)).pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
                next: value => {
                    let bookWithNewNote: Book = this.book();
                    bookWithNewNote.notes.push(value);
                    this.book.update(oldbook => bookWithNewNote);
                    this.txtInput?.nativeElement.blur();
                    this.ref.detectChanges();
                }
                //handle an error
            });
    }

    deleteNote(note: Note): void {
        this.noteService.deleteNote(note.id.toString()).pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
                next: value => {
                    let book: Book = this.book();
                    book.notes = this.removeNoteById(note.id, book);
                    this.book.update(oldbook => book);
                    this.ref.detectChanges();
                }
            });
    }

    private removeNoteById(id: number, book: Book): Note[] {
        let allNotes = book.notes;
        return allNotes.filter(note => note.id != id);
    }

    private createNote(noteValueToSave: string): Note {
        return {
            note: noteValueToSave
        } as Note
    }

    private bookToAdditionalData(book: Book): BookAdditionalData {
        return {
            publicationYear: book.publicationYear,
            isbn: book.isbn
        } as BookAdditionalData;
    }

    private bookToBookSummaryConverter(book: Book): BookSummary {
        return {
            id: book.id,
            name: book.name,
            author: book.author,
            category: book.category,
            createdAt: book.createdAt,
            readingStatus: book.readingStatus,
            rating: book.review?.rating,
            imageData: book.imageData
        } as BookSummary;
    }
}
