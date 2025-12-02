// Real-time Template Manipulation Engine
class TemplateEngine {
    constructor(builder) {
        this.builder = builder;
        this.previewFrame = document.getElementById('previewFrame');
        this.currentTemplateDoc = null;
        this.debounceTimer = null;
        this.updateQueue = [];
    }

    // Load template and make it manipulable
    async loadTemplate(templatePath) {
        try {
            const response = await fetch(templatePath);
            let html = await response.text();
            
            // Inject data attributes for manipulation
            html = this.injectDataAttributes(html);
            
            // Inject real-time update script
            html = this.injectUpdateScript(html);
            
            // Write to iframe
            const iframe = this.previewFrame;
            const doc = iframe.contentDocument || iframe.contentWindow.document;
            doc.open();
            doc.write(html);
            doc.close();
            
            this.currentTemplateDoc = doc;
            
            // Wait for iframe to load
            await new Promise(resolve => {
                if (iframe.contentWindow.document.readyState === 'complete') {
                    resolve();
                } else {
                    iframe.onload = resolve;
                }
            });
            
            // Apply initial customizations
            this.applyAllCustomizations();
            
            return true;
        } catch (error) {
            console.error('Error loading template:', error);
            return false;
        }
    }

    // Inject data attributes to make elements targetable
    injectDataAttributes(html) {
        // Add data attributes to key elements
        const replacements = [
            // Navigation
            { from: /<nav(\s|>)/gi, to: '<nav data-element="nav"$1' },
            { from: /<nav\s+([^>]*?)>/gi, to: '<nav data-element="nav" $1>' },
            
            // Sections
            { from: /<section([^>]*?)id="hero"/gi, to: '<section$1id="hero" data-section="hero"' },
            { from: /<section([^>]*?)id="about"/gi, to: '<section$1id="about" data-section="about"' },
            { from: /<section([^>]*?)id="skills"/gi, to: '<section$1id="skills" data-section="skills"' },
            { from: /<section([^>]*?)id="experience"/gi, to: '<section$1id="experience" data-section="experience"' },
            { from: /<section([^>]*?)id="projects"/gi, to: '<section$1id="projects" data-section="projects"' },
            { from: /<section([^>]*?)id="education"/gi, to: '<section$1id="education" data-section="education"' },
            { from: /<section([^>]*?)id="contact"/gi, to: '<section$1id="contact" data-section="contact"' },
            
            // Content placeholders
            { from: /\{\{fullName\}\}/g, to: '<span data-content="fullName">{{fullName}}</span>' },
            { from: /\{\{jobTitle\}\}/g, to: '<span data-content="jobTitle">{{jobTitle}}</span>' },
            { from: /\{\{bio\}\}/g, to: '<span data-content="bio">{{bio}}</span>' },
            { from: /\{\{email\}\}/g, to: '<span data-content="email">{{email}}</span>' },
            { from: /\{\{phone\}\}/g, to: '<span data-content="phone">{{phone}}</span>' },
            { from: /\{\{location\}\}/g, to: '<span data-content="location">{{location}}</span>' }
        ];
        
        let result = html;
        for (const replacement of replacements) {
            result = result.replace(replacement.from, replacement.to);
        }
        
        return result;
    }

