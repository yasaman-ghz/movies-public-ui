export interface CriticReview {
    id: number;
    movieId: number;
    title: string;
    description: string;
    rating: number;
    user: {
        name: string;
    };
    createdDate: string;
}
