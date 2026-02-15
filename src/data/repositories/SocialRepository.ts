import { SocialPost } from '../../core/entities/SocialPost';

export interface SocialRepository {
    getFeed(): Promise<SocialPost[]>;
    createPost(post: Omit<SocialPost, 'id'>): Promise<SocialPost>;
    likePost(postId: string): Promise<void>;
}
