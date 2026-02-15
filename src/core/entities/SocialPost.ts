export interface SocialPost {
    id: string;
    authorId: string;
    imageUrl: string;
    caption: string;
    likes: number;
    commentsBlocked: boolean; // True if author has 'PENDING' appointment with viewer? No, logic is simpler usually.
    createdAt: Date;
}
