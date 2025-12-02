// Portfolio Builder Application v2.0 - Enhanced Edition
// Features: Auto-save, Error Handling, Accessibility, Performance Optimization

// ========== UTILITY FUNCTIONS ==========
const debounce = (func, wait = 300) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

const showNotification = (message, type = 'info') => {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 500;
        animation: slideInRight 0.3s ease-out;
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
};

// Add notification animations to document
if (!document.getElementById('notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(400px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(400px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// ========== LOCAL STORAGE AUTO-SAVE ==========
class AutoSaveManager {
    constructor(key = 'portfolio_autosave') {
        this.key = key;
        this.lastSave = null;
    }

    save(data) {
        try {
            localStorage.setItem(this.key, JSON.stringify({
                data,
                timestamp: new Date().toISOString()
            }));
            this.lastSave = new Date();
            console.log('✅ Auto-saved at', this.lastSave.toLocaleTimeString());
            return true;
        } catch (error) {
            console.error('❌ Auto-save failed:', error);
            if (error.name === 'QuotaExceededError') {
                showNotification('Storage full. Please export your work!', 'error');
            }
            return false;
        }
    }

    load() {
        try {
            const saved = localStorage.getItem(this.key);
            if (saved) {
                const parsed = JSON.parse(saved);
                console.log('📂 Loaded auto-save from', new Date(parsed.timestamp).toLocaleString());
                return parsed.data;
            }
        } catch (error) {
            console.error('❌ Failed to load auto-save:', error);
        }
        return null;
    }

    clear() {
        localStorage.removeItem(this.key);
        console.log('🗑️ Auto-save cleared');
    }

    exists() {
        return localStorage.getItem(this.key) !== null;
    }
}

// ========== FORM VALIDATION ==========
class FormValidator {
    static validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    static validateURL(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }

    static validatePhone(phone) {
        const cleaned = phone.replace(/\D/g, '');
        return cleaned.length >= 10 && cleaned.length <= 15;
    }

    static validateHexColor(color) {
        return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
    }

    static showFieldError(input, message) {
        const existingError = input.parentElement.querySelector('.field-error');
        if (existingError) existingError.remove();

        const error = document.createElement('span');
        error.className = 'field-error';
        error.textContent = message;
        error.style.cssText = 'color: #ef4444; font-size: 0.875rem; margin-top: 0.25rem; display: block;';
        input.parentElement.appendChild(error);
        input.style.borderColor = '#ef4444';
    }

    static clearFieldError(input) {
        const error = input.parentElement.querySelector('.field-error');
        if (error) error.remove();
        input.style.borderColor = '';
    }
}

class PortfolioBuilder {
    constructor() {
        this.currentTemplate = 'modern';
        this.autoSave = new AutoSaveManager();
        
        // Load auto-saved data if available
        const savedData = this.autoSave.load();
        if (savedData && confirm('Found auto-saved work. Would you like to restore it?')) {
            this.portfolioData = savedData;
            showNotification('Auto-saved data restored!', 'success');
        } else {
            this.portfolioData = this.getDefaultData();
        }
        
        // Setup auto-save every 30 seconds
        this.setupAutoSave();
        
        // Template-to-Navigation Style Mapping
        this.templateNavStyles = {
            'modern': { style: 'fixed-transparent', bgColor: '#ffffff', textColor: '#1f2937', opacity: 95, blur: true, mobileResponsive: true },
            'minimal': { style: 'minimal', bgColor: '#ffffff', textColor: '#000000', opacity: 100, blur: false, mobileResponsive: true },
            'creative': { style: 'centered', bgColor: '#ffffff', textColor: '#1f2937', opacity: 90, blur: true, mobileResponsive: true },
            'professional': { style: 'fixed-solid', bgColor: '#1e293b', textColor: '#ffffff', opacity: 100, blur: false, mobileResponsive: true },
            'elegant': { style: 'fixed-transparent', bgColor: '#ffffff', textColor: '#2c2c2c', opacity: 95, blur: true, mobileResponsive: true },
            'dark-cyber': { style: 'fixed-solid', bgColor: '#0a0a1e', textColor: '#00ffff', opacity: 95, blur: true, mobileResponsive: true },
            'glass-morph': { style: 'fixed-transparent', bgColor: '#ffffff', textColor: '#ffffff', opacity: 20, blur: true, mobileResponsive: true },
            'minimal-zen': { style: 'minimal', bgColor: 'transparent', textColor: '#2c2c2c', opacity: 100, blur: false, mobileResponsive: true },
            'neon-dreams': { style: 'fixed-solid', bgColor: '#0a0a0a', textColor: '#ff0080', opacity: 90, blur: true, mobileResponsive: true },
            'retro-wave': { style: 'fixed-solid', bgColor: '#1a0033', textColor: '#ff00ff', opacity: 100, blur: false, mobileResponsive: true },
            'aurora-gradient': { style: 'fixed-transparent', bgColor: '#ffffff', textColor: '#ffffff', opacity: 30, blur: true, mobileResponsive: true },
            'tech-stack': { style: 'fixed-solid', bgColor: '#0a0e27', textColor: '#00ffff', opacity: 95, blur: true, mobileResponsive: true },
            'brutalist': { style: 'minimal', bgColor: '#000000', textColor: '#ffffff', opacity: 100, blur: false, mobileResponsive: true },
            'neumorphic': { style: 'default', bgColor: '#e0e5ec', textColor: '#2c2c2c', opacity: 100, blur: false, mobileResponsive: true },
            'gradient-mesh': { style: 'fixed-transparent', bgColor: '#ffffff', textColor: '#ffffff', opacity: 20, blur: true, mobileResponsive: true },
            'particle-bg': { style: 'fixed-transparent', bgColor: '#0a0e27', textColor: '#ffffff', opacity: 80, blur: true, mobileResponsive: true },
            'magazine-style': { style: 'fixed-solid', bgColor: '#ffffff', textColor: '#2c2c2c', opacity: 100, blur: false, mobileResponsive: true },
            'portfolio-grid': { style: 'side', bgColor: '#6366f1', textColor: '#ffffff', opacity: 100, blur: false, mobileResponsive: true },
            'glassmorphism-pro': { style: 'fixed-transparent', bgColor: '#ffffff', textColor: '#ffffff', opacity: 20, blur: true, mobileResponsive: true },
            '3d-parallax': { style: 'fixed-transparent', bgColor: '#000000', textColor: '#ffffff', opacity: 80, blur: true, mobileResponsive: true }
        };
        
        this.init();
    }

    setupAutoSave() {
        // Auto-save every 30 seconds
        this.autoSaveInterval = setInterval(() => {
            this.autoSave.save(this.portfolioData);
        }, 30000);

        // Auto-save on beforeunload
        window.addEventListener('beforeunload', (e) => {
            this.autoSave.save(this.portfolioData);
        });
    }

    getDefaultData() {
        return {
            template: 'modern',
            personalInfo: {
                fullName: 'John Doe',
                jobTitle: 'Full Stack Developer',
                bio: 'Passionate developer with expertise in building modern web applications.',
                email: 'john@example.com',
                phone: '+1 234 567 8900',
                location: 'New York, USA',
                profilePic: ''
            },
            socialLinks: {
                linkedin: '',
                github: '',
                twitter: '',
                website: ''
            },
            theme: {
                primaryColor: '#6366f1',
                secondaryColor: '#8b5cf6',
                bgColor: '#ffffff',
                textColor: '#1f2937',
                fontFamily: "'Inter', sans-serif",
                animationStyle: 'fade',
                borderRadius: 8
            },
            navigation: {
                style: 'default',
                bgColor: '#ffffff',
                textColor: '#1f2937',
                opacity: 100,
                blur: true,
                mobileResponsive: true
            },
            sections: {
                hero: { enabled: true, order: 1 },
                about: { enabled: true, order: 2 },
                skills: { enabled: true, order: 3 },
                experience: { enabled: true, order: 4 },
                projects: { enabled: true, order: 5 },
                education: { enabled: true, order: 6 },
                contact: { enabled: true, order: 7 }
            },
            skills: [
                { name: 'JavaScript', level: 90 },
                { name: 'React', level: 85 },
                { name: 'Node.js', level: 80 },
                { name: 'CSS/Sass', level: 85 },
                { name: 'Python', level: 75 }
            ],
            experience: [
                {
                    title: 'Senior Developer',
                    company: 'Tech Company',
                    location: 'New York, USA',
                    startDate: '2020',
                    endDate: 'Present',
                    description: 'Leading development of web applications and mentoring junior developers.'
                }
            ],
            projects: [
                {
                    title: 'E-Commerce Platform',
                    description: 'Full-stack e-commerce solution with payment integration',
                    technologies: ['React', 'Node.js', 'MongoDB'],
                    image: '',
                    link: '',
                    github: ''
                }
            ],
            education: [
                {
                    degree: 'Bachelor of Computer Science',
                    institution: 'University Name',
                    location: 'City, Country',
                    year: '2019',
                    description: 'Specialized in Software Engineering'
                }
            ]
        };
    }

    init() {
        try {
            console.log('🚀 Portfolio Builder v2.0 initializing...');
            
            // Show loading indicator
            this.showLoadingState();
            
            // Initialize components with error handling
            this.initTabs();
            this.initTemplateSelection();
            this.initCustomization();
            this.initContentEditing();
            this.initSectionManagement();
            this.initPreviewControls();
            this.initExportSave();
            this.initModal();
            this.initAccessibility();
            this.initKeyboardNavigation();
            
            // Load preview
            this.loadPreview();
            
            // Hide loading indicator
            this.hideLoadingState();
            
            console.log('✅ Portfolio Builder initialized successfully!');
            showNotification('Portfolio Builder loaded!', 'success');
        } catch (error) {
            console.error('❌ Initialization failed:', error);
            this.handleCriticalError(error);
        }
    }

    showLoadingState() {
        const loader = document.createElement('div');
        loader.id = 'app-loader';
        loader.innerHTML = `
            <div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(255,255,255,0.95); display: flex; align-items: center; justify-content: center; z-index: 99999;">
                <div style="text-align: center;">
                    <div style="width: 50px; height: 50px; border: 4px solid #e5e7eb; border-top-color: #7c3aed; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 1rem;"></div>
                    <p style="color: #6b7280; font-weight: 600;">Loading Portfolio Builder...</p>
                </div>
            </div>
        `;
        document.body.appendChild(loader);
        
        if (!document.getElementById('spin-animation')) {
            const style = document.createElement('style');
            style.id = 'spin-animation';
            style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
            document.head.appendChild(style);
        }
    }

    hideLoadingState() {
        const loader = document.getElementById('app-loader');
        if (loader) {
            loader.style.opacity = '0';
            loader.style.transition = 'opacity 0.3s';
            setTimeout(() => loader.remove(), 300);
        }
    }

    handleCriticalError(error) {
        const errorMsg = document.createElement('div');
        errorMsg.style.cssText = `
            position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
            background: white; padding: 2rem; border-radius: 12px;
            box-shadow: 0 20px 50px rgba(0,0,0,0.3); z-index: 999999;
            max-width: 500px; text-align: center;
        `;
        errorMsg.innerHTML = `
            <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: #ef4444; margin-bottom: 1rem;"></i>
            <h3 style="margin-bottom: 1rem; color: #1f2937;">Initialization Failed</h3>
            <p style="color: #6b7280; margin-bottom: 1.5rem;">${error.message || 'An unexpected error occurred.'}</p>
            <button onclick="location.reload()" style="padding: 0.75rem 2rem; background: #7c3aed; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">
                Reload Page
            </button>
        `;
        document.body.appendChild(errorMsg);
    }

    initAccessibility() {
        // Add ARIA labels to interactive elements
        document.querySelectorAll('.tab-btn').forEach((btn, index) => {
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
            btn.setAttribute('aria-controls', btn.dataset.tab + '-tab');
        });

        document.querySelectorAll('.tab-content').forEach((content, index) => {
            content.setAttribute('role', 'tabpanel');
            content.setAttribute('aria-hidden', index !== 0 ? 'true' : 'false');
        });

        // Add skip link
        if (!document.getElementById('skip-link')) {
            const skipLink = document.createElement('a');
            skipLink.id = 'skip-link';
            skipLink.href = '#preview-area';
            skipLink.textContent = 'Skip to preview';
            skipLink.style.cssText = `
                position: absolute; left: -9999px; z-index: 999999;
                padding: 1rem; background: #7c3aed; color: white;
                text-decoration: none; font-weight: 600;
            `;
            skipLink.addEventListener('focus', () => {
                skipLink.style.left = '10px';
                skipLink.style.top = '10px';
            });
            skipLink.addEventListener('blur', () => {
                skipLink.style.left = '-9999px';
            });
            document.body.prepend(skipLink);
        }

        // Add focus indicators
        const style = document.createElement('style');
        style.textContent = `
            *:focus-visible {
                outline: 3px solid #7c3aed !important;
                outline-offset: 2px !important;
            }
        `;
        document.head.appendChild(style);
    }

    initKeyboardNavigation() {
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + S: Save
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                this.savePortfolio();
                showNotification('Saved!', 'success');
            }

            // Ctrl/Cmd + E: Export
            if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
                e.preventDefault();
                this.exportPortfolio();
            }

            // Escape: Close modals
            if (e.key === 'Escape') {
                const modal = document.querySelector('.modal.active');
                if (modal) modal.classList.remove('active');
            }
        });

        // Tab navigation for template cards
        document.querySelectorAll('.template-card').forEach(card => {
            card.setAttribute('tabindex', '0');
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    card.click();
                }
            });
        });
    }

    initTabs() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const tabName = btn.dataset.tab;
                
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                
                btn.classList.add('active');
                document.getElementById(`${tabName}-tab`).classList.add('active');
            });
        });
    }

    async initTemplateSelection() {
        // Template data with descriptions
        this.templateDescriptions = {
            'modern': 'Clean and contemporary design',
            'minimal': 'Simple and elegant',
            'creative': 'Bold and expressive',
            'professional': 'Corporate and formal',
            'elegant': 'Purple gradient with animations',
            'dark-cyber': 'Futuristic neon design',
            'glass-morph': 'Modern glassmorphism style',
            'minimal-zen': 'Clean minimalist aesthetic',
            'neon-dreams': 'Terminal-style cyber aesthetics',
            'retro-wave': '80s synthwave vaporwave',
            'aurora-gradient': 'Animated aurora effects',
            'tech-stack': 'Grid background with tech badges',
            'brutalist': 'Bold black & white design',
            'neumorphic': 'Soft UI with shadows',
            'gradient-mesh': 'Dynamic mesh gradients',
            'particle-bg': 'Animated particles',
            'glassmorphism-pro': 'Advanced glass effects',
            'magazine-style': 'Editorial layout design',
            'portfolio-grid': 'Masonry grid layout',
            '3d-parallax': '3D parallax scrolling effects',
            'neon-cyber': 'Cyberpunk with animated particles',
            'cosmic-purple': 'Cosmic pink to purple gradients',
            'dark-minimal': 'Professional dark blue gradient',
            'editorial-clean': 'Magazine editorial style',
            'professional-dark': 'Pure black professional theme',
            'rounded-modern': 'Modern rounded design elements',
            'neon-brutalist': 'Brutalist design with neon accents',
            'swiss-minimal': 'Swiss minimalist design principles',
            'aurora-bento': 'Aurora colors with bento grid',
            'bold-typography': 'Bold typography focus',
            'catppuccin-dev': 'Catppuccin color scheme for devs',
            'clean-split': 'Clean split layout',
            'cosmic-purple': 'Cosmic purple gradients',
            'cyberpunk': 'Cyberpunk neon aesthetic',
            'editorial': 'Magazine editorial style',
            'elegant-cream': 'Elegant cream tones',
            'elegant-serif': 'Elegant serif typography',
            'floating-cards': 'Floating card design',
            'glass-dark': 'Dark glass morphism',
            'gradient-glow': 'Gradient with glow effects',
            'industrial-dark': 'Industrial dark aesthetic',
            'mono-dev': 'Monospace developer style',
            'neon-brutalist': 'Neon brutalist design',
            'playful-pop': 'Playful, colorful pop',
            'rounded-clean': 'Clean rounded design',
            'sidebar-dark': 'Dark sidebar navigation',
            'sidebar-light': 'Light sidebar navigation',
            'split-screen': 'Split screen hero layout',
            'swiss-minimal': 'Swiss minimalist design',
            'warm-earth': 'Warm earth tones'
        };

        this.templateCategories = {
            'dark': ['dark-cyber', 'neon-dreams', 'cyberpunk', 'industrial-dark', 'sidebar-dark', 'glass-dark', 'neon-brutalist', 'catppuccin-dev'],
            'light': ['minimal', 'minimal-zen', 'elegant-cream', 'warm-earth', 'sidebar-light', 'rounded-clean', 'swiss-minimal', 'clean-split'],
            'minimal': ['minimal', 'minimal-zen', 'swiss-minimal', 'clean-split', 'mono-dev'],
            'creative': ['creative', 'neon-dreams', 'retro-wave', 'aurora-gradient', 'gradient-mesh', 'particle-bg', 'cyberpunk', 'playful-pop', 'bold-typography', 'floating-cards']
        };

        this.currentSource = 'base';
        this.currentNavFilter = 'all';
        
        // Load templates from JSON
        await this.loadTemplateList();
        
        // Render initial templates
        this.renderTemplates();
        
        // Setup event listeners
        this.setupTemplateEventListeners();
    }

    async loadTemplateList() {
        try {
            const response = await fetch('template-list.json');
            this.templateList = await response.json();
        } catch (error) {
            console.log('Using default template list');
            // Fallback: generate from known templates
            this.templateList = {
                base: Object.keys(this.templateDescriptions).map(name => ({
                    file: `${name}.html`,
                    name: this.formatTemplateName(name)
                })),
                generated: []
            };
        }
    }

    formatTemplateName(filename) {
        return filename.replace(/-/g, ' ').split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }

    getTemplateDescription(templateName) {
        // Extract base name from generated templates
        const baseName = templateName.split('-hamburger')[0]
            .split('-fixed-transparent')[0]
            .split('-fixed-solid')[0]
            .split('-sidebar')[0]
            .split('-minimal')[0]
            .split('-centered')[0];
        
        return this.templateDescriptions[baseName] || 'Custom portfolio template';
    }

    renderTemplates() {
        const grid = document.getElementById('templateGrid');
        if (!grid) return;

        const templates = this.currentSource === 'base' 
            ? this.templateList.base 
            : this.templateList.generated;

        // Filter by nav style if viewing generated templates
        let filtered = templates;
        if (this.currentSource === 'generated' && this.currentNavFilter !== 'all') {
            filtered = templates.filter(t => t.file.includes(`-${this.currentNavFilter}.html`));
        }

        // Apply category filter
        const activeCategory = document.querySelector('.category-btn.active');
        if (activeCategory && activeCategory.dataset.category !== 'all') {
            const category = activeCategory.dataset.category;
            const categoryTemplates = this.templateCategories[category] || [];
            filtered = filtered.filter(t => {
                const baseName = t.file.replace('.html', '').split('-hamburger')[0]
                    .split('-fixed-transparent')[0]
                    .split('-fixed-solid')[0]
                    .split('-sidebar')[0]
                    .split('-minimal')[0]
                    .split('-centered')[0];
                return categoryTemplates.includes(baseName);
            });
        }

        // Apply search filter
        const searchInput = document.getElementById('templateSearch');
        if (searchInput && searchInput.value) {
            const searchTerm = searchInput.value.toLowerCase();
            filtered = filtered.filter(t => t.name.toLowerCase().includes(searchTerm));
        }

        // Update count
        const countEl = document.getElementById('templateCount');
        if (countEl) {
            const total = this.templateList.base.length + this.templateList.generated.length;
            countEl.textContent = `(${filtered.length} of ${total} templates)`;
        }

        // Render template cards
        grid.innerHTML = filtered.map(template => {
            const templateId = template.file.replace('.html', '');
            const description = this.getTemplateDescription(templateId);
            const folder = this.currentSource === 'base' ? 'templates' : 'templates-generated';
            
            return `
                <div class="template-card" data-template="${templateId}" data-folder="${folder}">
                    <div class="template-preview" style="background: linear-gradient(135deg, var(--primary-color, #7c3aed), var(--secondary-color, #06b6d4)); height: 100px; border-radius: 8px 8px 0 0; display: flex; align-items: center; justify-content: center;">
                        <span style="font-size: 2rem; opacity: 0.3;"><i class="fas fa-file-code"></i></span>
                    </div>
                    <h4>${template.name}</h4>
                    <p>${description}</p>
                </div>
            `;
        }).join('');

        // Reattach click handlers
        this.attachTemplateCardHandlers();
    }

    attachTemplateCardHandlers() {
        const templateCards = document.querySelectorAll('.template-card');
        
        templateCards.forEach(card => {
            card.addEventListener('click', () => {
                templateCards.forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                
                const template = card.dataset.template;
                const folder = card.dataset.folder || 'templates';
                
                this.currentTemplate = template;
                this.currentTemplateFolder = folder;
                this.portfolioData.template = template;
                
                // Apply template-specific navigation style
                if (this.templateNavStyles[template]) {
                    const navStyle = this.templateNavStyles[template];
                    this.portfolioData.theme.navigation = { ...navStyle };
                    this.updateNavigationControls();
                }
                
                this.loadPreview();
            });
        });

        // Set first template as active if none selected
        if (templateCards.length > 0 && !document.querySelector('.template-card.active')) {
            templateCards[0].classList.add('active');
            templateCards[0].click();
        }
    }

    setupTemplateEventListeners() {
        // Source toggle (Base vs Generated)
        const sourceBtns = document.querySelectorAll('.source-btn');
        sourceBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                sourceBtns.forEach(b => {
                    b.classList.remove('active');
                    b.style.background = 'white';
                    b.style.color = '#6b7280';
                    b.style.border = '2px solid #e5e7eb';
                });
                btn.classList.add('active');
                btn.style.background = '#7c3aed';
                btn.style.color = 'white';
                btn.style.border = '2px solid #7c3aed';
                
                this.currentSource = btn.dataset.source;
                
                // Show/hide nav filter
                const navFilter = document.getElementById('navStyleFilter');
                if (navFilter) {
                    navFilter.style.display = this.currentSource === 'generated' ? 'block' : 'none';
                }
                
                this.renderTemplates();
            });
        });

        // Nav style filter
        const navSelect = document.getElementById('navStyleSelect');
        if (navSelect) {
            navSelect.addEventListener('change', (e) => {
                this.currentNavFilter = e.target.value;
                this.renderTemplates();
            });
        }

        // Template search
        const templateSearch = document.getElementById('templateSearch');
        if (templateSearch) {
            templateSearch.addEventListener('input', () => {
                this.renderTemplates();
            });

            templateSearch.addEventListener('focus', (e) => {
                e.target.style.borderColor = '#7c3aed';
                e.target.style.boxShadow = '0 0 0 4px rgba(124, 58, 237, 0.1)';
            });

            templateSearch.addEventListener('blur', (e) => {
                e.target.style.borderColor = '#e5e7eb';
                e.target.style.boxShadow = 'none';
            });
        }

        // Category filter
        const categoryBtns = document.querySelectorAll('.category-btn');
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                categoryBtns.forEach(b => {
                    b.classList.remove('active');
                    b.style.background = 'white';
                    b.style.color = '#6b7280';
                    b.style.border = '1px solid #e5e7eb';
                });
                
                btn.classList.add('active');
                btn.style.background = 'linear-gradient(135deg, #7c3aed, #06b6d4)';
                btn.style.color = 'white';
                btn.style.border = 'none';
                
                this.renderTemplates();
            });
        });
    }

    initCustomization() {
        // Color inputs
        const colorInputs = {
            primaryColor: document.getElementById('primaryColor'),
            secondaryColor: document.getElementById('secondaryColor'),
            bgColor: document.getElementById('bgColor'),
            textColor: document.getElementById('textColor')
        };

        const colorTextInputs = {
            primaryColor: document.getElementById('primaryColorText'),
            secondaryColor: document.getElementById('secondaryColorText'),
            bgColor: document.getElementById('bgColorText'),
            textColor: document.getElementById('textColorText')
        };

        const colorPreviews = {
            primaryColor: document.getElementById('primaryColorPreview'),
            secondaryColor: document.getElementById('secondaryColorPreview'),
            bgColor: document.getElementById('bgColorPreview'),
            textColor: document.getElementById('textColorPreview')
        };

        // Update color preview helper
        const updateColorPreview = (key, value) => {
            if (colorPreviews[key]) {
                colorPreviews[key].style.background = value;
            }
        };

        // Initialize color inputs and sync between color picker and text input
        Object.keys(colorInputs).forEach(key => {
            const colorInput = colorInputs[key];
            const textInput = colorTextInputs[key];
            
            if (colorInput) {
                colorInput.value = this.portfolioData.theme[key];
                
                // Color picker change
                colorInput.addEventListener('input', (e) => {
                    const value = e.target.value;
                    this.portfolioData.theme[key] = value;
                    if (textInput) textInput.value = value;
                    updateColorPreview(key, value);
                    this.autoSave.save(this.portfolioData);
                    this.updatePreview();
                });
            }

            if (textInput) {
                textInput.value = this.portfolioData.theme[key];
                
                // Text input change
                textInput.addEventListener('input', (e) => {
                    const value = e.target.value;
                    // Validate hex color
                    if (/^#[0-9A-Fa-f]{6}$/.test(value) || /^#[0-9A-Fa-f]{3}$/.test(value)) {
                        this.portfolioData.theme[key] = value;
                        if (colorInput) colorInput.value = value;
                        updateColorPreview(key, value);
                        this.updatePreview();
                    }
                });

                // Format on blur
                textInput.addEventListener('blur', (e) => {
                    const value = e.target.value;
                    if (!/^#/.test(value) && /^[0-9A-Fa-f]{6}$/.test(value)) {
                        const formatted = '#' + value;
                        e.target.value = formatted;
                        this.portfolioData.theme[key] = formatted;
                        if (colorInput) colorInput.value = formatted;
                        updateColorPreview(key, formatted);
                        this.updatePreview();
                    }
                });
            }

            // Initialize preview
            updateColorPreview(key, this.portfolioData.theme[key]);
        });

        // Reset colors button
        const resetColors = document.getElementById('resetColors');
        if (resetColors) {
            resetColors.addEventListener('click', () => {
                const defaults = {
                    primaryColor: '#6366f1',
                    secondaryColor: '#8b5cf6',
                    bgColor: '#ffffff',
                    textColor: '#1f2937'
                };

                Object.keys(defaults).forEach(key => {
                    this.portfolioData.theme[key] = defaults[key];
                    if (colorInputs[key]) colorInputs[key].value = defaults[key];
                    if (colorTextInputs[key]) colorTextInputs[key].value = defaults[key];
                    updateColorPreview(key, defaults[key]);
                });

                this.updatePreview();
            });
        }

        // Dark mode toggle
        const darkMode = document.getElementById('darkMode');
        if (darkMode) {
            darkMode.addEventListener('change', (e) => {
                if (e.target.checked) {
                    // Apply dark mode colors
                    const darkColors = {
                        primaryColor: '#818cf8',
                        secondaryColor: '#a78bfa',
                        bgColor: '#111827',
                        textColor: '#f9fafb'
                    };

                    Object.keys(darkColors).forEach(key => {
                        this.portfolioData.theme[key] = darkColors[key];
                        if (colorInputs[key]) colorInputs[key].value = darkColors[key];
                        if (colorTextInputs[key]) colorTextInputs[key].value = darkColors[key];
                        updateColorPreview(key, darkColors[key]);
                    });
                } else {
                    // Reset to light mode defaults
                    const lightColors = {
                        primaryColor: '#6366f1',
                        secondaryColor: '#8b5cf6',
                        bgColor: '#ffffff',
                        textColor: '#1f2937'
                    };

                    Object.keys(lightColors).forEach(key => {
                        this.portfolioData.theme[key] = lightColors[key];
                        if (colorInputs[key]) colorInputs[key].value = lightColors[key];
                        if (colorTextInputs[key]) colorTextInputs[key].value = lightColors[key];
                        updateColorPreview(key, lightColors[key]);
                    });
                }

                this.updatePreview();
            });
        }

        // Font family
        const fontFamily = document.getElementById('fontFamily');
        if (fontFamily) {
            fontFamily.value = this.portfolioData.theme.fontFamily;
            fontFamily.addEventListener('change', (e) => {
                this.portfolioData.theme.fontFamily = e.target.value;
                this.updatePreview();
            });
        }

        // Animation style
        const animationStyle = document.getElementById('animationStyle');
        if (animationStyle) {
            animationStyle.value = this.portfolioData.theme.animationStyle;
            animationStyle.addEventListener('change', (e) => {
                this.portfolioData.theme.animationStyle = e.target.value;
                this.updatePreview();
            });
        }

        // Border radius
        const borderRadius = document.getElementById('borderRadius');
        const borderRadiusValue = document.getElementById('borderRadiusValue');
        if (borderRadius && borderRadiusValue) {
            borderRadius.value = this.portfolioData.theme.borderRadius;
            borderRadiusValue.textContent = `${this.portfolioData.theme.borderRadius}px`;
            
            borderRadius.addEventListener('input', (e) => {
                const value = e.target.value;
                this.portfolioData.theme.borderRadius = parseInt(value);
                borderRadiusValue.textContent = `${value}px`;
                this.updatePreview();
            });
        }

        // Navigation customization
        this.initNavigationCustomization();
    }

    initNavigationCustomization() {
        console.log('🧭 Initializing navigation customization...');
        const navStyle = document.getElementById('navStyle');
        const navBgColor = document.getElementById('navBgColor');
        const navBgColorText = document.getElementById('navBgColorText');
        const navTextColor = document.getElementById('navTextColor');
        const navTextColorText = document.getElementById('navTextColorText');
        const navOpacity = document.getElementById('navOpacity');
        const navOpacityValue = document.getElementById('navOpacityValue');
        const navBlur = document.getElementById('navBlur');
        const self = this;
        
        console.log('Navigation elements found:', {
            navStyle: !!navStyle,
            navBgColor: !!navBgColor,
            navTextColor: !!navTextColor,
            navOpacity: !!navOpacity,
            navBlur: !!navBlur
        });

        // Initialize navigation theme if not exists
        if (!this.portfolioData.theme.navigation) {
            this.portfolioData.theme.navigation = {
                style: 'fixed-transparent',
                bgColor: '#ffffff',
                textColor: '#1f2937',
                opacity: 0.95,
                blur: 10
            };
        }

        // Initialize values
        if (navStyle) {
            navStyle.value = this.portfolioData.theme.navigation.style;
            navStyle.onchange = function(e) {
                console.log('📱 Navigation style changed to:', e.target.value);
                self.portfolioData.theme.navigation.style = e.target.value;
                self.autoSave.save(self.portfolioData);
                self.loadPreview(); // Force full reload instead of just update
            };
            console.log('✅ Navigation style listener attached');
        }

        // Navigation background color
        if (navBgColor && navBgColorText) {
            navBgColor.value = this.portfolioData.theme.navigation.bgColor;
            navBgColorText.value = this.portfolioData.theme.navigation.bgColor;

            navBgColor.addEventListener('input', (e) => {
                const color = e.target.value;
                this.portfolioData.theme.navigation.bgColor = color;
                navBgColorText.value = color;
                this.autoSave.save(this.portfolioData);
                this.updatePreview();
            });

            navBgColorText.addEventListener('input', (e) => {
                const color = e.target.value;
                if (/^#[0-9A-F]{6}$/i.test(color)) {
                    this.portfolioData.theme.navigation.bgColor = color;
                    navBgColor.value = color;
                    this.updatePreview();
                }
            });
        }

        // Navigation text color
        if (navTextColor && navTextColorText) {
            navTextColor.value = this.portfolioData.theme.navigation.textColor;
            navTextColorText.value = this.portfolioData.theme.navigation.textColor;

            navTextColor.addEventListener('input', (e) => {
                const color = e.target.value;
                this.portfolioData.theme.navigation.textColor = color;
                navTextColorText.value = color;
                this.updatePreview();
            });

            navTextColorText.addEventListener('input', (e) => {
                const color = e.target.value;
                if (/^#[0-9A-F]{6}$/i.test(color)) {
                    this.portfolioData.theme.navigation.textColor = color;
                    navTextColor.value = color;
                    this.updatePreview();
                }
            });
        }

        // Navigation opacity
        if (navOpacity && navOpacityValue) {
            navOpacity.value = this.portfolioData.theme.navigation.opacity;
            navOpacityValue.textContent = `${this.portfolioData.theme.navigation.opacity}%`;

            navOpacity.addEventListener('input', (e) => {
                const value = e.target.value;
                this.portfolioData.theme.navigation.opacity = parseInt(value);
                navOpacityValue.textContent = `${value}%`;
                this.updatePreview();
            });
        }

        // Navigation blur
        if (navBlur) {
            navBlur.checked = this.portfolioData.theme.navigation.blur;
            navBlur.addEventListener('change', (e) => {
                this.portfolioData.theme.navigation.blur = e.target.checked;
                this.updatePreview();
            });
        }

        // Mobile responsive navigation
        const navMobileResponsive = document.getElementById('navMobileResponsive');
        if (navMobileResponsive) {
            navMobileResponsive.checked = this.portfolioData.theme.navigation.mobileResponsive !== false;
            navMobileResponsive.addEventListener('change', (e) => {
                this.portfolioData.theme.navigation.mobileResponsive = e.target.checked;
                this.updatePreview();
            });
        }
    }

    updateNavigationControls() {
        const navStyle = document.getElementById('navStyle');
        const navBgColor = document.getElementById('navBgColor');
        const navBgColorText = document.getElementById('navBgColorText');
        const navTextColor = document.getElementById('navTextColor');
        const navTextColorText = document.getElementById('navTextColorText');
        const navOpacity = document.getElementById('navOpacity');
        const navOpacityValue = document.getElementById('navOpacityValue');
        const navBlur = document.getElementById('navBlur');
        const navMobileResponsive = document.getElementById('navMobileResponsive');

        const nav = this.portfolioData.theme.navigation;

        if (navStyle) navStyle.value = nav.style;
        if (navBgColor) navBgColor.value = nav.bgColor;
        if (navBgColorText) navBgColorText.value = nav.bgColor;
        if (navTextColor) navTextColor.value = nav.textColor;
        if (navTextColorText) navTextColorText.value = nav.textColor;
        if (navOpacity) navOpacity.value = nav.opacity;
        if (navOpacityValue) navOpacityValue.textContent = `${nav.opacity}%`;
        if (navBlur) navBlur.checked = nav.blur;
        if (navMobileResponsive) navMobileResponsive.checked = nav.mobileResponsive !== false;
    }

    initContentEditing() {
        // Personal info inputs with validation
        const personalInfoInputs = {
            fullName: document.getElementById('fullName'),
            jobTitle: document.getElementById('jobTitle'),
            bio: document.getElementById('bio'),
            email: document.getElementById('email'),
            phone: document.getElementById('phone'),
            location: document.getElementById('location')
        };

        // Debounced update to improve performance
        const debouncedUpdate = debounce(() => this.updatePreview(), 500);

        Object.keys(personalInfoInputs).forEach(key => {
            const input = personalInfoInputs[key];
            if (input) {
                input.value = this.portfolioData.personalInfo[key];
                
                input.addEventListener('input', (e) => {
                    FormValidator.clearFieldError(input);
                    this.portfolioData.personalInfo[key] = e.target.value;
                    this.autoSave.save(this.portfolioData);
                    debouncedUpdate();
                });

                // Validation on blur
                input.addEventListener('blur', (e) => {
                    const value = e.target.value.trim();
                    
                    if (key === 'email' && value && !FormValidator.validateEmail(value)) {
                        FormValidator.showFieldError(input, 'Please enter a valid email address');
                    } else if (key === 'phone' && value && !FormValidator.validatePhone(value)) {
                        FormValidator.showFieldError(input, 'Please enter a valid phone number');
                    } else if (key === 'fullName' && value && value.length < 2) {
                        FormValidator.showFieldError(input, 'Name must be at least 2 characters');
                    } else {
                        FormValidator.clearFieldError(input);
                    }
                });
            }
        });

        // Social links with URL validation
        const socialInputs = {
            linkedin: document.getElementById('linkedin'),
            github: document.getElementById('github'),
            twitter: document.getElementById('twitter'),
            website: document.getElementById('website')
        };

        Object.keys(socialInputs).forEach(key => {
            const input = socialInputs[key];
            if (input) {
                input.value = this.portfolioData.socialLinks[key];
                
                input.addEventListener('input', (e) => {
                    FormValidator.clearFieldError(input);
                    this.portfolioData.socialLinks[key] = e.target.value;
                    this.autoSave.save(this.portfolioData);
                    debouncedUpdate();
                });

                // URL validation on blur
                input.addEventListener('blur', (e) => {
                    const value = e.target.value.trim();
                    if (value && !FormValidator.validateURL(value)) {
                        FormValidator.showFieldError(input, 'Please enter a valid URL (include https://)');
                    } else {
                        FormValidator.clearFieldError(input);
                    }
                });
            }
        });

        // Profile picture
        const profilePic = document.getElementById('profilePic');
        const profilePreview = document.getElementById('profilePreview');
        
        if (profilePic && profilePreview) {
            profilePic.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        const img = document.createElement('img');
                        img.src = event.target.result;
                        profilePreview.innerHTML = '';
                        profilePreview.appendChild(img);
                        
                        this.portfolioData.personalInfo.profilePic = event.target.result;
                        this.updatePreview();
                    };
                    reader.readAsDataURL(file);
                }
            });
        }
    }

    initSectionManagement() {
        console.log('📋 Initializing section management...');
        const sectionCheckboxes = document.querySelectorAll('.section-item input[type="checkbox"]');
        
            sectionCheckboxes.forEach(checkbox => {
            const sectionName = checkbox.id.replace('section-', '');
            
            checkbox.addEventListener('change', (e) => {
                this.portfolioData.sections[sectionName].enabled = e.target.checked;
                this.autoSave.save(this.portfolioData);
                this.updatePreview();
            });
        });        // Add custom section button
        const addSectionBtn = document.getElementById('addSectionBtn');
        console.log('Add Section Button found:', !!addSectionBtn);
        
        if (addSectionBtn) {
            // Remove any existing listeners and add fresh one
            addSectionBtn.onclick = null;
            addSectionBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('➕ Add Section button clicked!');
                
                const sectionName = prompt('Enter section name:');
                if (sectionName && sectionName.trim()) {
                    const sectionKey = sectionName.toLowerCase().replace(/\s+/g, '-');
                    
                    // Add to portfolioData
                    if (!this.portfolioData.sections[sectionKey]) {
                        this.portfolioData.sections[sectionKey] = {
                            enabled: true,
                            order: Object.keys(this.portfolioData.sections).length + 1
                        };
                        
                        // Add to UI
                        const sectionsGrid = document.querySelector('.sections-list');
                        if (sectionsGrid) {
                            const sectionItem = document.createElement('div');
                            sectionItem.className = 'section-item';
                            sectionItem.dataset.section = sectionKey;
                            sectionItem.innerHTML = `
                                <input type="checkbox" id="section-${sectionKey}" checked>
                                <label for="section-${sectionKey}">${sectionName}</label>
                                <button class="btn-icon" onclick="editSection('${sectionKey}')"><i class="fas fa-edit"></i></button>
                            `;
                            sectionsGrid.appendChild(sectionItem);
                            
                            // Add event listener to new checkbox
                            const newCheckbox = sectionItem.querySelector('input');
                            newCheckbox.addEventListener('change', (e) => {
                                this.portfolioData.sections[sectionKey].enabled = e.target.checked;
                                this.updatePreview();
                            });
                        }
                        
                        this.updatePreview();
                        alert(`Section "${sectionName}" added successfully!`);
                    } else {
                        alert('Section already exists!');
                    }
                }
            });
            console.log('✅ Add Section button listener attached');
        } else {
            console.error('❌ Add Section button not found!');
        }
    }

    initPreviewControls() {
        console.log('📱 Initializing preview controls...');
        const desktopView = document.getElementById('desktopView');
        const tabletView = document.getElementById('tabletView');
        const mobileView = document.getElementById('mobileView');
        const previewFrame = document.getElementById('previewFrame');
        const previewContainer = document.querySelector('.preview-container');
        const deviceIndicator = document.getElementById('deviceIndicator');
        
        console.log('Preview elements found:', {
            desktopView: !!desktopView,
            tabletView: !!tabletView,
            mobileView: !!mobileView,
            previewFrame: !!previewFrame,
            deviceIndicator: !!deviceIndicator
        });
        
        if (!previewFrame) {
            console.error('❌ Preview frame not found!');
            return;
        }
        
        const viewButtons = [desktopView, tabletView, mobileView];
        const self = this;
        
        if (desktopView) {
            desktopView.onclick = function(e) {
                e.preventDefault();
                console.log('🖥️ Desktop view clicked');
                self.setActiveView(desktopView, viewButtons);
                previewFrame.classList.remove('tablet-view', 'mobile-view');
                previewFrame.style.maxWidth = '100%';
                previewFrame.style.width = '100%';
                previewFrame.style.height = '100%';
                previewFrame.style.minHeight = '800px';
                
                if (deviceIndicator) {
                    deviceIndicator.innerHTML = '<i class="fas fa-desktop" style="margin-right: 0.25rem;"></i> Desktop View - Full Width';
                }
                
                if (previewContainer) {
                    previewContainer.scrollTop = 0;
                }
            };
            console.log('✅ Desktop view listener attached');
        }
        
        if (tabletView) {
            tabletView.onclick = function(e) {
                e.preventDefault();
                console.log('📱 Tablet view clicked');
                self.setActiveView(tabletView, viewButtons);
                previewFrame.classList.remove('mobile-view');
                previewFrame.classList.add('tablet-view');
                previewFrame.style.maxWidth = '768px';
                previewFrame.style.width = '768px';
                previewFrame.style.height = '1024px';
                previewFrame.style.minHeight = '1024px';
                
                if (deviceIndicator) {
                    deviceIndicator.innerHTML = '<i class="fas fa-tablet-alt" style="margin-right: 0.25rem;"></i> Tablet View - 768px × 1024px';
                }
                
                if (previewContainer) {
                    previewContainer.scrollTop = 0;
                }
            };
            console.log('✅ Tablet view listener attached');
        }
        
        if (mobileView) {
            mobileView.onclick = function(e) {
                e.preventDefault();
                console.log('📱 Mobile view clicked');
                self.setActiveView(mobileView, viewButtons);
                previewFrame.classList.remove('tablet-view');
                previewFrame.classList.add('mobile-view');
                previewFrame.style.maxWidth = '375px';
                previewFrame.style.width = '375px';
                previewFrame.style.height = '812px';
                previewFrame.style.minHeight = '812px';
                
                if (deviceIndicator) {
                    deviceIndicator.innerHTML = '<i class="fas fa-mobile-alt" style="margin-right: 0.25rem;"></i> Mobile View - 375px × 812px';
                }
                
                if (previewContainer) {
                    previewContainer.scrollTop = 0;
                }
            };
            console.log('✅ Mobile view listener attached');
        }

        // Set desktop as default
        if (desktopView) {
            desktopView.classList.add('active');
        }
        
        console.log('✅ Preview controls initialized');
    }

    setActiveView(activeButton, allButtons) {
        allButtons.forEach(btn => btn?.classList.remove('active'));
        activeButton?.classList.add('active');
    }

    initExportSave() {
        const saveBtn = document.getElementById('saveBtn');
        const exportBtn = document.getElementById('exportBtn');
        const resetBtn = document.getElementById('resetBtn');

        saveBtn?.addEventListener('click', () => this.savePortfolio());
        resetBtn?.addEventListener('click', () => this.resetPortfolio());
        exportBtn?.addEventListener('click', () => this.exportPortfolio());
    }

    initModal() {
        const modal = document.getElementById('sectionModal');
        const closeModal = document.getElementById('closeModal');
        const cancelModal = document.getElementById('cancelModal');

        closeModal?.addEventListener('click', () => {
            modal?.classList.remove('active');
        });

        cancelModal?.addEventListener('click', () => {
            modal?.classList.remove('active');
        });

        // Close modal when clicking outside
        modal?.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }

    loadPreview() {
        const previewFrame = document.getElementById('previewFrame');
        if (!previewFrame) return;

        // Use folder stored on card if available, otherwise detect from template name
        let templatePath;
        if (this.currentTemplateFolder) {
            templatePath = `${this.currentTemplateFolder}/${this.currentTemplate}.html`;
        } else {
            // Determine if template is generated (contains nav style suffix) or base
            const navStyles = ['hamburger', 'fixed-transparent', 'fixed-solid', 'sidebar', 'minimal', 'centered'];
            const isGenerated = navStyles.some(style => this.currentTemplate.endsWith('-' + style));
            templatePath = isGenerated 
                ? `templates-generated/${this.currentTemplate}.html`
                : `templates/${this.currentTemplate}.html`;
        }

        // Load template HTML
        fetch(templatePath)
            .then(response => {
                if (!response.ok) {
                    // Try alternate path if first fails
                    const altPath = isGenerated 
                        ? `templates/${this.currentTemplate}.html`
                        : `templates-generated/${this.currentTemplate}.html`;
                    return fetch(altPath).then(r => r.text());
                }
                return response.text();
            })
            .then(html => {
                const doc = previewFrame.contentDocument || previewFrame.contentWindow.document;
                
                // Clear existing content first to avoid variable conflicts
                doc.open();
                doc.write('<!DOCTYPE html><html><head></head><body>Loading...</body></html>');
                doc.close();
                
                // Small delay then load actual content
                setTimeout(() => {
                    doc.open();
                    doc.write(this.injectData(html));
                    doc.close();
                    
                    // Apply theme customization after template loads
                    setTimeout(() => {
                        this.applyThemeCustomization(doc);
                    }, 100);
                }, 50);
            })
            .catch(error => {
                console.error('Error loading template:', error);
                // Load fallback template
                this.loadFallbackTemplate(previewFrame);
            });
    }

    loadFallbackTemplate(previewFrame) {
        const doc = previewFrame.contentDocument || previewFrame.contentWindow.document;
        const html = this.generateFallbackTemplate();
        doc.open();
        doc.write(html);
        doc.close();
    }

    updatePreview() {
        const previewFrame = document.getElementById('previewFrame');
        if (!previewFrame) return;

        const doc = previewFrame.contentDocument || previewFrame.contentWindow.document;
        if (!doc || !doc.body) {
            this.loadPreview();
            return;
        }

        // Apply theme customization dynamically
        this.applyThemeCustomization(doc);
    }

    applyThemeCustomization(doc) {
        const { primaryColor, secondaryColor, bgColor, textColor, fontFamily, borderRadius, navigation } = this.portfolioData.theme;
        
        // Remove existing custom style if present
        const existingStyle = doc.getElementById('custom-theme-style');
        if (existingStyle) {
            existingStyle.remove();
        }

        // Remove existing hamburger menu if present
        const existingHamburger = doc.getElementById('custom-hamburger-menu');
        if (existingHamburger) {
            existingHamburger.remove();
        }

        // Calculate navigation opacity as decimal
        const navOpacityDecimal = navigation.opacity / 100;
        
        // Build navigation styles based on selected style
        let navigationCSS = '';
        
        switch(navigation.style) {
            case 'hamburger':
                // Hamburger menu is now handled by switchDeviceView() when switching to tablet/mobile
                navigationCSS = `
                    nav, header, .navbar, .nav {
                        position: fixed !important;
                        top: 0 !important;
                        width: 100% !important;
                        background: ${navigation.bgColor} !important;
                        color: ${navigation.textColor} !important;
                        z-index: 1000 !important;
                        padding: 1rem 2rem !important;
                        display: flex !important;
                        justify-content: space-between !important;
                        align-items: center !important;
                    }
                    .nav-links, .navbar-nav, .nav-list {
                        position: fixed !important;
                        top: 0 !important;
                        right: -100% !important;
                        height: 100vh !important;
                        width: 300px !important;
                        max-width: 80vw !important;
                        background: ${navigation.bgColor} !important;
                        ${navigation.blur ? 'backdrop-filter: blur(20px) !important; -webkit-backdrop-filter: blur(20px) !important;' : ''}
                        flex-direction: column !important;
                        padding: 4rem 2rem !important;
                        gap: 2rem !important;
                        transition: right 0.3s ease !important;
                        box-shadow: -5px 0 15px rgba(0,0,0,0.2) !important;
                        z-index: 1001 !important;
                    }
                    .nav-links.active, .navbar-nav.active, .nav-list.active {
                        right: 0 !important;
                    }
                    .nav-links a, .navbar-nav a, .nav-list a {
                        font-size: 1.2rem !important;
                        padding: 0.75rem 0 !important;
                    }
                `;
                break;
            
            case 'fixed-transparent':
                navigationCSS = `
                    nav, header, .navbar, .nav {
                        position: fixed !important;
                        top: 0 !important;
                        width: 100% !important;
                        background: ${navigation.bgColor}${Math.round(navOpacityDecimal * 255).toString(16).padStart(2, '0')} !important;
                        ${navigation.blur ? 'backdrop-filter: blur(10px) !important; -webkit-backdrop-filter: blur(10px) !important;' : ''}
                        color: ${navigation.textColor} !important;
                        z-index: 1000 !important;
                    }
                `;
                break;
                
            case 'fixed-solid':
                navigationCSS = `
                    nav, header, .navbar, .nav {
                        position: fixed !important;
                        top: 0 !important;
                        width: 100% !important;
                        background: ${navigation.bgColor} !important;
                        color: ${navigation.textColor} !important;
                        z-index: 1000 !important;
                        box-shadow: 0 2px 10px rgba(0,0,0,0.1) !important;
                    }
                `;
                break;
                
            case 'side':
                navigationCSS = `
                    nav, header, .navbar, .nav {
                        position: fixed !important;
                        left: 0 !important;
                        top: 0 !important;
                        height: 100vh !important;
                        width: 250px !important;
                        background: ${navigation.bgColor} !important;
                        color: ${navigation.textColor} !important;
                        ${navigation.blur ? 'backdrop-filter: blur(10px) !important; -webkit-backdrop-filter: blur(10px) !important;' : ''}
                        z-index: 1000 !important;
                        flex-direction: column !important;
                    }
                    body {
                        margin-left: 250px !important;
                    }
                    @media (max-width: 768px) {
                        nav, header, .navbar, .nav {
                            width: 200px !important;
                        }
                        body {
                            margin-left: 200px !important;
                        }
                    }
                `;
                break;
                
            case 'minimal':
                navigationCSS = `
                    nav, header, .navbar, .nav {
                        background: transparent !important;
                        color: ${navigation.textColor} !important;
                        border: none !important;
                        box-shadow: none !important;
                    }
                `;
                break;
                
            case 'centered':
                navigationCSS = `
                    nav, header, .navbar, .nav {
                        background: ${navigation.bgColor}${Math.round(navOpacityDecimal * 255).toString(16).padStart(2, '0')} !important;
                        ${navigation.blur ? 'backdrop-filter: blur(10px) !important; -webkit-backdrop-filter: blur(10px) !important;' : ''}
                        color: ${navigation.textColor} !important;
                        text-align: center !important;
                        justify-content: center !important;
                    }
                    .nav-links, .navbar-nav, .nav-list {
                        justify-content: center !important;
                    }
                `;
                break;
                
            default: // 'default'
                navigationCSS = `
                    nav, header, .navbar, .nav {
                        background: ${navigation.bgColor} !important;
                        color: ${navigation.textColor} !important;
                    }
                `;
        }
        
        // Note: Hamburger menu is now handled by switchDeviceView() for device preview
        // The injectResponsiveHamburger is removed to prevent non-functional fixed hamburger

        // Create and inject custom CSS for theme customization
        const customCSS = `
            <style id="custom-theme-style">
                /* Override primary colors */
                body {
                    font-family: ${fontFamily} !important;
                }
                
                /* Navigation customization */
                ${navigationCSS}
                
                nav a, header a, .navbar a, .nav a, .nav-link {
                    color: ${navigation.textColor} !important;
                }
                
                nav a:hover, header a:hover, .navbar a:hover, .nav a:hover, .nav-link:hover {
                    color: ${primaryColor} !important;
                    opacity: 0.8 !important;
                }
                
                /* Buttons and CTAs */
                .btn-primary, .cyber-btn-primary, .glass-btn-primary, .minimal-btn-primary, 
                .neon-btn, .retro-btn, .btn.primary {
                    background: ${primaryColor} !important;
                    border-color: ${primaryColor} !important;
                }
                
                /* Secondary buttons */
                .btn-secondary, .cyber-btn-secondary, .glass-btn-secondary, 
                .minimal-btn-secondary, .btn.ghost {
                    border-color: ${secondaryColor} !important;
                    color: ${secondaryColor} !important;
                }
                
                /* Accent elements */
                .hero-badge, .cyber-badge, .hero-title span, .pill, .tag, .skill-pill,
                .tech-pill, .minimal-tag, .retro-badge {
                    background: linear-gradient(135deg, ${primaryColor}, ${secondaryColor}) !important;
                }
                
                /* Borders and outlines */
                .content-box, .glass-container, .neon-container, .retro-container,
                .minimal-container, .terminal-window {
                    border-color: ${primaryColor} !important;
                }
                
                /* Cards */
                .skill-card, .project-card, .stat-card, .cyber-card, .glass-card,
                .neon-card, .retro-card, .minimal-card {
                    border-radius: ${borderRadius}px !important;
                }
                
                /* Hover effects for cards */
                .skill-card:hover, .project-card:hover, .cyber-card:hover,
                .glass-card:hover, .neon-card:hover, .retro-card:hover,
                .minimal-card:hover {
                    border-color: ${secondaryColor} !important;
                }
                
                /* Links */
                .social-link:hover, .social-cyber-link:hover,
                .social-glass-link:hover, .social-minimal-link:hover {
                    color: ${primaryColor} !important;
                }
                
                /* Stat numbers and highlights */
                .stat-number, .stat-num, .stat-value, .stat-cyber .stat-num {
                    color: ${primaryColor} !important;
                }
                
                /* Section titles */
                .section-title, h2 {
                    color: ${primaryColor} !important;
                }
                
                /* Input focus states */
                .form-group input:focus, .form-group textarea:focus,
                .contact-input:focus, .contact-textarea:focus,
                .cyber-input:focus, .cyber-textarea:focus,
                .glass-input:focus, .glass-textarea:focus,
                .minimal-input:focus, .minimal-textarea:focus,
                .neon-input:focus, .neon-textarea:focus,
                .retro-input:focus, .retro-textarea:focus {
                    border-color: ${primaryColor} !important;
                    box-shadow: 0 0 0 3px ${primaryColor}33 !important;
                }
                
                /* Profile image borders */
                .profile-circle, .profile-glass, .profile-hex, .profile-neon,
                .profile-retro, .profile-minimal {
                    border-color: ${primaryColor} !important;
                }
                
                /* Gradient overlays */
                .hero-grid::before, .about-grid::before {
                    background: linear-gradient(135deg, ${primaryColor}22, ${secondaryColor}22) !important;
                }
                
                /* Custom border radius application */
                .btn, .card, .input, .textarea, button, input, textarea,
                .cyber-btn, .glass-btn, .minimal-btn, .neon-btn, .retro-btn {
                    border-radius: ${borderRadius}px !important;
                }
                
                /* Neon glow effects for cyber themes */
                .cyber-badge, .terminal-window, .neon-btn, .stat-neon,
                .profile-neon, .neon-card {
                    box-shadow: 0 0 20px ${primaryColor}66 !important;
                }
                
                /* Glass morphism tints */
                .glass, .glass-dark, .glass-btn, .glass-card {
                    background: ${primaryColor}11 !important;
                    backdrop-filter: blur(20px) !important;
                }
                
                /* Base responsive fixes for all templates */
                @media (max-width: 968px) {
                    body {
                        font-size: 14px !important;
                        overflow-x: hidden !important;
                    }
                    .container {
                        padding-left: 1rem !important;
                        padding-right: 1rem !important;
                    }
                    h1, .hero-title {
                        font-size: 2.5rem !important;
                    }
                    h2, .section-title {
                        font-size: 2rem !important;
                    }
                    .hero, .hero-section {
                        flex-direction: column !important;
                        min-height: auto !important;
                        padding: 3rem 0 !important;
                    }
                    .hero-content {
                        text-align: center !important;
                    }
                    .profile-circle, .profile-image, .hero-image {
                        width: 250px !important;
                        height: 250px !important;
                        margin: 0 auto !important;
                    }
                    .cta-buttons, .hero-buttons {
                        flex-direction: column !important;
                        width: 100% !important;
                    }
                    .btn, .cyber-btn, .glass-btn, .minimal-btn, .neon-btn, .retro-btn {
                        width: 100% !important;
                        justify-content: center !important;
                    }
                }
                
                @media (max-width: 768px) {
                    h1, .hero-title {
                        font-size: 2rem !important;
                    }
                    h2, .section-title {
                        font-size: 1.5rem !important;
                    }
                    .skills-grid, .projects-grid, .stats-grid {
                        grid-template-columns: 1fr !important;
                        gap: 1rem !important;
                    }
                    .about-content, .about-grid {
                        grid-template-columns: 1fr !important;
                    }
                    section, .section {
                        padding: 3rem 0 !important;
                    }
                    .profile-circle, .profile-image, .hero-image {
                        width: 200px !important;
                        height: 200px !important;
                    }
                }
                
                @media (max-width: 480px) {
                    body {
                        font-size: 13px !important;
                    }
                    h1, .hero-title {
                        font-size: 1.75rem !important;
                    }
                    h2, .section-title {
                        font-size: 1.25rem !important;
                    }
                    .container {
                        padding-left: 0.75rem !important;
                        padding-right: 0.75rem !important;
                    }
                    .btn, button {
                        padding: 0.75rem 1.5rem !important;
                        font-size: 0.9rem !important;
                    }
                }
            </style>
        `;

        // Inject the custom CSS into the iframe document
        if (doc.head) {
            doc.head.insertAdjacentHTML('beforeend', customCSS);
        }
    }
    
    // Note: Hamburger menu injection is now handled by the global switchDeviceView() function
    // which directly injects hamburger CSS when switching to tablet/mobile views

    injectData(html) {
        // Replace placeholders with actual data
        let injected = html;
        
        // Personal info
        injected = injected.replace(/{{fullName}}/g, this.portfolioData.personalInfo.fullName);
        injected = injected.replace(/{{jobTitle}}/g, this.portfolioData.personalInfo.jobTitle);
        injected = injected.replace(/{{bio}}/g, this.portfolioData.personalInfo.bio);
        injected = injected.replace(/{{email}}/g, this.portfolioData.personalInfo.email);
        injected = injected.replace(/{{phone}}/g, this.portfolioData.personalInfo.phone);
        injected = injected.replace(/{{location}}/g, this.portfolioData.personalInfo.location);
        injected = injected.replace(/{{profilePic}}/g, this.portfolioData.personalInfo.profilePic || 'https://via.placeholder.com/200');
        
        // Social links
        injected = injected.replace(/{{linkedin}}/g, this.portfolioData.socialLinks.linkedin);
        injected = injected.replace(/{{github}}/g, this.portfolioData.socialLinks.github);
        injected = injected.replace(/{{twitter}}/g, this.portfolioData.socialLinks.twitter);
        injected = injected.replace(/{{website}}/g, this.portfolioData.socialLinks.website);
        
        // Theme colors
        injected = injected.replace(/{{primaryColor}}/g, this.portfolioData.theme.primaryColor);
        injected = injected.replace(/{{secondaryColor}}/g, this.portfolioData.theme.secondaryColor);
        injected = injected.replace(/{{bgColor}}/g, this.portfolioData.theme.bgColor);
        injected = injected.replace(/{{textColor}}/g, this.portfolioData.theme.textColor);
        injected = injected.replace(/{{fontFamily}}/g, this.portfolioData.theme.fontFamily);
        injected = injected.replace(/{{borderRadius}}/g, this.portfolioData.theme.borderRadius + 'px');
        injected = injected.replace(/{{animationStyle}}/g, this.portfolioData.theme.animationStyle);
        
        return injected;
    }

    generateFallbackTemplate() {
        return `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>${this.portfolioData.personalInfo.fullName} - Portfolio</title>
                <style>
                    ${this.generateTemplateCSS()}
                </style>
            </head>
            <body>
                ${this.generateTemplateHTML()}
            </body>
            </html>
        `;
    }

    generateTemplateCSS() {
        const { primaryColor, secondaryColor, bgColor, textColor, fontFamily, borderRadius } = this.portfolioData.theme;
        
        return `
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
                font-family: ${fontFamily};
                color: ${textColor};
                line-height: 1.6;
                background: ${bgColor};
            }
            .container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
            section { padding: 4rem 0; }
            h1, h2, h3 { margin-bottom: 1rem; }
            .hero {
                min-height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
                text-align: center;
                background: linear-gradient(135deg, ${primaryColor}, ${secondaryColor});
                color: white;
            }
            .hero h1 { font-size: 3rem; margin-bottom: 0.5rem; }
            .hero .job-title { font-size: 1.5rem; opacity: 0.9; }
            .profile-pic {
                width: 200px;
                height: 200px;
                border-radius: 50%;
                object-fit: cover;
                margin-bottom: 2rem;
                border: 5px solid white;
            }
            .section-title {
                font-size: 2.5rem;
                text-align: center;
                margin-bottom: 3rem;
                color: ${primaryColor};
            }
            .skills-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 1.5rem;
            }
            .skill-item {
                padding: 1.5rem;
                background: white;
                border-radius: ${borderRadius}px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            .skill-name { font-weight: 600; margin-bottom: 0.5rem; }
            .skill-bar {
                height: 8px;
                background: #e5e7eb;
                border-radius: 4px;
                overflow: hidden;
            }
            .skill-progress {
                height: 100%;
                background: ${primaryColor};
                transition: width 0.3s;
            }
            .contact-info {
                text-align: center;
                padding: 3rem;
                background: white;
                border-radius: ${borderRadius}px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            .social-links {
                display: flex;
                gap: 1rem;
                justify-content: center;
                margin-top: 2rem;
            }
            .social-link {
                width: 50px;
                height: 50px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: ${primaryColor};
                color: white;
                border-radius: 50%;
                text-decoration: none;
                transition: transform 0.2s;
            }
            .social-link:hover { transform: translateY(-3px); }
        `;
    }

    generateTemplateHTML() {
        const { personalInfo, socialLinks, skills, sections } = this.portfolioData;
        let html = '';

        if (sections.hero.enabled) {
            html += `
                <section class="hero">
                    <div class="container">
                        ${personalInfo.profilePic ? `<img src="${personalInfo.profilePic}" alt="${personalInfo.fullName}" class="profile-pic">` : ''}
                        <h1>${personalInfo.fullName}</h1>
                        <p class="job-title">${personalInfo.jobTitle}</p>
                    </div>
                </section>
            `;
        }

        if (sections.about.enabled) {
            html += `
                <section id="about">
                    <div class="container">
                        <h2 class="section-title">About Me</h2>
                        <p style="text-align: center; max-width: 800px; margin: 0 auto; font-size: 1.125rem;">${personalInfo.bio}</p>
                    </div>
                </section>
            `;
        }

        if (sections.skills.enabled && skills.length > 0) {
            html += `
                <section id="skills" style="background: #f9fafb;">
                    <div class="container">
                        <h2 class="section-title">Skills</h2>
                        <div class="skills-grid">
                            ${skills.map(skill => `
                                <div class="skill-item">
                                    <div class="skill-name">${skill.name}</div>
                                    <div class="skill-bar">
                                        <div class="skill-progress" style="width: ${skill.level}%"></div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </section>
            `;
        }

        if (sections.contact.enabled) {
            html += `
                <section id="contact">
                    <div class="container">
                        <h2 class="section-title">Get In Touch</h2>
                        <div class="contact-info">
                            <p><strong>Email:</strong> ${personalInfo.email}</p>
                            <p><strong>Phone:</strong> ${personalInfo.phone}</p>
                            <p><strong>Location:</strong> ${personalInfo.location}</p>
                            <div class="social-links">
                                ${socialLinks.linkedin ? `<a href="${socialLinks.linkedin}" class="social-link" target="_blank">in</a>` : ''}
                                ${socialLinks.github ? `<a href="${socialLinks.github}" class="social-link" target="_blank">gh</a>` : ''}
                                ${socialLinks.twitter ? `<a href="${socialLinks.twitter}" class="social-link" target="_blank">tw</a>` : ''}
                            </div>
                        </div>
                    </div>
                </section>
            `;
        }

        return html;
    }

    async savePortfolio() {
        try {
            // Save to localStorage (auto-save is already doing this, but this is explicit)
            this.autoSave.save(this.portfolioData);
            
            // Also try to save to server if PHP backend is available
            try {
                const formData = new FormData();
                formData.append('portfolioData', JSON.stringify(this.portfolioData));
                
                const response = await fetch('php/save-portfolio.php', {
                    method: 'POST',
                    body: formData
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert('✅ Portfolio saved successfully!\n\nYour portfolio has been saved to:\n• Browser storage (auto-save)\n• Server database (backup)');
                    return;
                }
            } catch (serverError) {
                // Server save failed, but localStorage worked
                console.log('Server save not available, using localStorage only');
            }
            
            // If we got here, localStorage save worked
            alert('✅ Portfolio saved successfully!\n\nYour portfolio has been saved to browser storage.\nChanges are automatically saved as you edit.');
            
        } catch (error) {
            console.error('Save error:', error);
            alert('❌ Error saving portfolio.\n\nPlease try again or export your work to be safe.');
        }
    }

    resetPortfolio() {
        if (!confirm('⚠️ Are you sure you want to reset everything?\n\nThis will:\n• Clear all your personal information\n• Reset all customizations to default\n• Clear auto-saved data\n• Reset to the default template\n\nThis action cannot be undone!')) {
            return;
        }

        // Clear localStorage
        this.autoSave.clear();

        // Reset to default data
        this.portfolioData = {
            personalInfo: {
                fullName: 'Your Name',
                jobTitle: 'Your Job Title',
                email: 'your.email@example.com',
                phone: '+1 234 567 8900',
                location: 'Your City, Country',
                bio: 'A brief description about yourself and your professional background.',
                profilePic: 'assets/images/default-avatar.png'
            },
            socialLinks: {
                github: 'https://github.com/yourusername',
                linkedin: 'https://linkedin.com/in/yourusername',
                twitter: 'https://twitter.com/yourusername',
                website: 'https://yourwebsite.com'
            },
            theme: {
                primaryColor: '#6366f1',
                secondaryColor: '#8b5cf6',
                bgColor: '#ffffff',
                textColor: '#1f2937',
                borderRadius: 8,
                fontFamily: 'Inter, sans-serif'
            },
            navigation: {
                style: 'top',
                bgColor: '#ffffff',
                textColor: '#1f2937',
                opacity: 95,
                blur: true
            },
            sections: {
                hero: { enabled: true, title: 'Hero', order: 0 },
                about: { enabled: true, title: 'About', order: 1 },
                skills: { enabled: true, title: 'Skills', order: 2 },
                experience: { enabled: true, title: 'Experience', order: 3 },
                projects: { enabled: true, title: 'Projects', order: 4 },
                education: { enabled: true, title: 'Education', order: 5 },
                contact: { enabled: true, title: 'Contact', order: 6 }
            }
        };

        // Reset template to first one
        this.currentTemplate = null;

        // Reload the page to reset everything
        setTimeout(() => {
            location.reload();
        }, 500);
    }

    async exportPortfolio() {
        try {
            const previewIframe = document.getElementById('previewFrame');
            let htmlContent = null;
            
            console.log('🔍 Attempting to export portfolio...');
            console.log('Iframe found:', !!previewIframe);
            
            if (!previewIframe) {
                alert('⚠️ Preview iframe not found!\n\nPlease select a template first.');
                return;
            }
            
            // Method 1: Try to get from iframe directly (most reliable)
            if (previewIframe.contentDocument) {
                try {
                    const iframeDoc = previewIframe.contentDocument;
                    if (iframeDoc && iframeDoc.documentElement) {
                        htmlContent = '<!DOCTYPE html>\n' + iframeDoc.documentElement.outerHTML;
                        console.log('✅ Got HTML from iframe directly');
                    }
                } catch (e) {
                    console.log('❌ Could not access iframe document:', e.message);
                }
            }
            
            // Method 2: Try template engine if available
            if (!htmlContent) {
                const templateEngine = window.templateEngine;
                console.log('Template engine available:', !!templateEngine);
                if (templateEngine && templateEngine.currentTemplateDoc) {
                    htmlContent = templateEngine.exportTemplate();
                    console.log('✅ Got HTML from template engine');
                }
            }
            
            // Method 3: Try contentWindow approach
            if (!htmlContent && previewIframe.contentWindow) {
                try {
                    const iframeDoc = previewIframe.contentWindow.document;
                    if (iframeDoc && iframeDoc.documentElement) {
                        htmlContent = '<!DOCTYPE html>\n' + iframeDoc.documentElement.outerHTML;
                        console.log('✅ Got HTML from iframe contentWindow');
                    }
                } catch (e) {
                    console.log('❌ Could not access contentWindow:', e.message);
                }
            }
            
            // If still no HTML, show error
            if (!htmlContent) {
                console.error('❌ All export methods failed');
                console.log('Iframe state:', {
                    exists: !!previewIframe,
                    hasContentDocument: !!previewIframe?.contentDocument,
                    hasContentWindow: !!previewIframe?.contentWindow,
                    src: previewIframe?.src
                });
                alert('⚠️ Could not export portfolio.\n\nPlease:\n1. Make sure a template is loaded in the preview\n2. Try selecting a different template\n3. Refresh the page and try again');
                return;
            }

            console.log('📦 Generating export files...');
            
            // Generate additional files
            const phpContent = this.generateExportPHP();
            const readme = this.generateReadme();
            
            console.log('💾 Creating download package...');
            
            // Create a downloadable package
            await this.downloadPortfolioPackage(htmlContent, phpContent, readme);
            
            alert('Portfolio exported successfully! 🎉\n\nYour portfolio has been packaged into a ZIP folder containing:\n- index.html (your customized template)\n- contact.php (form handler)\n- README.txt\n\nExtract the ZIP and upload all files to your web server.');
        } catch (error) {
            console.error('Export error:', error);
            alert('Export failed! Please try again.\n\nError: ' + error.message);
        }
    }

    generateExportHTML() {
        const { personalInfo, socialLinks } = this.portfolioData;
        
        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${personalInfo.fullName} - Portfolio</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
    <!-- Navigation -->
    <nav>
        <div class="container">
            <div class="logo">${personalInfo.fullName}</div>
            <button class="menu-toggle" aria-label="Toggle menu" aria-expanded="false">
                <span></span>
                <span></span>
                <span></span>
            </button>
            <ul>
                <li><a href="#home" class="active">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#experience">Experience</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </div>
    </nav>
    <div class="nav-overlay" aria-hidden="true"></div>

    <!-- Hero Section -->
    <section class="hero" id="home">
        <div class="container">
            <div class="hero-content">
                <div class="hero-text">
                    <h1>${personalInfo.fullName}</h1>
                    <p class="job-title">${personalInfo.jobTitle}</p>
                    <p>${personalInfo.bio}</p>
                    <div class="cta-buttons">
                        <a href="#contact" class="btn btn-primary"><i class="fas fa-paper-plane"></i> Get In Touch</a>
                        <a href="#projects" class="btn btn-secondary"><i class="fas fa-eye"></i> View Work</a>
                    </div>
                </div>
                <div class="hero-image">
                    ${personalInfo.profilePic ? `<img src="${personalInfo.profilePic}" alt="${personalInfo.fullName}" class="profile-pic">` : ''}
                </div>
            </div>
        </div>
    </section>

    ${this.portfolioData.sections.about.enabled ? `
    <!-- About Section -->
    <section id="about">
        <div class="container">
            <h2 class="section-title">About Me</h2>
            <div class="about-content">
                <p>${personalInfo.bio}</p>
                <p class="location"><i class="fas fa-map-marker-alt"></i> ${personalInfo.location}</p>
            </div>
        </div>
    </section>` : ''}

    ${this.portfolioData.sections.skills.enabled ? `
    <!-- Skills Section -->
    <section id="skills">
        <div class="container">
            <h2 class="section-title">Skills</h2>
            <div class="skills-grid">
                ${this.portfolioData.skills.map(skill => `
                <div class="skill-card">
                    <div class="skill-name">${skill.name}</div>
                    <div class="skill-bar">
                        <div class="skill-progress" style="width: ${skill.level}%"></div>
                    </div>
                </div>`).join('')}
            </div>
        </div>
    </section>` : ''}

    ${this.portfolioData.sections.experience.enabled ? `
    <!-- Experience Section -->
    <section id="experience">
        <div class="container">
            <h2 class="section-title">Experience</h2>
            <div class="timeline">
                ${this.portfolioData.experience.map(exp => `
                <div class="timeline-item">
                    <div class="timeline-content">
                        <h3>${exp.title}</h3>
                        <p class="company">${exp.company}</p>
                        <p class="date">${exp.startDate} - ${exp.endDate}</p>
                        <p>${exp.description}</p>
                    </div>
                </div>`).join('')}
            </div>
        </div>
    </section>` : ''}

    ${this.portfolioData.sections.projects.enabled ? `
    <!-- Projects Section -->
    <section id="projects">
        <div class="container">
            <h2 class="section-title">Projects</h2>
            <div class="projects-grid">
                ${this.portfolioData.projects.map(project => `
                <div class="project-card">
                    ${project.image ? `<img src="${project.image}" alt="${project.title}" class="project-image">` : '<div class="project-image-placeholder"></div>'}
                    <div class="project-content">
                        <h3>${project.title}</h3>
                        <p>${project.description}</p>
                        <div class="project-tags">
                            ${project.technologies.map(tech => `<span class="tag">${tech}</span>`).join('')}
                        </div>
                    </div>
                </div>`).join('')}
            </div>
        </div>
    </section>` : ''}

    ${this.portfolioData.sections.contact.enabled ? `
    <!-- Contact Section -->
    <section id="contact">
        <div class="container">
            <h2 class="section-title">Get In Touch</h2>
            <div class="contact-wrapper">
                <div class="contact-info">
                    <div class="contact-item">
                        <i class="fas fa-envelope"></i>
                        <span>${personalInfo.email}</span>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-phone"></i>
                        <span>${personalInfo.phone}</span>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${personalInfo.location}</span>
                    </div>
                    <div class="social-links">
                        ${socialLinks.linkedin ? `<a href="${socialLinks.linkedin}" class="social-link" target="_blank"><i class="fab fa-linkedin-in"></i></a>` : ''}
                        ${socialLinks.github ? `<a href="${socialLinks.github}" class="social-link" target="_blank"><i class="fab fa-github"></i></a>` : ''}
                        ${socialLinks.twitter ? `<a href="${socialLinks.twitter}" class="social-link" target="_blank"><i class="fab fa-twitter"></i></a>` : ''}
                        ${socialLinks.website ? `<a href="${socialLinks.website}" class="social-link" target="_blank"><i class="fas fa-globe"></i></a>` : ''}
                    </div>
                </div>
                <!-- Contact Form (PHP) -->
                <div class="contact-form-container">
                    <h3>Send a Message</h3>
                    <div id="formMessage" class="form-message"></div>
                    <form id="contactForm" action="contact.php" method="POST">
                        <div class="form-group">
                            <label for="name">Name <span class="required">*</span></label>
                            <input type="text" id="name" name="name" required placeholder="Your name">
                        </div>
                        <div class="form-group">
                            <label for="email">Email <span class="required">*</span></label>
                            <input type="email" id="email" name="email" required placeholder="Your email">
                        </div>
                        <div class="form-group">
                            <label for="phone">Phone</label>
                            <input type="tel" id="phone" name="phone" placeholder="Your phone (optional)">
                        </div>
                        <div class="form-group">
                            <label for="subject">Subject</label>
                            <input type="text" id="subject" name="subject" placeholder="Subject">
                        </div>
                        <div class="form-group">
                            <label for="message">Message <span class="required">*</span></label>
                            <textarea id="message" name="message" rows="5" required placeholder="Your message"></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-paper-plane"></i> Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>` : ''}

    <!-- Footer -->
    <footer>
        <div class="container">
            <p>&copy; 2024 ${personalInfo.fullName}. All rights reserved.</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>`;
    }

    generateExportCSS() {
        const { primaryColor, secondaryColor, bgColor, textColor, fontFamily, borderRadius } = this.portfolioData.theme;
        
        return `/* Portfolio Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --primary-color: ${primaryColor};
    --secondary-color: ${secondaryColor};
    --bg-color: ${bgColor};
    --text-color: ${textColor};
    --border-radius: ${borderRadius}px;
}

body {
    font-family: ${fontFamily};
    color: var(--text-color);
    line-height: 1.6;
    overflow-x: hidden;
}

html {
    scroll-behavior: smooth;
}

/* Navigation */
nav {
    position: fixed;
    top: 0;
    width: 100%;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    padding: 1rem 0;
    z-index: 1000;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

nav .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

nav .logo {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--primary-color);
}

nav ul {
    display: flex;
    list-style: none;
    gap: 2rem;
}

nav a {
    text-decoration: none;
    color: var(--text-color);
    font-weight: 500;
    transition: color 0.3s;
}

nav a:hover {
    color: var(--primary-color);
}

/* Container */
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
}

/* Sections */
section {
    padding: 5rem 0;
}

.section-title {
    font-size: 2.5rem;
    text-align: center;
    margin-bottom: 3rem;
    color: var(--primary-color);
    position: relative;
}

.section-title::after {
    content: '';
    display: block;
    width: 100px;
    height: 4px;
    background: var(--primary-color);
    margin: 1rem auto 0;
    border-radius: 2px;
}

/* Hero Section */
.hero {
    min-height: 100vh;
    display: flex;
    align-items: center;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    color: white;
    padding-top: 4rem;
}

.hero-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
}

