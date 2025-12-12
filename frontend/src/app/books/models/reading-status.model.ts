import {Status} from './enums/status.model';

export interface ReadingStatus {
    id: number;
    status: Status;
    updatedAt: Date;
}
