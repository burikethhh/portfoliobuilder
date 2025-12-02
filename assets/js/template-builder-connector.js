/**
 * Portfolio Template Builder Connector
 * Connects the builder interface with template iframes for real-time updates
 */

(function() {
    'use strict';
    
    class TemplateBuilderConnector {
        constructor() {
            this.iframe = null;
            this.connected = false;
            this.messageHandlers = new Map();
            this.initMessageListener();
        }
        
        /**
         * Connect to a template iframe
         */
        connect(iframe) {
            this.iframe = iframe;
            this.connected = false;
            
            // Wait for iframe to load
            if (iframe.contentWindow) {
                this.checkConnection();
            } else {
                iframe.addEventListener('load', () => this.checkConnection());
            }
        }
        
        /**
         * Check if template has the Builder API
         */
        checkConnection() {
            if (!this.iframe || !this.iframe.contentWindow) return;
            
            try {
                // Send ping to check if API exists
                this.iframe.contentWindow.postMessage({
                    type: 'BUILDER_PING'
                }, '*');
                
                // Set timeout for connection
                setTimeout(() => {
                    if (!this.connected) {
                        console.warn('Template may not have Builder API injected');
                    }
                }, 1000);
            } catch (e) {
                console.error('Failed to connect to template:', e);
            }
        }
        
        /**
         * Initialize message listener for iframe responses
         */
        initMessageListener() {
            window.addEventListener('message', (event) => {
                if (!event.data || !event.data.type) return;
                
                const { type, data, status } = event.data;
                
                // Handle connection confirmation
                if (type === 'BUILDER_PONG') {
                    this.connected = true;
                    console.log('✓ Connected to template Builder API');
                    this.triggerHandler('connected', data);
                    return;
                }
                
                // Handle other responses
                if (this.messageHandlers.has(type)) {
                    this.messageHandlers.get(type)(data, status);
                }
            });
        }
        
        /**
         * Send message to template
         */
        send(type, data) {
            if (!this.iframe || !this.iframe.contentWindow) {
                console.error('Not connected to template iframe');
                return false;
            }
            
            try {
                this.iframe.contentWindow.postMessage({ type, data }, '*');
                return true;
            } catch (e) {
                console.error('Failed to send message:', e);
                return false;
            }
        }
        
        /**
         * Update template content
         */
        updateContent(portfolioData) {
            return this.send('UPDATE_CONTENT', portfolioData);
        }
        
        /**
         * Update theme
         */
        updateTheme(theme) {
            return this.send('UPDATE_THEME', theme);
        }
        
        /**
         * Change navigation style
         */
        changeNavigation(style) {
            return this.send('CHANGE_NAV_STYLE', style);
        }
        
        /**
         * Add section to template
         */
        addSection(sectionType, position = 'end') {
            return this.send('ADD_SECTION', { type: sectionType, position });
        }
        
        /**
         * Remove section from template
         */
        removeSection(sectionId) {
            return this.send('REMOVE_SECTION', sectionId);
        }
        
        /**
         * Get current template data
         */
        getTemplateData() {
            return new Promise((resolve, reject) => {
                this.on('TEMPLATE_DATA_RESPONSE', (data) => {
                    resolve(data);
                });
                
                setTimeout(() => reject('Timeout getting template data'), 5000);
                this.send('GET_TEMPLATE_DATA');
            });
        }
        
        /**
         * Export template HTML
         */
        exportHTML() {
            return new Promise((resolve, reject) => {
                this.on('EXPORT_HTML_RESPONSE', (html) => {
                    resolve(html);
                });
                
                setTimeout(() => reject('Timeout exporting HTML'), 5000);
                this.send('EXPORT_HTML');
            });
        }
        
        /**
         * Register message handler
         */
        on(type, handler) {
            this.messageHandlers.set(type, handler);
        }
        
        /**
         * Trigger handler
         */
        triggerHandler(type, data) {
            if (this.messageHandlers.has(type)) {
                this.messageHandlers.get(type)(data);
            }
        }
        
        /**
         * Check if connected
         */
        isConnected() {
            return this.connected;
        }
        
        /**
         * Disconnect
         */
        disconnect() {
            this.iframe = null;
            this.connected = false;
            this.messageHandlers.clear();
        }
    }
    
    // Create global instance
    window.TemplateBuilderConnector = TemplateBuilderConnector;
    window.builderConnector = new TemplateBuilderConnector();
    
    console.log('Template Builder Connector loaded');
})();