    // Inject script for real-time updates
    injectUpdateScript(html) {
        const script = `
        <script>
        window.portfolioUpdateHandler = {
            updateContent: function(key, value) {
                const elements = document.querySelectorAll('[data-content="' + key + '"]');
                elements.forEach(el => {
                    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                        el.value = value;
                    } else {
                        el.textContent = value;
                    }
                });
                
                // Also update raw placeholders
                document.body.innerHTML = document.body.innerHTML.replace(
                    new RegExp('{{' + key + '}}', 'g'),
                    '<span data-content="' + key + '">' + value + '</span>'
                );
            },
            
            updateTheme: function(theme) {
                const root = document.documentElement;
                root.style.setProperty('--primary', theme.primaryColor);
                root.style.setProperty('--secondary', theme.secondaryColor);
                root.style.setProperty('--bg', theme.bgColor);
                root.style.setProperty('--text', theme.textColor);
                root.style.setProperty('--border-radius', theme.borderRadius + 'px');
                
                if (theme.fontFamily) {
                    document.body.style.fontFamily = theme.fontFamily;
                }
            },
            
            updateNavigation: function(navConfig) {
                const nav = document.querySelector('[data-element="nav"]');
                if (!nav) return;
                
                // Apply navigation styles
                nav.style.backgroundColor = navConfig.bgColor;
                nav.style.color = navConfig.textColor;
                nav.style.opacity = navConfig.opacity / 100;
                
                if (navConfig.blur) {
                    nav.style.backdropFilter = 'blur(10px)';
                    nav.style.webkitBackdropFilter = 'blur(10px)';
                } else {
                    nav.style.backdropFilter = 'none';
                    nav.style.webkitBackdropFilter = 'none';
                }
                
                // Update nav links color
                const navLinks = nav.querySelectorAll('a');
                navLinks.forEach(link => {
                    link.style.color = navConfig.textColor;
                });
                
                // Apply nav style class
                nav.className = nav.className.replace(/nav-style-\\w+/g, '');
                nav.classList.add('nav-style-' + navConfig.style);
            },
            
            toggleSection: function(sectionId, enabled) {
                const section = document.querySelector('[data-section="' + sectionId + '"]');
                if (section) {
                    section.style.display = enabled ? '' : 'none';
                }
            },
            
            updateProfilePic: function(imageUrl) {
                const profileImages = document.querySelectorAll('.profile-pic, .hero-image img, [data-content="profilePic"]');
                profileImages.forEach(img => {
                    if (img.tagName === 'IMG') {
                        img.src = imageUrl;
                    } else if (img.tagName === 'DIV') {
                        img.style.backgroundImage = 'url(' + imageUrl + ')';
                    }
                });
            }
        };
        </script>
        `;
        
        return html.replace('</body>', script + '</body>');
    }

    // Apply all customizations at once
    applyAllCustomizations() {
        if (!this.currentTemplateDoc) return;
        
        const data = this.builder.portfolioData;
        
        // Update content
        this.updateContent('fullName', data.personalInfo.fullName);
        this.updateContent('jobTitle', data.personalInfo.jobTitle);
        this.updateContent('bio', data.personalInfo.bio);
        this.updateContent('email', data.personalInfo.email);
        this.updateContent('phone', data.personalInfo.phone);
        this.updateContent('location', data.personalInfo.location);
        
        // Update theme
        this.updateTheme(data.theme);
        
        // Update navigation
        this.updateNavigation(data.navigation);
        
        // Update sections
        Object.keys(data.sections).forEach(sectionId => {
            this.toggleSection(sectionId, data.sections[sectionId].enabled);
        });
        
        // Update profile picture
        if (data.personalInfo.profilePic) {
            this.updateProfilePic(data.personalInfo.profilePic);
        }
    }

