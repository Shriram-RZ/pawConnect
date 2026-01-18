import { API_BASE_URL } from '@/lib/axios';

/**
 * Returns the full URL for an image.
 * If the URL is already absolute (starts with http or https), it returns it as is.
 * If the URL is relative (starts with /), it prepends the API_BASE_URL.
 * If the URL is null or undefined, it returns a placeholder.
 */
export const getImageUrl = (url?: string | null): string => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    if (url.startsWith('/')) {
        // Remove trailing slash from base if present and leading slash from url if present
        // But here API_BASE_URL usually doesn't have trailing slash and url has leading slash
        return `${API_BASE_URL}${url}`;
    }
    return url;
};
