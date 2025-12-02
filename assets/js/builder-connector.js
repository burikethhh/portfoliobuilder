/**
 * Builder Connector - Bridges Builder UI with Template API
 * Handles communication between parent window and template iframe
 */

class BuilderConnector {
    constructor() {
        this.iframe = null;
        this.templateAPI = null;
        this.isReady = false;
        this.pendingUpdates = [];
        this.currentTemplate = null;
        
        this.setupMessageListener();
    }
    
    /**
     * Initialize with preview iframe
     */
    init(iframeElement) {
        this.iframe = iframeElement;
        
        this.iframe.addEventListener('load', () => {
            console.log('Template iframe loaded');
            this.waitForAPI();
        });
    }
    
    /**
     * Setup message listener for iframe communication
     */
    setupMessageListener() {
        window.addEventListener('message', (event) => {
            if (event.data.type === 'builder-ready') {
                console.log('Builder API ready in template');
                
                // Check if iframe and contentWindow exist before accessing
                if (!this.iframe || !this.iframe.contentWindow) {
                    console.warn('iframe contentWindow not available yet, retrying...');
                    setTimeout(() => {
                        if (this.iframe && this.iframe.contentWindow && this.iframe.contentWindow.builderAPI) {
                            this.isReady = true;
                            this.templateAPI = this.iframe.contentWindow.builderAPI;
                            this.processPendingUpdates();
                            this.dispatchEvent('builder-connected');
                        }
                    }, 100);
                    return;
                }
                
                this.isReady = true;
                this.templateAPI = this.iframe.contentWindow.builderAPI;
                
                // Process any pending updates
                this.processPendingUpdates();
                
                // Trigger ready event
                this.dispatchEvent('builder-connected');
            }
        });
    }
    
    /**
     * Wait for Builder API to be available
     */
    waitForAPI(attempts = 0) {
        if (attempts > 50) {
            console.error('Builder API not found in template');
            this.dispatchEvent('builder-error', { message: 'API not found' });
            return;
        }
        
        if (this.iframe.contentWindow && this.iframe.contentWindow.builderAPI) {
            this.isReady = true;
            this.templateAPI = this.iframe.contentWindow.builderAPI;
            console.log('Builder API connected');
            this.processPendingUpdates();
            this.dispatchEvent('builder-connected');
        } else {
            setTimeout(() => this.waitForAPI(attempts + 1), 100);
        }
    }
    
    /**
     * Queue or execute update
     */
    queueUpdate(method, ...args) {
        if (this.isReady && this.templateAPI) {
            try {
                this.templateAPI[method](...args);
            } catch (error) {
                console.error(`Error calling ${method}:`, error);
            }
        } else {
            this.pendingUpdates.push({ method, args });
        }
    }
    
    /**
     * Process queued updates
     */
    processPendingUpdates() {
        while (this.pendingUpdates.length > 0) {
            const update = this.pendingUpdates.shift();
            try {
                this.templateAPI[update.method](...update.args);
            } catch (error) {
                console.error(`Error processing pending update:`, error);
            }
        }
    }
    
    /**
     * Load template and populate with data
     */
    loadTemplate(templatePath, portfolioData) {
        this.isReady = false;
        this.currentTemplate = templatePath;
        
        // Replace placeholders in template URL
        let url = templatePath;
        Object.keys(portfolioData).forEach(key => {
            const value = portfolioData[key] || '';
            url += (url.includes('?') ? '&' : '?') + 
                   `${key}=${encodeURIComponent(value)}`;
        });
        
        this.iframe.src = templatePath; // Load actual template, populate after
        
        // Wait for load, then populate
        this.iframe.addEventListener('load', () => {
            this.waitForAPI();
            setTimeout(() => {
                this.populateTemplate(portfolioData);
            }, 500);
        }, { once: true });
    }
    
    /**
     * Populate template with portfolio data
     */
    populateTemplate(data) {
        Object.keys(data).forEach(key => {
            this.updateContent(key, data[key]);
        });
        
        // Apply theme if available
        if (data.theme) {
            this.updateTheme(data.theme);
        }
    }
    
    /**
     * Update content in template
     */
    updateContent(key, value) {
        this.queueUpdate('updateContent', key, value);
    }
    
    /**
     * Update theme in template
     */
    updateTheme(theme) {
        this.queueUpdate('updateTheme', theme);
    }
    
    /**
     * Update navigation styling
     */
    updateNavigation(config) {
        this.queueUpdate('updateNavigation', config);
    }
    
    /**
     * Toggle section visibility
     */
    toggleSection(sectionId, enabled) {
        this.queueUpdate('toggleSection', sectionId, enabled);
    }
    
    /**
     * Add custom section
     */
    addSection(sectionData) {
        this.queueUpdate('addSection', sectionData);
    }
    
    /**
     * Update skills
     */
    updateSkills(skills) {
        this.queueUpdate('updateSkills', skills);
    }
    
    /**
     * Refresh template
     */
    refresh() {
        this.queueUpdate('refresh');
    }
    
    /**
     * Get template HTML for export
     */
    async getHTML() {
        if (!this.isReady || !this.iframe.contentDocument) {
            throw new Error('Template not ready');
        }
        
        const doc = this.iframe.contentDocument;
        let html = '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;
        
        // Clean up builder-specific attributes
        html = this.cleanupBuilderAttributes(html);
        
        return html;
    }
    
    /**
     * Clean up builder-specific attributes from HTML
     */
    cleanupBuilderAttributes(html) {
        // Remove builder attributes
        html = html.replace(/\s*data-builder="[^"]*"/g, '');
        html = html.replace(/\s*data-element="[^"]*"/g, '');
        html = html.replace(/\s*data-section="[^"]*"/g, '');
        html = html.replace(/\s*data-content="[^"]*"/g, '');
        
        // Remove builder classes
        html = html.replace(/\s*builder-hidden/g, '');
        
        // Remove builder API script
        html = html.replace(/<script>[\s\S]*?window\.builderAPI[\s\S]*?<\/script>/g, '');
        
        // Remove builder CSS
        html = html.replace(/\/\* Builder CSS Variables \*\/[\s\S]*?(?=<\/style>)/g, '');
        
        return html;
    }
    
    /**
     * Dispatch custom events
     */
    dispatchEvent(eventName, detail = {}) {
        const event = new CustomEvent(eventName, { detail });
        window.dispatchEvent(event);
    }
    
    /**
     * Check if template is ready
     */
    isTemplateReady() {
        return this.isReady;
    }
    
    /**
     * Get current template path
     */
    getCurrentTemplate() {
        return this.currentTemplate;
    }
}

// Create global instance
window.builderConnector = new BuilderConnector();

// Listen for builder connection events
window.addEventListener('builder-connected', () => {
    console.log('✓ Builder connected to template');
    
    // Show connected indicator
    const indicator = document.getElementById('connection-indicator');
    if (indicator) {
        indicator.textContent = 'Connected';
        indicator.className = 'connected';
    }
});

window.addEventListener('builder-error', (e) => {
    console.error('Builder connection error:', e.detail);
    
    // Show error indicator
    const indicator = document.getElementById('connection-indicator');
    if (indicator) {
        indicator.textContent = 'Error';
        indicator.className = 'error';
    }
});

console.log('Builder Connector initialized');
