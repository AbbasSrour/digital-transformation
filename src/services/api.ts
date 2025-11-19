// API Service for Digital Transformation Data

export interface ThemeAnswer {
    word: string;
    count: number;
}

export interface Theme {
    title: string;
    description: string;
    answers: ThemeAnswer[];
}

export interface ApiResponse {
    themes: Theme[];
    summary: string;
}

const WEBHOOK_URL = 'https://n8n.hub.ciatek.net/webhook/results';

// Basic auth credentials
const USERNAME = 'manal';
const PASSWORD = 'yLV64N3*o6|$';

/**
 * Fetches digital transformation barriers data from the webhook
 * @returns Promise with the API response data
 * @throws Error if the fetch fails
 */
export async function fetchTransformationData(): Promise<ApiResponse> {
    // Create base64 encoded credentials for basic auth
    const credentials = btoa(`${USERNAME}:${PASSWORD}`);

    try {
        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Basic ${credentials}`,
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: ApiResponse = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching transformation data:', error);
        throw error;
    }
}
