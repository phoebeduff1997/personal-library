import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {BookCardComponent} from '../book-card/book-card.component';
import {MatGridList, MatGridTile} from '@angular/material/grid-list';
import {MatCard, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle} from '@angular/material/card';
import {MatButton} from '@angular/material/button';
import {TitleCasePipe} from '@angular/common';
import {MatIcon} from '@angular/material/icon';

@Component({
    selector: 'app-star-rating',
    imports: [
        MatIcon
    ],
    providers: [],
    templateUrl: './book-star-rating.component.html',
    styleUrl: './book-star-rating.component.scss',
})
export class BookStarRatingComponent implements OnInit, OnChanges {
    @Input() rating: number | undefined
    ratingIsValid: boolean = false;

    constructor() {
    }

    ngOnInit() {
        this.ratingIsValid = this.bookSummaryRatingValid();
    }

    ngOnChanges(changes: SimpleChanges) {
        this.ratingIsValid = this.bookSummaryRatingValid();
    }

    private bookSummaryRatingValid(): boolean {
        if(this.rating) {
            return this.rating > 0;
        }
        return false;
    }
}