.hero-text h1 {
    font-size: 3.5rem;
    margin-bottom: 1rem;
    animation: fadeInUp 0.8s ease-out;
}

.hero-text .job-title {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
    opacity: 0.9;
    animation: fadeInUp 0.8s ease-out 0.2s both;
}

.hero-text p {
    font-size: 1.125rem;
    margin-bottom: 2rem;
    opacity: 0.85;
    animation: fadeInUp 0.8s ease-out 0.4s both;
}

.cta-buttons {
    display: flex;
    gap: 1rem;
    animation: fadeInUp 0.8s ease-out 0.6s both;
}

.btn {
    padding: 0.875rem 2rem;
    border-radius: var(--border-radius);
    text-decoration: none;
    font-weight: 600;
    transition: all 0.3s;
    display: inline-block;
}

.btn-primary {
    background: white;
    color: var(--primary-color);
}

.btn-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.btn-secondary {
    background: transparent;
    color: white;
    border: 2px solid white;
}

.btn-secondary:hover {
    background: white;
    color: var(--primary-color);
}

.hero-image {
    text-align: center;
    animation: fadeIn 1s ease-out;
}

.profile-pic {
    width: 350px;
    height: 350px;
    border-radius: 50%;
    object-fit: cover;
    border: 10px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

/* About Section */
#about {
    background: #f9fafb;
}

