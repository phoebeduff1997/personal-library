export enum Status {
    WISHLIST = 'WISHLIST',
    COMPLETED = 'COMPLETED',
    IN_PROGRESS = 'IN_PROGRESS'
}

export function statusArray(): Array<string>{
    return Object.keys(Status);
}

export function statusToColor(status: Status | undefined): string
{
    switch (status)
    {
        case Status.WISHLIST: return  "#FFCCCB";
        case Status.COMPLETED: return  "#88E788";
        case Status.IN_PROGRESS: return  "#FFDE21";
    }
    return '';
}
