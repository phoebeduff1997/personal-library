export enum Category {
    ROMANCE = 'ROMANCE',
    HORROR = 'HORROR',
    MYSTERY_AND_THRILLER = "MYSTERY_AND_THRILLER",
    FANTASY = "FANTASY",
    SCIENCE_FICTION = "SCIENCE_FICTION",
    YOUNG_ADULT = "YOUNG_ADULT",
    NON_FICTION = "NON_FICTION",
    HISTORICAL_FICTION = "HISTORICAL_FICTION",
    ACTION_AND_ADVENTURE = "ACTION_AND_ADVENTURE",
    CONTEMPORARY_FICTION = "CONTEMPORARY_FICTION"
}

export function categoryArray(): Array<string>{
    return Object.keys(Category);
}

export function categoryToColor(category: Category | undefined): string
{
    switch (category)
    {
        case Category.ROMANCE: return  "#f8838e";
        case Category.HORROR: return "#657b50";
        case Category.MYSTERY_AND_THRILLER: return "#876c94";
        case Category.FANTASY: return "#ffb887";
        case Category.SCIENCE_FICTION: return "#78cce2";
        case Category.YOUNG_ADULT: return "#eecd3b";
        case Category.NON_FICTION: return "#84846e";
        case Category.HISTORICAL_FICTION: return "#8da683";
        case Category.ACTION_AND_ADVENTURE: return "#9d3254";
        case Category.CONTEMPORARY_FICTION: return "#c7c9e3";
    }
    return '';
}