.about-content {
    max-width: 800px;
    margin: 0 auto;
    text-align: center;
    font-size: 1.125rem;
}

.location {
    margin-top: 1rem;
    color: #6b7280;
}

/* Skills Section */
.skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
}

.skill-card {
    background: white;
    padding: 2rem;
    border-radius: var(--border-radius);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s;
}

.skill-card:hover {
    transform: translateY(-10px);
}

.skill-name {
    font-size: 1.125rem;
    font-weight: 600;
    margin-bottom: 1rem;
}

.skill-bar {
    height: 10px;
    background: #e5e7eb;
    border-radius: 5px;
    overflow: hidden;
}

.skill-progress {
    height: 100%;
    background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
    transition: width 1s ease-out;
}

/* Timeline */
#experience {
    background: #f9fafb;
}

.timeline {
    max-width: 800px;
    margin: 0 auto;
}

.timeline-item {
    margin-bottom: 2rem;
}

.timeline-content {
    background: white;
    padding: 2rem;
    border-radius: var(--border-radius);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.timeline-content h3 {
    color: var(--primary-color);
    margin-bottom: 0.5rem;
}

.timeline-content .company {
    font-weight: 600;
    margin-bottom: 0.5rem;
}

.timeline-content .date {
    color: #6b7280;
    font-size: 0.875rem;
    margin-bottom: 1rem;
}

/* Projects */
.projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 2rem;
}

