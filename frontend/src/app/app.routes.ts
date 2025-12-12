import {Routes} from '@angular/router';
import {BookListComponent} from './books/book-list/book-list.component';
import {BookInfoComponent} from './books/book-info/book-info.component';

export const routes: Routes = [
    {path: 'books', component: BookListComponent},
    { path: 'books/:id', component: BookInfoComponent},
    { path: '', redirectTo: '/books', pathMatch: 'full' }
];
