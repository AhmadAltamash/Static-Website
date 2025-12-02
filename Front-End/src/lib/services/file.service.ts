import { httpClient } from '../http/http-client';
import { ApiResponse } from '../http/types';
import {
    FileMetadata,
    FileFilters,
    PaginationParams,
    PaginatedResponse
} from './file.types';

export class FileService {
    private basePath = '/api/v1/file';

    // Upload file
    async uploadFile(file: File, name?: string): Promise<ApiResponse<FileMetadata>> {
        const formData = new FormData();
        formData.append('file', file);

        const url = name ? `${this.basePath}?name=${encodeURIComponent(name)}` : this.basePath;

        return httpClient.uploadFile<ApiResponse<FileMetadata>>(url, formData);
    }

    // Get paginated files with filters
    async getPaginated(
        filters: FileFilters = {},
        pagination: PaginationParams = { page: 0, size: 10, sortBy: 'createdAt', sortDirection: 'DESC' }
    ): Promise<ApiResponse<PaginatedResponse<FileMetadata>>> {
        const params = new URLSearchParams();

        // Add pagination params
        params.append('page', pagination.page.toString());
        params.append('size', pagination.size.toString());
        if (pagination.sortBy) params.append('sortBy', pagination.sortBy);
        if (pagination.sortDirection) params.append('sortDirection', pagination.sortDirection);

        // Add filter params
        if (filters.name) params.append('name', filters.name);
        if (filters.tagName) params.append('tagName', filters.tagName);
        if (filters.fileId) params.append('fileId', filters.fileId);
        if (filters.fileType) params.append('fileType', filters.fileType);
        if (filters.isTemp !== undefined) params.append('isTemp', filters.isTemp.toString());
        if (filters.isDeleted !== undefined) params.append('isDeleted', filters.isDeleted.toString());
        if (filters.createdBy) params.append('createdBy', filters.createdBy);
        if (filters.createdAtFrom) params.append('createdAtFrom', filters.createdAtFrom);
        if (filters.createdAtTo) params.append('createdAtTo', filters.createdAtTo);
        if (filters.updatedAtFrom) params.append('updatedAtFrom', filters.updatedAtFrom);
        if (filters.updatedAtTo) params.append('updatedAtTo', filters.updatedAtTo);

        return httpClient.get<ApiResponse<PaginatedResponse<FileMetadata>>>(
            `${this.basePath}/paginated?${params.toString()}`
        );
    }
}

export const fileService = new FileService();