.project-card {
    background: white;
    border-radius: var(--border-radius);
    overflow: hidden;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s;
}

.project-card:hover {
    transform: translateY(-10px);
}

.project-image, .project-image-placeholder {
    width: 100%;
    height: 200px;
    object-fit: cover;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
}

.project-content {
    padding: 1.5rem;
}

.project-content h3 {
    color: var(--primary-color);
    margin-bottom: 1rem;
}

.project-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1rem;
}

.tag {
    padding: 0.25rem 0.75rem;
    background: #f3f4f6;
    border-radius: 1rem;
    font-size: 0.875rem;
}

/* Contact */
#contact {
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    color: white;
}

#contact .section-title {
    color: white;
}

#contact .section-title::after {
    background: white;
}

.contact-wrapper {
    display: grid;
    grid-template-columns: 1fr 1.5fr;
    gap: 3rem;
    max-width: 1000px;
    margin: 0 auto;
}

.contact-info {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.contact-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 1.125rem;
}

.contact-item i {
    font-size: 1.5rem;
}

.social-links {
    display: flex;
    gap: 1rem;
    margin-top: 1rem;
}

.social-link {
    width: 50px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: white;
    color: var(--primary-color);
    border-radius: 50%;
    text-decoration: none;
    font-size: 1.25rem;
    transition: all 0.3s;
}

