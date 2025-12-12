import {Component, DestroyRef, inject, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {DisplayStringEnumValuesPipe} from '../pipes/display-string-enum-values.pipe';
import {
    MatCard,
    MatCardContent,
    MatCardFooter,
    MatCardHeader,
    MatCardSubtitle,
    MatCardTitle
} from '@angular/material/card';
import {MatChip} from '@angular/material/chips';
import {categoryToColor} from '../models/enums/category.model';
import {BookSummary} from '../models/book-summary.model';
import {BookAdditionalData} from '../models/book-additional-data.model';
import {statusArray, statusToColor} from '../models/enums/status.model';
import {BookStarRatingComponent} from '../book-star-rating/book-star-rating.component';
import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';
import {ReadingStatusService} from '../services/reading-status.service';
import {ReadingStatus} from '../models/reading-status.model';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

@Component({
    selector: 'app-book-card',
    imports: [
        DisplayStringEnumValuesPipe,
        MatCard,
        MatCardContent,
        MatCardFooter,
        MatCardHeader,
        MatCardSubtitle,
        MatCardTitle,
        MatChip,
        BookStarRatingComponent,
        MatMenuTrigger,
        MatMenu,
        MatMenuItem
    ],
    providers: [],
    templateUrl: './book-card.component.html',
    styleUrl: './book-card.component.scss',
})

export class BookCardComponent implements OnInit, OnChanges {

    @Input() bookSummary: BookSummary = {} as BookSummary;
    @Input() showAdditionalDetails: boolean = false;
    @Input() bookAdditionalData: BookAdditionalData = {} as BookAdditionalData;
    publicationDisplayText: string = '';
    isbnDisplayText: string = '';

    protected readonly categoryToColor = categoryToColor;
    protected readonly statusToColor = statusToColor;
    protected readonly statusArray = statusArray;

    private destroyRef = inject(DestroyRef);

    constructor(private readingStatusService: ReadingStatusService) {
    }

    ngOnInit() {
        this.setDisplayText();
    }

    ngOnChanges(changes: SimpleChanges) {
        this.setDisplayText();
    }

    changeStatus(status: string): void {
        this.readingStatusService.saveReadingStatus(this.bookSummary.id.toString(), this.createReadingStatus(status))
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
                next: value => {
                    this.bookSummary.readingStatus = value;
                }
                //handle an error
            });
    }

    private createReadingStatus(status: string): ReadingStatus {
        return {
            id: this.bookSummary.readingStatus?.id,
            status: status,
            updatedAt: new Date()
        } as ReadingStatus;
    }

    private setDisplayText(): void {
        this.publicationDisplayText = this.generatePublicationDisplayText();
        this.isbnDisplayText = this.generateIsbnDisplayText();
    }

    private generateIsbnDisplayText(): string {
        return this.bookAdditionalData.isbn
            ? this.bookAdditionalData.isbn
            : 'Unknown';
    }

    private generatePublicationDisplayText(): string {
        return this.bookAdditionalData.publicationYear
            ? this.bookAdditionalData.publicationYear.toString()
            : 'Unknown';
    }
}
