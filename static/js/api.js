// ========================
// API Handler
// ========================

const API = {
    baseURL: '/api',

    /**
     * Generate a new brand
     * @param {string} brandIdea - Description of the brand
     * @returns {Promise<Object>}
     */
    async generateBrand(brandIdea) {
        const response = await fetch(`${this.baseURL}/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ brandIdea })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to generate brand');
        }

        return response.json();
    },

    /**
     * Get all saved projects
     * @returns {Promise<Array>}
     */
    async getProjects() {
        const response = await fetch(`${this.baseURL}/projects`);

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to load projects');
        }

        const data = await response.json();
        return data.projects || [];
    },

    /**
     * Get a specific project by ID
     * @param {string} projectId
     * @returns {Promise<Object>}
     */
    async getProject(projectId) {
        const response = await fetch(`${this.baseURL}/project/${projectId}`);

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to load project');
        }

        const data = await response.json();
        return data.project;
    },

    /**
     * Delete a project
     * @param {string} projectId
     * @returns {Promise<Object>}
     */
    async deleteProject(projectId) {
        const response = await fetch(`${this.baseURL}/project/${projectId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to delete project');
        }

        return response.json();
    },

    /**
     * Check server health
     * @returns {Promise<Object>}
     */
    async health() {
        const response = await fetch(`${this.baseURL}/health`);

        if (!response.ok) {
            throw new Error('Server is not responding');
        }

        return response.json();
    }
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
}
