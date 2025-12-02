export interface FileMetadata {
    id: string;
    name: string;
    isTemp: boolean;
    filePath: string;
    tagName: string;
    size: string;
    fileType: 'IMAGE' | 'VIDEO' | 'PDF';
    fileAccessUrl: string;
    expireAt?: string | null;
    isDeleted: boolean;
    createdBy: string;
    updatedBy: string;
    createdAt: string;
    updatedAt: string;
}

export interface FileFilters {
    name?: string;
    tagName?: string;
    fileId?: string;
    fileType?: 'IMAGE' | 'VIDEO' | 'PDF';
    isTemp?: boolean;
    isDeleted?: boolean;
    createdBy?: string;
    createdAtFrom?: string;
    createdAtTo?: string;
    updatedAtFrom?: string;
    updatedAtTo?: string;
}

export interface PaginationParams {
    page: number;
    size: number;
    sortBy?: string;
    sortDirection?: 'ASC' | 'DESC';
}

export interface PaginatedResponse<T> {
    content: T[];
    pageNumber: number;
    pageSize: number;
    totalElements: number;
    totalPages: number;
    first: boolean;
    last: boolean;
    empty: boolean;
}