.social-link:hover {
    transform: translateY(-5px) scale(1.1);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

/* Contact Form */
.contact-form-container {
    background: rgba(255, 255, 255, 0.95);
    padding: 2rem;
    border-radius: var(--border-radius);
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.contact-form-container h3 {
    color: var(--primary-color);
    margin-bottom: 1.5rem;
    font-size: 1.5rem;
}

.form-group {
    margin-bottom: 1.25rem;
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: var(--text-color);
}

.required {
    color: #ef4444;
}

.form-group input,
.form-group textarea {
    width: 100%;
    padding: 0.875rem 1rem;
    border: 2px solid #e5e7eb;
    border-radius: var(--border-radius);
    font-size: 1rem;
    font-family: inherit;
    transition: border-color 0.3s, box-shadow 0.3s;
}

.form-group input:focus,
.form-group textarea:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.form-group textarea {
    resize: vertical;
    min-height: 120px;
}

#contactForm .btn-primary {
    width: 100%;
    background: var(--primary-color);
    color: white;
    border: none;
    cursor: pointer;
    font-size: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
}

#contactForm .btn-primary:hover {
    background: var(--secondary-color);
}

.form-message {
    padding: 1rem;
    border-radius: var(--border-radius);
    margin-bottom: 1rem;
    display: none;
}

