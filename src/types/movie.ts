import type { CriticReview } from './critic-review'

export interface Movie {
    id: number;
    title: string;
    genre: {
        title: string;
    };
    synopsis: string;
    audienceRating: {
        title: string;
    };
    imageUrl: string;
    runtime: number;
    releaseDate: string;
    criticReviews?: CriticReview[];
}
