// Real-Time Preview Enhancement for Portfolio Builder
// Uses Builder Connector for template communication

// Reference to builder connector
let connector = null;

// Default portfolio data
function getDefaultPortfolioData() {
    return {
        personalInfo: {
            fullName: 'John Doe',
            jobTitle: 'Full Stack Developer',
            bio: 'Passionate developer with expertise in modern web technologies.',
            email: 'john@example.com',
            phone: '+1 234 567 8900',
            location: 'San Francisco, CA'
        },
        socialLinks: {
            linkedin: 'https://linkedin.com/in/johndoe',
            github: 'https://github.com/johndoe',
            twitter: 'https://twitter.com/johndoe',
            website: 'https://johndoe.com'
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
            style: 'fixed-transparent',
            bgColor: '#ffffff',
            textColor: '#1f2937',
            opacity: 95,
            blur: true
        },
        sections: {
            hero: { enabled: true },
            about: { enabled: true },
            skills: { enabled: true },
            experience: { enabled: true },
            projects: { enabled: true },
            education: { enabled: true },
            contact: { enabled: true }
        }
    };
}

// Initialize connector when available
document.addEventListener('DOMContentLoaded', () => {
    if (window.builderConnector) {
        connector = window.builderConnector;
        const previewFrame = document.getElementById('previewFrame');
        if (previewFrame) {
            connector.init(previewFrame);
        }
    }
});

// Enhanced Preview Loading
function loadTemplatePreview(templatePath) {
    const previewFrame = document.getElementById('previewFrame');
    if (!previewFrame || !connector) return;
    
    // Show loading state
    const previewContainer = previewFrame.parentElement;
    previewContainer.classList.add('loading');
    
    // Get current portfolio data
    const portfolioData = window.portfolioBuilder ? 
        window.portfolioBuilder.portfolioData : 
        getDefaultPortfolioData();
    
    // Load template through connector
    connector.loadTemplate(templatePath, portfolioData);
    
    // Remove loading state when connected
    window.addEventListener('builder-connected', () => {
        previewContainer.classList.remove('loading');
        applyRealTimeCustomizations();
    }, { once: true });
}