.form-message.success {
    background: rgba(34, 197, 94, 0.1);
    color: #16a34a;
    border: 1px solid #16a34a;
    display: block;
}

.form-message.error {
    background: rgba(239, 68, 68, 0.1);
    color: #dc2626;
    border: 1px solid #dc2626;
    display: block;
}

/* Footer */
footer {
    background: #1f2937;
    color: white;
    text-align: center;
    padding: 2rem 0;
}

/* Animations */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* ========== ENHANCED BUTTON STYLES ========== */
.btn, button, [type="submit"], .cta-btn, .contact-link {
    position: relative;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    -webkit-tap-highlight-color: transparent;
    user-select: none;
}

.btn:active, .cta-btn:active, button:active, [type="submit"]:active {
    transform: scale(0.98) !important;
}

.btn:focus-visible, button:focus-visible, [type="submit"]:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 3px;
}

.btn.loading, [type="submit"].loading {
    pointer-events: none;
    opacity: 0.7;
}

/* ========== ENHANCED NAVIGATION ========== */
html {
    scroll-padding-top: 80px;
}

nav {
    transition: transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease;
}

nav.scrolled {
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

nav a {
    position: relative;
}

nav a::before {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 50%;
    width: 0;
    height: 2px;
    background: var(--primary-color);
    transition: all 0.3s ease;
    transform: translateX(-50%);
}

nav a:hover::before, nav a.active::before {
    width: 100%;
}

nav a.active {
    color: var(--primary-color);
}

/* Mobile Menu */
.menu-toggle {
    display: none;
    flex-direction: column;
    gap: 5px;
    cursor: pointer;
    padding: 10px;
    z-index: 1001;
    background: transparent;
    border: none;
}

.menu-toggle span {
    width: 25px;
    height: 3px;
    background: var(--text-color);
    border-radius: 3px;
    transition: all 0.3s ease;
}

.menu-toggle.active span:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
}

