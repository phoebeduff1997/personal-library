import {Category} from './enums/category.model';

export interface BookUpload {
    name: string;
    author: string;
    category: Category;
    isbn: string;
    publicationYear: number;
    description: string;
    createdAt: Date;
}