// Real-time content updates
function setupRealTimeListeners() {
    // Personal Info
    const contentFields = ['fullName', 'jobTitle', 'bio', 'email', 'phone', 'location'];
    contentFields.forEach(field => {
        const input = document.getElementById(field);
        if (input) {
            input.addEventListener('input', debounce((e) => {
                if (connector) {
                    connector.updateContent(field, e.target.value);
                }
                if (window.portfolioBuilder) {
                    window.portfolioBuilder.portfolioData.personalInfo[field] = e.target.value;
                }
            }, 300));
        }
    });
    
    // Theme colors with real-time preview
    const colorInputs = [
        { id: 'primaryColor', key: 'primaryColor', preview: 'primaryColorPreview' },
        { id: 'secondaryColor', key: 'secondaryColor', preview: 'secondaryColorPreview' },
        { id: 'bgColor', key: 'bgColor', preview: 'bgColorPreview' },
        { id: 'textColor', key: 'textColor', preview: 'textColorPreview' }
    ];
    
    colorInputs.forEach(({ id, key, preview }) => {
        const colorPicker = document.getElementById(id);
        const textInput = document.getElementById(id + 'Text');
        const previewBox = document.getElementById(preview);
        
        if (colorPicker) {
            colorPicker.addEventListener('input', (e) => {
                const color = e.target.value;
                if (textInput) textInput.value = color;
                if (previewBox) previewBox.style.backgroundColor = color;
                
                updateThemeColor(key, color);
            });
        }
        
        if (textInput) {
            textInput.addEventListener('input', debounce((e) => {
                const color = e.target.value;
                if (colorPicker) colorPicker.value = color;
                if (previewBox) previewBox.style.backgroundColor = color;
                
                updateThemeColor(key, color);
            }, 300));
        }
    });
    
    // Font Family
    const fontFamily = document.getElementById('fontFamily');
    if (fontFamily) {
        fontFamily.addEventListener('change', (e) => {
            updateThemeSetting('fontFamily', e.target.value);
        });
    }
    
    // Border Radius
    const borderRadius = document.getElementById('borderRadius');
    const borderRadiusValue = document.getElementById('borderRadiusValue');
    if (borderRadius) {
        borderRadius.addEventListener('input', (e) => {
            const value = e.target.value;
            if (borderRadiusValue) {
                borderRadiusValue.textContent = value + 'px';
            }
            updateThemeSetting('borderRadius', parseInt(value));
        });
    }
    
    // Navigation Settings
    const navStyle = document.getElementById('navStyle');
    if (navStyle) {
        navStyle.addEventListener('change', (e) => {
            updateNavigationSetting('style', e.target.value);
        });
    }
    
    const navBgColor = document.getElementById('navBgColor');
    const navBgColorText = document.getElementById('navBgColorText');
    if (navBgColor) {
        navBgColor.addEventListener('input', (e) => {
            const color = e.target.value;
            if (navBgColorText) navBgColorText.value = color;
            updateNavigationSetting('bgColor', color);
        });
    }
    
    const navTextColor = document.getElementById('navTextColor');
    const navTextColorText = document.getElementById('navTextColorText');
    if (navTextColor) {
        navTextColor.addEventListener('input', (e) => {
            const color = e.target.value;
            if (navTextColorText) navTextColorText.value = color;
            updateNavigationSetting('textColor', color);
        });
    }
    
    const navOpacity = document.getElementById('navOpacity');
    const navOpacityValue = document.getElementById('navOpacityValue');
    if (navOpacity) {
        navOpacity.addEventListener('input', (e) => {
            const value = e.target.value;
            if (navOpacityValue) {
                navOpacityValue.textContent = value + '%';
            }
            updateNavigationSetting('opacity', parseInt(value));
        });
    }
    
    const navBlur = document.getElementById('navBlur');
    if (navBlur) {
        navBlur.addEventListener('change', (e) => {
            updateNavigationSetting('blur', e.target.checked);
        });
    }
    
    const navMobileResponsive = document.getElementById('navMobileResponsive');
    if (navMobileResponsive) {
        navMobileResponsive.addEventListener('change', (e) => {
            updateNavigationSetting('mobileResponsive', e.target.checked);
        });
    }
    
    // Section toggles
    const sectionCheckboxes = document.querySelectorAll('.section-item input[type="checkbox"]');
    sectionCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const sectionId = e.target.id.replace('section-', '');
            if (connector) connector.toggleSection(sectionId, e.target.checked);
            
            if (window.portfolioBuilder) {
                window.portfolioBuilder.portfolioData.sections[sectionId].enabled = e.target.checked;
            }
        });
    });
    
    // Profile Picture Upload
    const profilePic = document.getElementById('profilePic');
    if (profilePic) {
        profilePic.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const imageUrl = event.target.result;
                    if (connector) connector.updateContent('profilePic', imageUrl);
                    
                    // Update preview
                    const preview = document.getElementById('profilePreview');
                    if (preview) {
                        preview.innerHTML = `<img src="${imageUrl}" alt="Profile Preview" style="max-width: 200px; border-radius: 8px;">`;
                    }
                    
                    if (window.portfolioBuilder) {
                        window.portfolioBuilder.portfolioData.personalInfo.profilePic = imageUrl;
                    }
                };
                reader.readAsDataURL(file);
            }
        });
    }
}

// Helper functions
function updateThemeColor(key, value) {
    if (window.portfolioBuilder) {
        window.portfolioBuilder.portfolioData.theme[key] = value;
    }
    
    debounce(() => {
        if (connector) {
            const theme = window.portfolioBuilder ? 
                window.portfolioBuilder.portfolioData.theme : 
                { [key]: value };
            connector.updateTheme(theme);
        }
    }, 300)();
}