    // Real-time update methods
    updateContent(key, value) {
        if (!this.currentTemplateDoc) return;
        
        try {
            this.currentTemplateDoc.defaultView.portfolioUpdateHandler.updateContent(key, value);
        } catch (e) {
            // Fallback: direct DOM manipulation
            const elements = this.currentTemplateDoc.querySelectorAll(`[data-content="${key}"]`);
            elements.forEach(el => {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.value = value;
                } else {
                    el.textContent = value;
                }
            });
            
            // Update template variables
            const body = this.currentTemplateDoc.body;
            if (body) {
                body.innerHTML = body.innerHTML.replace(
                    new RegExp(`\\{\\{${key}\\}\\}`, 'g'),
                    value
                );
            }
        }
    }

    updateTheme(theme) {
        if (!this.currentTemplateDoc) return;
        
        try {
            this.currentTemplateDoc.defaultView.portfolioUpdateHandler.updateTheme(theme);
        } catch (e) {
            // Fallback
            const root = this.currentTemplateDoc.documentElement;
            root.style.setProperty('--primary', theme.primaryColor);
            root.style.setProperty('--secondary', theme.secondaryColor);
            root.style.setProperty('--bg', theme.bgColor);
            root.style.setProperty('--text', theme.textColor);
            root.style.setProperty('--border-radius', theme.borderRadius + 'px');
            
            if (theme.fontFamily) {
                this.currentTemplateDoc.body.style.fontFamily = theme.fontFamily;
            }
        }
    }

    updateNavigation(navConfig) {
        if (!this.currentTemplateDoc) return;
        
        try {
            this.currentTemplateDoc.defaultView.portfolioUpdateHandler.updateNavigation(navConfig);
        } catch (e) {
            // Fallback
            const nav = this.currentTemplateDoc.querySelector('nav');
            if (nav) {
                nav.style.backgroundColor = navConfig.bgColor;
                nav.style.color = navConfig.textColor;
                nav.style.opacity = navConfig.opacity / 100;
                
                if (navConfig.blur) {
                    nav.style.backdropFilter = 'blur(10px)';
                } else {
                    nav.style.backdropFilter = 'none';
                }
                
                // Update link colors
                const links = nav.querySelectorAll('a');
                links.forEach(link => {
                    link.style.color = navConfig.textColor;
                });
            }
        }
    }

    toggleSection(sectionId, enabled) {
        if (!this.currentTemplateDoc) return;
        
        try {
            this.currentTemplateDoc.defaultView.portfolioUpdateHandler.toggleSection(sectionId, enabled);
        } catch (e) {
            // Fallback
            const section = this.currentTemplateDoc.querySelector(`#${sectionId}, [data-section="${sectionId}"]`);
            if (section) {
                section.style.display = enabled ? '' : 'none';
            }
        }
    }

    updateProfilePic(imageUrl) {
        if (!this.currentTemplateDoc) return;
        
        try {
            this.currentTemplateDoc.defaultView.portfolioUpdateHandler.updateProfilePic(imageUrl);
        } catch (e) {
            // Fallback
            const profileImages = this.currentTemplateDoc.querySelectorAll(
                '.profile-pic, .hero-image img, [data-content="profilePic"]'
            );
            profileImages.forEach(img => {
                if (img.tagName === 'IMG') {
                    img.src = imageUrl;
                } else {
                    img.style.backgroundImage = `url(${imageUrl})`;
                }
            });
        }
    }

    // Debounced update for performance
    queueUpdate(updateFn) {
        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(() => {
            updateFn();
        }, 100);
    }

    // Add custom section to template
    addSection(sectionData) {
        if (!this.currentTemplateDoc) return;
        
        const { id, title, content, position } = sectionData;
        
        const sectionHTML = `
            <section id="${id}" data-section="${id}" style="padding: 5rem 0;">
                <div class="container">
                    <h2 class="section-title">${title}</h2>
                    <div class="section-content">${content}</div>
                </div>
            </section>
        `;
        
        const tempDiv = this.currentTemplateDoc.createElement('div');
        tempDiv.innerHTML = sectionHTML;
        const newSection = tempDiv.firstElementChild;
        
        // Insert at position
        const sections = this.currentTemplateDoc.querySelectorAll('section');
        if (position >= sections.length) {
            this.currentTemplateDoc.body.appendChild(newSection);
        } else {
            sections[position].parentNode.insertBefore(newSection, sections[position]);
        }
    }

    // Export current template with customizations
    exportTemplate() {
        if (!this.currentTemplateDoc) return null;
        
        // Clone the document
        const clone = this.currentTemplateDoc.cloneNode(true);
        
        // Remove the update script
        const updateScript = clone.querySelector('script:last-of-type');
        if (updateScript && updateScript.textContent.includes('portfolioUpdateHandler')) {
            updateScript.remove();
        }
        
        // Clean up data attributes (optional)
        const elementsWithData = clone.querySelectorAll('[data-content], [data-element], [data-section]');
        elementsWithData.forEach(el => {
            el.removeAttribute('data-content');
            el.removeAttribute('data-element');
            el.removeAttribute('data-section');
        });
        
        return '<!DOCTYPE html>\n' + clone.documentElement.outerHTML;
    }
}

// Export for use in builder.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TemplateEngine;
}