.menu-toggle.active span:nth-child(2) {
    opacity: 0;
}

.menu-toggle.active span:nth-child(3) {
    transform: rotate(-45deg) translate(5px, -5px);
}

.nav-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 998;
}

.nav-overlay.active {
    opacity: 1;
    visibility: visible;
}

/* Ripple Animation */
@keyframes ripple-effect {
    to { transform: scale(4); opacity: 0; }
}

@keyframes btn-spin {
    to { transform: rotate(360deg); }
}

/* Responsive */
@media (max-width: 768px) {
    .menu-toggle {
        display: flex !important;
    }

    nav ul {
        position: fixed;
        top: 0;
        right: -100%;
        width: 280px;
        height: 100vh;
        flex-direction: column;
        background: white;
        padding: 80px 0 30px;
        gap: 0;
        transition: right 0.4s ease;
        box-shadow: -5px 0 30px rgba(0, 0, 0, 0.3);
        z-index: 999;
    }

    nav ul.active {
        right: 0;
    }

    nav ul li {
        width: 100%;
    }

    nav ul a {
        display: block;
        padding: 15px 25px;
        border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    }

    nav ul a:hover {
        padding-left: 30px;
        background: rgba(0, 0, 0, 0.05);
    }

    .hero-content {
        grid-template-columns: 1fr;
        text-align: center;
    }

    .hero-text h1 {
        font-size: 2.5rem;
    }

    .profile-pic {
        width: 250px;
        height: 250px;
    }

    .cta-buttons {
        justify-content: center;
    }

    .contact-wrapper {
        grid-template-columns: 1fr;
        gap: 2rem;
    }

    .contact-info {
        text-align: center;
    }

    .contact-item {
        justify-content: center;
    }

    .social-links {
        justify-content: center;
    }
}`;
    }

    generateExportJS() {
        return `// Portfolio Interactive Features
'use strict';

// ========== SMOOTH SCROLL WITH NAV OFFSET ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#!') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const navHeight = document.querySelector('nav')?.offsetHeight || 70;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            history.pushState(null, null, href);
        }
    });
});

// ========== ACTIVE NAVIGATION ON SCROLL ==========
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

function updateActiveLink() {
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + sectionId) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