function updateThemeSetting(key, value) {
    if (window.portfolioBuilder) {
        window.portfolioBuilder.portfolioData.theme[key] = value;
    }
    
    debounce(() => {
        if (connector) {
            const theme = window.portfolioBuilder ? 
                window.portfolioBuilder.portfolioData.theme : 
                { [key]: value };
            connector.updateTheme(theme);
        }
    }, 300)();
}

function updateNavigationSetting(key, value) {
    if (window.portfolioBuilder) {
        window.portfolioBuilder.portfolioData.navigation[key] = value;
    }
    
    debounce(() => {
        if (connector) {
            const navConfig = window.portfolioBuilder ? 
                window.portfolioBuilder.portfolioData.navigation : 
                { [key]: value };
            connector.updateNavigation(navConfig);
        }
    }, 300)();
}

function applyRealTimeCustomizations() {
    if (!window.portfolioBuilder || !connector) return;
    
    const data = window.portfolioBuilder.portfolioData;
    
    // Apply theme
    if (data.theme) {
        connector.updateTheme(data.theme);
    }
    
    // Apply navigation
    if (data.navigation) {
        connector.updateNavigation(data.navigation);
    }
    
    // Apply content
    if (data.personalInfo) {
        Object.keys(data.personalInfo).forEach(key => {
            connector.updateContent(key, data.personalInfo[key]);
        });
    }
    
    // Apply section visibility
    if (data.sections) {
        Object.keys(data.sections).forEach(sectionId => {
            connector.toggleSection(sectionId, data.sections[sectionId].enabled);
        });
    }
}

// Debounce helper - use global debounce from builder.js
// No need to redefine, it's already available globally

// Device view switcher with real-time update
function switchDeviceView(device) {
    const previewFrame = document.getElementById('previewFrame');
    const deviceIndicator = document.getElementById('deviceIndicator');
    
    if (!previewFrame) return;
    
    // Remove active class from all buttons
    document.querySelectorAll('.preview-controls .btn-icon').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Add active class to clicked button
    const button = document.getElementById(device + 'View');
    if (button) button.classList.add('active');
    
    // Apply device-specific styles
    switch(device) {
        case 'desktop':
            previewFrame.style.width = '100%';
            previewFrame.style.maxWidth = 'none';
            if (deviceIndicator) {
                deviceIndicator.innerHTML = '<i class="fas fa-desktop" style="margin-right: 0.25rem;"></i> Desktop View';
            }
            break;
        case 'tablet':
            previewFrame.style.width = '768px';
            previewFrame.style.maxWidth = '100%';
            if (deviceIndicator) {
                deviceIndicator.innerHTML = '<i class="fas fa-tablet-alt" style="margin-right: 0.25rem;"></i> Tablet View (768px)';
            }
            break;
        case 'mobile':
            previewFrame.style.width = '375px';
            previewFrame.style.maxWidth = '100%';
            if (deviceIndicator) {
                deviceIndicator.innerHTML = '<i class="fas fa-mobile-alt" style="margin-right: 0.25rem;"></i> Mobile View (375px)';
            }
            break;
    }
}

