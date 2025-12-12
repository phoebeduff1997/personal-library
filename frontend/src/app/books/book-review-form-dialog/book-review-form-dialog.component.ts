import {Component, DestroyRef, inject, Inject, OnInit} from '@angular/core';
import {
    MAT_DIALOG_DATA,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatDialogRef,
    MatDialogTitle
} from '@angular/material/dialog';
import {Review} from '../models/review.model';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatError, MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatIcon} from '@angular/material/icon';
import {NgClass} from '@angular/common';
import {MatButton, MatIconButton} from '@angular/material/button';
import {ReviewService} from '../services/review.service';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

@Component({
    selector: 'app-create-book-form-dialog',
    imports: [
        MatDialogTitle,
        MatDialogActions,
        MatDialogContent,
        MatFormField,
        MatInput,
        MatLabel,
        ReactiveFormsModule,
        MatIcon,
        NgClass,
        MatButton,
        MatError,
        MatIconButton,
        MatDialogClose
    ],
    providers: [],
    templateUrl: './book-review-form-dialog.component.html',
    styleUrl: './book-review-form-dialog.component.scss',
})
export class BookReviewFormDialogComponent implements OnInit{

    reviewForm = this.createFormGroup();
    currentRating: number = 0;
    review: Review;
    bookId: number;

    private destroyRef = inject(DestroyRef);

    constructor(private dialogRef: MatDialogRef<BookReviewFormDialogComponent>, @Inject(MAT_DIALOG_DATA) data: {
                    bookId: number, review: Review }, private reviewService: ReviewService) {
        this.review = data.review;
        this.bookId = data.bookId;
    }

    ngOnInit() {
        if (this.review?.rating) {
            this.currentRating = this.review.rating;
            this.reviewForm.controls['rating'].setValue(this.review.rating);
        }
        if (this.review?.summary) {
            this.reviewForm.controls['summary'].setValue(this.review.summary);
        }
    }

    public getStarRating(rating: number): void {
        this.currentRating = rating;
        this.reviewForm.controls['rating'].setValue(rating);
    }

    public starCssClasses(position: number) {
        return {
            'star-selected': this.isStarSelected(position),
            'star-not-selected': !this.isStarSelected(position)
        }
    }

    public saveReview(): void {
        this.reviewService.saveReview(this.bookId.toString(), this.createReview()).pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
            next: value => {
                this.dialogRef.close(value);
            }
            //handle an error
        });
    }

    private createReview(): Review {
        let summaryString = this.reviewForm.get('summary')?.value;
        return {
            id: this.review?.id,
            rating: this.currentRating,
            summary: summaryString,
        } as Review;
    }

    private isStarSelected(position: number): boolean {
        return position <= this.currentRating;
    }

    private createFormGroup(): FormGroup {
        return new FormGroup({
            rating: new FormControl('', [Validators.required]),
            summary: new FormControl('')
        });
    }
}