// ========== BUTTON RIPPLE EFFECT ==========
document.querySelectorAll('.btn, .cta-btn, button[type="submit"]').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = \`
            position: absolute;
            width: \${size}px;
            height: \${size}px;
            left: \${x}px;
            top: \${y}px;
            background: rgba(255, 255, 255, 0.4);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple-effect 0.6s ease-out;
            pointer-events: none;
        \`;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// ========== MOBILE MENU ==========
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');
const navOverlay = document.querySelector('.nav-overlay');

function closeMenu() {
    menuToggle?.classList.remove('active');
    navMenu?.classList.remove('active');
    navOverlay?.classList.remove('active');
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
}

function openMenu() {
    menuToggle?.classList.add('active');
    navMenu?.classList.add('active');
    navOverlay?.classList.add('active');
    menuToggle?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
}

menuToggle?.addEventListener('click', function(e) {
    e.stopPropagation();
    navMenu?.classList.contains('active') ? closeMenu() : openMenu();
});

navMenu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

navOverlay?.addEventListener('click', closeMenu);

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeMenu();
});

// ========== NAV SCROLL EFFECT ==========
const nav = document.querySelector('nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (nav) {
        nav.classList.toggle('scrolled', currentScroll > 50);
        
        if (currentScroll > lastScroll && currentScroll > 300) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }
    }
    
    lastScroll = currentScroll;
}, { passive: true });

// ========== SCROLL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    if (section.id !== 'home') {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s, transform 0.8s';
        observer.observe(section);
    }
});

// ========== SKILL BAR ANIMATION ==========
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                bar.style.width = bar.style.width || '0%';
            });
        }
    });
}, observerOptions);

const skillsSection = document.querySelector('#skills');
if (skillsSection) skillObserver.observe(skillsSection);

// ========== KEYBOARD NAVIGATION ==========
document.querySelectorAll('.btn, .cta-btn, .contact-link').forEach(btn => {
    if (!btn.getAttribute('tabindex')) btn.setAttribute('tabindex', '0');
    btn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });
});

// ========== CONTACT FORM ==========
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('[type="submit"]');
        const formData = new FormData(contactForm);
        
        const name = formData.get('name')?.trim();
        const email = formData.get('email')?.trim();
        const message = formData.get('message')?.trim();
        
        if (!name || !email || !message) {
            showFormMessage('Please fill in all required fields.', 'error');
            return;
        }
        
        if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        // Add loading state
        if (submitBtn) {
            submitBtn.classList.add('loading');
            submitBtn.dataset.originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
        }
        
        fetch('contact.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showFormMessage(data.message, 'success');
                contactForm.reset();
            } else {
                showFormMessage(data.message || 'Something went wrong.', 'error');
            }
        })
        .catch(() => {
            showFormMessage('Thank you! (Demo mode - PHP not configured)', 'success');
            contactForm.reset();
        })
        .finally(() => {
            if (submitBtn) {
                submitBtn.classList.remove('loading');
                submitBtn.textContent = submitBtn.dataset.originalText || 'Send Message';
            }
        });
    });
}

function showFormMessage(message, type) {
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + type;
    }
}

console.log('Portfolio loaded successfully!');`;
    }

    async downloadPortfolioPackage(html, php, readme) {
        // Use JSZip if available, otherwise fall back to individual downloads
        if (typeof JSZip !== 'undefined') {
            try {
                console.log('Creating ZIP archive...');
                const zip = new JSZip();
                const folderName = `${this.portfolioData.personalInfo.fullName || 'portfolio'}-${Date.now()}`.replace(/\s+/g, '-').toLowerCase();
                const folder = zip.folder(folderName);
                
                console.log('Adding files to ZIP...');
                // Add all files to the folder
                folder.file('index.html', html);
                folder.file('contact.php', php);
                folder.file('README.txt', readme);
                
                console.log('Generating ZIP blob...');
                // Generate and download the zip
                const blob = await zip.generateAsync({ type: 'blob' });
                console.log('Downloading ZIP file:', `${folderName}.zip`);
                this.downloadFile(blob, `${folderName}.zip`, 'application/zip');
                
                console.log('✅ ZIP export successful!');
                return;
            } catch (error) {
                console.error('❌ ZIP creation failed, falling back to individual downloads:', error);
                alert('ZIP creation failed. Downloading files individually instead.');
            }
        } else {
            console.warn('JSZip not available. Downloading files individually.');
        }
        
        // Fallback: Download files individually
        this.downloadFile(html, 'index.html', 'text/html');
        
        setTimeout(() => {
            this.downloadFile(php, 'contact.php', 'application/x-php');
        }, 300);
        
        setTimeout(() => {
            this.downloadFile(readme, 'README.txt', 'text/plain');
        }, 600);
    }

    downloadFile(content, filename, mimeType) {
        // If content is already a Blob, use it directly
        const blob = content instanceof Blob ? content : new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    }

    generateExportPHP() {
        const { personalInfo } = this.portfolioData;
        
        return `<?php
/**
 * Contact Form Handler
 * Portfolio Contact Form Processing with PHP
 * 
 * This file handles form submissions from the portfolio contact form.
 * Place this file in the same directory as index.html
 */

// Set headers for JSON response (for AJAX requests)
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Configuration
$config = [
    'recipient_email' => '${personalInfo.email || 'your-email@example.com'}',
    'recipient_name' => '${personalInfo.fullName || 'Portfolio Owner'}',
    'subject_prefix' => '[Portfolio Contact]',
    'save_to_file' => true,
    'messages_folder' => 'messages'
];

// Initialize response
$response = [
    'success' => false,
    'message' => '',
    'errors' => []
];

// Only process POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $response['message'] = 'Invalid request method. Please use the contact form.';
    echo json_encode($response);
    exit;
}

// Get and sanitize form data
$name = isset($_POST['name']) ? trim(htmlspecialchars($_POST['name'])) : '';
$email = isset($_POST['email']) ? trim(filter_var($_POST['email'], FILTER_SANITIZE_EMAIL)) : '';
$phone = isset($_POST['phone']) ? trim(htmlspecialchars($_POST['phone'])) : '';
$subject = isset($_POST['subject']) ? trim(htmlspecialchars($_POST['subject'])) : 'General Inquiry';
$message = isset($_POST['message']) ? trim(htmlspecialchars($_POST['message'])) : '';

// Validation
$errors = [];

if (empty($name)) {
    $errors['name'] = 'Name is required.';
} elseif (strlen($name) < 2 || strlen($name) > 100) {
    $errors['name'] = 'Name must be between 2 and 100 characters.';
}

if (empty($email)) {
    $errors['email'] = 'Email is required.';
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Please enter a valid email address.';
}

if (!empty($phone)) {
    $cleanPhone = preg_replace('/[^0-9+]/', '', $phone);
    if (strlen($cleanPhone) < 10 || strlen($cleanPhone) > 15) {
        $errors['phone'] = 'Please enter a valid phone number.';
    }
}

if (empty($message)) {
    $errors['message'] = 'Message is required.';
} elseif (strlen($message) < 10 || strlen($message) > 1000) {
    $errors['message'] = 'Message must be between 10 and 1000 characters.';
}

// If validation errors exist, return them
if (!empty($errors)) {
    $response['errors'] = $errors;
    $response['message'] = 'Please correct the errors in the form.';
    echo json_encode($response);
    exit;
}

// Process the form
$timestamp = date('Y-m-d H:i:s');
$dateForFile = date('Y-m-d_H-i-s');

// Format message content
$formattedMessage = "=" . str_repeat("=", 50) . "\\n";
$formattedMessage .= "CONTACT FORM SUBMISSION\\n";
$formattedMessage .= "=" . str_repeat("=", 50) . "\\n\\n";
$formattedMessage .= "Date/Time: " . date('F j, Y, g:i a') . "\\n\\n";
$formattedMessage .= "SENDER INFORMATION:\\n";
$formattedMessage .= str_repeat("-", 20) . "\\n";
$formattedMessage .= "Name: $name\\n";
$formattedMessage .= "Email: $email\\n";
if (!empty($phone)) {
    $formattedMessage .= "Phone: $phone\\n";
}
$formattedMessage .= "\\nSUBJECT: $subject\\n\\n";
$formattedMessage .= "MESSAGE:\\n";
$formattedMessage .= str_repeat("-", 20) . "\\n";
$formattedMessage .= "$message\\n\\n";
$formattedMessage .= "=" . str_repeat("=", 50) . "\\n";

// Save to file if enabled
if ($config['save_to_file']) {
    $folder = $config['messages_folder'];
    if (!is_dir($folder)) {
        mkdir($folder, 0755, true);
    }
    
    $filename = $folder . '/message_' . $dateForFile . '_' . uniqid() . '.txt';
    @file_put_contents($filename, $formattedMessage);
    
    // Also log to submissions file
    $logEntry = "$timestamp | $name | $email | $subject\\n";
    @file_put_contents($folder . '/submissions.log', $logEntry, FILE_APPEND);
}

// Try to send email (optional - works if mail() is configured)
$emailSent = false;
if (!empty($config['recipient_email']) && $config['recipient_email'] !== 'your-email@example.com') {
    $emailHeaders = "From: $name <$email>\\r\\n";
    $emailHeaders .= "Reply-To: $email\\r\\n";
    $emailHeaders .= "Content-Type: text/plain; charset=UTF-8\\r\\n";
    
    $emailSubject = $config['subject_prefix'] . ' ' . $subject;
    $emailBody = "Name: $name\\nEmail: $email\\n";
    if (!empty($phone)) {
        $emailBody .= "Phone: $phone\\n";
    }
    $emailBody .= "\\nMessage:\\n$message";
    
    $emailSent = @mail($config['recipient_email'], $emailSubject, $emailBody, $emailHeaders);
}

// Return success response
$response['success'] = true;
$response['message'] = "Thank you, $name! Your message has been received. ";
$response['message'] .= $emailSent ? "We'll get back to you soon!" : "We'll review it and respond shortly.";

echo json_encode($response);
?>`;
    }

    generateReadme() {
        return `KETH'S PORTFOLIO BUILDER - EXPORT PACKAGE
===========================================

Your customized portfolio template has been exported!

FILES INCLUDED:
- index.html  : Your complete portfolio (all-in-one file with embedded CSS & JS)
- contact.php : PHP form handler for contact form
- README.txt  : This file

WHAT'S INSIDE index.html:
✓ Your selected template design
✓ All your customizations (colors, fonts, content)
✓ Embedded CSS styling
✓ Interactive JavaScript features
✓ Mobile-responsive navigation
✓ Smooth animations and effects

QUICK START:
1. Extract the ZIP file
2. Open index.html in any web browser
3. Your portfolio is ready!

DEPLOYMENT OPTIONS:
━━━━━━━━━━━━━━━━━━━━
1. Static Hosting (Recommended):
   • GitHub Pages (free)
   • Netlify (free)
   • Vercel (free)
   • Cloudflare Pages (free)
   
2. Traditional Web Hosting:
   • Any hosting with PHP support
   • Upload all files via FTP/cPanel
   
3. Local Testing:
   • Just open index.html in your browser
   • For PHP contact form: use XAMPP/WAMP/MAMP

PHP CONTACT FORM SETUP:
━━━━━━━━━━━━━━━━━━━━━━
- Requires PHP-enabled hosting
- Edit contact.php to set your email address
- Messages saved to 'messages' folder
- Works immediately on PHP servers

CUSTOMIZATION:
━━━━━━━━━━━━━━
Want to make changes?
1. Go back to the builder
2. Make your edits
3. Export again

All styles and scripts are embedded in index.html for easy deployment!

TIPS:
• Upload your own images and update paths in HTML
• Test contact form on a PHP server
• Check mobile responsiveness before going live
• Keep a backup of your exported files

REQUIREMENTS:
• Modern web browser (Chrome, Firefox, Safari, Edge)
• Internet connection for Font Awesome icons & CDN resources
• PHP server (only for contact form functionality)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Generated: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
Template: ${this.currentTemplate || 'Custom'}
Built with: Keth's Portfolio Builder
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;
    }
}

// Edit section function
function editSection(sectionName) {
    const modal = document.getElementById('sectionModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = `Edit ${sectionName.charAt(0).toUpperCase() + sectionName.slice(1)} Section`;
    
    // Generate section-specific editing form
    modalBody.innerHTML = `
        <div class="control-group">
            <label>Section content editing coming soon for ${sectionName}</label>
            <p>This feature will allow you to customize the ${sectionName} section in detail.</p>
        </div>
    `;
    
    modal.classList.add('active');
}

// Global function for device view switching (fallback for onclick)
function switchDeviceView(device) {
    console.log('🔄 Switching to', device, 'view');
    const previewFrame = document.getElementById('previewFrame');
    const deviceIndicator = document.getElementById('deviceIndicator');
    const desktopView = document.getElementById('desktopView');
    const tabletView = document.getElementById('tabletView');
    const mobileView = document.getElementById('mobileView');
    
    if (!previewFrame) {
        console.error('Preview frame not found!');
        return;
    }
    
    // Remove all view classes and active states
    previewFrame.classList.remove('tablet-view', 'mobile-view');
    desktopView?.classList.remove('active');
    tabletView?.classList.remove('active');
    mobileView?.classList.remove('active');
    
    // Get the iframe document to inject responsive styles
    const iframeDoc = previewFrame.contentDocument || previewFrame.contentWindow?.document;
    
    switch(device) {
        case 'desktop':
            desktopView?.classList.add('active');
            previewFrame.style.maxWidth = '100%';
            previewFrame.style.width = '100%';
            previewFrame.style.height = '100%';
            previewFrame.style.minHeight = '800px';
            if (deviceIndicator) {
                deviceIndicator.innerHTML = '<i class="fas fa-desktop" style="margin-right: 0.25rem;"></i> Desktop View - Full Width';
            }
            // Remove mobile responsive styles, show full nav
            if (iframeDoc) {
                injectDeviceResponsiveCSS(iframeDoc, 'desktop');
            }
            break;
        case 'tablet':
            tabletView?.classList.add('active');
            previewFrame.classList.add('tablet-view');
            previewFrame.style.maxWidth = '768px';
            previewFrame.style.width = '768px';
            previewFrame.style.height = '1024px';
            previewFrame.style.minHeight = '1024px';
            if (deviceIndicator) {
                deviceIndicator.innerHTML = '<i class="fas fa-tablet-alt" style="margin-right: 0.25rem;"></i> Tablet View - 768px × 1024px';
            }
            // Apply tablet responsive styles
            if (iframeDoc) {
                injectDeviceResponsiveCSS(iframeDoc, 'tablet');
            }
            break;
        case 'mobile':
            mobileView?.classList.add('active');
            previewFrame.classList.add('mobile-view');
            previewFrame.style.maxWidth = '375px';
            previewFrame.style.width = '375px';
            previewFrame.style.height = '812px';
            previewFrame.style.minHeight = '812px';
            if (deviceIndicator) {
                deviceIndicator.innerHTML = '<i class="fas fa-mobile-alt" style="margin-right: 0.25rem;"></i> Mobile View - 375px × 812px';
            }
            // Apply mobile responsive styles with hamburger
            if (iframeDoc) {
                injectDeviceResponsiveCSS(iframeDoc, 'mobile');
            }
            break;
    }
    console.log('✅ Switched to', device, 'view');
}

// Inject device-specific responsive CSS into iframe
function injectDeviceResponsiveCSS(doc, device) {
    // Remove existing device-responsive style
    const existingStyle = doc.getElementById('device-responsive-style');
    if (existingStyle) {
        existingStyle.remove();
    }
    
    let responsiveCSS = '';
    
    if (device === 'desktop') {
        // Desktop: Show full navigation, hide hamburger menu toggle
        responsiveCSS = `
            .menu-toggle, .hamburger-toggle, .mobile-menu-toggle {
                display: none !important;
            }
            nav ul, nav .nav-links, .navbar-nav, .nav-list, .nav-menu {
                display: flex !important;
                position: static !important;
                flex-direction: row !important;
                background: transparent !important;
                box-shadow: none !important;
                width: auto !important;
                height: auto !important;
                padding: 0 !important;
                transform: none !important;
                opacity: 1 !important;
                visibility: visible !important;
            }
            nav ul.active, nav .nav-links.active {
                transform: none !important;
            }
        `;
    } else {
        // Tablet/Mobile: Use template's built-in mobile navigation
        // Templates now have their own hamburger menus with proper styling
        responsiveCSS = `
            /* Show the template's built-in menu toggle */
            .menu-toggle {
                display: flex !important;
            }
            
            /* Ensure nav links use template's mobile styles */
            nav ul, nav .nav-links, .navbar-nav, .nav-list, .nav-menu {
                /* Let template's own @media queries handle positioning */
            }
            
            /* Support for templates with transform-based mobile menus */
            nav ul.active, nav .nav-links.active, .navbar-nav.active, .nav-list.active, .nav-menu.active {
                transform: translateX(0) !important;
            }
        `;
    }
    
    // Create and inject style element
    const styleEl = doc.createElement('style');
    styleEl.id = 'device-responsive-style';
    styleEl.textContent = responsiveCSS;
    doc.head.appendChild(styleEl);
}

// Global function for adding custom section (fallback for onclick)
function addCustomSection() {
    console.log('➕ Add Custom Section clicked');
    const sectionName = prompt('Enter section name:');
    if (sectionName && sectionName.trim()) {
        const sectionKey = sectionName.toLowerCase().replace(/\s+/g, '-');
        
        // Check if portfolioBuilder exists and add to its data
        if (window.portfolioBuilder && !window.portfolioBuilder.portfolioData.sections[sectionKey]) {
            window.portfolioBuilder.portfolioData.sections[sectionKey] = {
                enabled: true,
                order: Object.keys(window.portfolioBuilder.portfolioData.sections).length + 1
            };
        }
        
        // Add to UI
        const sectionsList = document.querySelector('.sections-list');
        if (sectionsList) {
            const sectionItem = document.createElement('div');
            sectionItem.className = 'section-item';
            sectionItem.dataset.section = sectionKey;
            sectionItem.innerHTML = `
                <input type="checkbox" id="section-${sectionKey}" checked>
                <label for="section-${sectionKey}">${sectionName}</label>
                <button class="btn-icon" onclick="editSection('${sectionKey}')"><i class="fas fa-edit"></i></button>
            `;
            sectionsList.appendChild(sectionItem);
            
            // Add event listener to new checkbox
            const newCheckbox = sectionItem.querySelector('input');
            newCheckbox.addEventListener('change', (e) => {
                if (window.portfolioBuilder) {
                    window.portfolioBuilder.portfolioData.sections[sectionKey].enabled = e.target.checked;
                    window.portfolioBuilder.updatePreview();
                }
            });
            
            // Update preview
            if (window.portfolioBuilder) {
                window.portfolioBuilder.updatePreview();
            }
            
            alert(`Section "${sectionName}" added successfully!`);
        } else {
            alert('Could not find sections list. Please try again.');
        }
    }
}

// Initialize the application
let portfolioBuilder;
document.addEventListener('DOMContentLoaded', () => {
    portfolioBuilder = new PortfolioBuilder();
    window.portfolioBuilder = portfolioBuilder; // Make it globally accessible
});