// Add Custom Section
function addCustomSection() {
    const modal = document.getElementById('sectionModal');
    const modalBody = document.getElementById('modalBody');
    const modalTitle = document.getElementById('modalTitle');
    
    if (!modal || !modalBody || !modalTitle) return;
    
    modalTitle.textContent = 'Add Custom Section';
    
    modalBody.innerHTML = `
        <div class="control-group">
            <label>Section ID</label>
            <input type="text" id="customSectionId" placeholder="my-section" pattern="[a-z-]+" required>
            <small style="color: #6b7280;">Use lowercase letters and hyphens only</small>
        </div>
        <div class="control-group">
            <label>Section Title</label>
            <input type="text" id="customSectionTitle" placeholder="My Section" required>
        </div>
        <div class="control-group">
            <label>Content</label>
            <textarea id="customSectionContent" rows="6" placeholder="Enter HTML content..." required></textarea>
        </div>
        <div class="control-group">
            <label>Insert Position</label>
            <select id="customSectionPosition">
                <option value="0">At the beginning</option>
                <option value="1">After Hero</option>
                <option value="2">After About</option>
                <option value="3">After Skills</option>
                <option value="4">After Experience</option>
                <option value="5">After Projects</option>
                <option value="6">After Education</option>
                <option value="7">At the end</option>
            </select>
        </div>
    `;
    
    modal.style.display = 'flex';
    
    // Setup save handler
    const saveBtn = document.getElementById('saveModal');
    const newHandler = () => {
        const id = document.getElementById('customSectionId').value;
        const title = document.getElementById('customSectionTitle').value;
        const content = document.getElementById('customSectionContent').value;
        const position = parseInt(document.getElementById('customSectionPosition').value);
        
        if (id && title && content) {
            if (connector) connector.addSection({ id, title, content, position });
            
            // Add to sections list
            if (window.portfolioBuilder) {
                window.portfolioBuilder.portfolioData.sections[id] = {
                    enabled: true,
                    order: position,
                    custom: true,
                    title,
                    content
                };
            }
            
            modal.style.display = 'none';
            saveBtn.removeEventListener('click', newHandler);
        }
    };
    
    saveBtn.addEventListener('click', newHandler);
}

// Section Editor
function editSection(sectionId) {
    const modal = document.getElementById('sectionModal');
    const modalBody = document.getElementById('modalBody');
    const modalTitle = document.getElementById('modalTitle');
    
    if (!modal || !modalBody || !modalTitle) return;
    
    modalTitle.textContent = `Edit ${sectionId.charAt(0).toUpperCase() + sectionId.slice(1)} Section`;
    
    // Load section-specific editor based on section type
    switch(sectionId) {
        case 'skills':
            loadSkillsEditor(modalBody);
            break;
        case 'experience':
            loadExperienceEditor(modalBody);
            break;
        case 'projects':
            loadProjectsEditor(modalBody);
            break;
        case 'education':
            loadEducationEditor(modalBody);
            break;
        default:
            modalBody.innerHTML = '<p>Editor for this section is not yet implemented.</p>';
    }
    
    modal.style.display = 'flex';
}

// Skills Editor
function loadSkillsEditor(container) {
    const skills = window.portfolioBuilder ? 
        window.portfolioBuilder.portfolioData.skills : [];
    
    container.innerHTML = `
        <div id="skillsList">
            ${skills.map((skill, index) => `
                <div class="skill-editor-item" data-index="${index}">
                    <input type="text" value="${skill.name}" placeholder="Skill name" 
                           onchange="updateSkill(${index}, 'name', this.value)">
                    <input type="range" min="0" max="100" value="${skill.level}" 
                           oninput="updateSkill(${index}, 'level', this.value); this.nextElementSibling.textContent = this.value + '%'">
                    <span>${skill.level}%</span>
                    <button onclick="removeSkill(${index})" class="btn-icon"><i class="fas fa-trash"></i></button>
                </div>
            `).join('')}
        </div>
        <button onclick="addSkill()" class="btn btn-secondary" style="width: 100%; margin-top: 1rem;">
            <i class="fas fa-plus"></i> Add Skill
        </button>
    `;
}

// Initialize when builder loads
document.addEventListener('DOMContentLoaded', () => {
    // Create template engine instance
    const templateEngine = new TemplateEngine();
    
    // Setup all real-time listeners
    setupRealTimeListeners();
    
    // Make template engine globally accessible
    window.templateEngine = templateEngine;
    window.switchDeviceView = switchDeviceView;
    window.addCustomSection = addCustomSection;
    window.editSection = editSection;
    
    console.log('Real-time preview system initialized');
});
