export type AssetType = 'image' | 'document';

export interface Asset {
    id: string;
    fileName: string;
    fileUrl: string;
    mimeType: string;
    fileSizeBytes?: number;
    metadata?: Record<string, any>;
    assetType: AssetType; // Added for convenience when handling joined data
    createdAt: Date;
    updatedAt: Date;
}
