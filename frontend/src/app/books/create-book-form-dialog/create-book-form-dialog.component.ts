import {Component, DestroyRef, inject} from '@angular/core';
import {
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatDialogRef,
    MatDialogTitle
} from '@angular/material/dialog';
import {MatError, MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatButton, MatIconButton, MatMiniFabButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {MatOption, MatSelect} from '@angular/material/select';
import {categoryArray} from '../models/enums/category.model';
import {TitleCasePipe} from '@angular/common';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {OptionalNumberValidator} from '../validators/optional-number.validator';
import {BookService} from '../services/book.service';
import {DisplayStringEnumValuesPipe} from '../pipes/display-string-enum-values.pipe';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {BookUpload} from '../models/book-upload.model';

@Component({
    selector: 'app-create-book-form-dialog',
    imports: [
        MatDialogTitle,
        MatDialogContent,
        MatFormField,
        MatLabel,
        MatInput,
        MatIconButton,
        MatDialogClose,
        MatIcon,
        MatDialogActions,
        MatSelect,
        MatOption,
        ReactiveFormsModule,
        MatButton,
        MatError,
        MatMiniFabButton,
        DisplayStringEnumValuesPipe
    ],
    providers: [
        TitleCasePipe
    ],
    templateUrl: './create-book-form-dialog.component.html',
    styleUrl: './create-book-form-dialog.component.scss',
})
export class CreateBookFormDialogComponent {

    newBookForm = this.createFormGroup();
    currentYear = new Date().getFullYear();
    fileName = '';

    private destroyRef = inject(DestroyRef);
    private file!: File;

    constructor(private dialogRef: MatDialogRef<CreateBookFormDialogComponent>, private bookService: BookService) {
    }

    protected readonly categoryArray = categoryArray;

    private createFormGroup():FormGroup {
        return new FormGroup({
            name: new FormControl('', [Validators.required]),
            author: new FormControl('', [Validators.required]),
            category: new FormControl('', [Validators.required]),
            isbn: new FormControl(''),
            publicationYear: new FormControl('', [
                Validators.min(0),
                Validators.max(this.currentYear),
                OptionalNumberValidator.isOptionalNumberValidatior()
            ]),
            description: new FormControl('')
        });
    }

    onFileSelected(event: any) {
        const file: File = event.target.files[0];
        if (file) {
            this.fileName = file.name;
            this.file = file;
        }
    }

    saveBook(): void {
        this.bookService.createBook(this.createBook(this.newBookForm.value), this.file)
            .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: value => {
                this.dialogRef.close(value);
            }
            //handle an error
        });
    }

    private createBook(values: any): BookUpload {
        return {
            name: values.name,
            author: values.author,
            category: values.category,
            isbn: values.isbn,
            publicationYear: values.publicationYear,
            description: values.description,
            createdAt: new Date()
        } as BookUpload;
    }
}
