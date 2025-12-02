const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'templates');
const generatedDir = path.join(__dirname, 'templates-generated');

let totalProcessed = 0;

function makeTemplateManipulable(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    // Skip if already processed
    if (content.includes('data-builder="ready"')) {
        return false;
    }
    
    // Add builder-ready marker to HTML tag
    content = content.replace(
        /<html([^>]*)>/i,
        '<html$1 data-builder="ready">'
    );
    
    // Add data-element to navigation
    if (!content.match(/<nav[^>]*data-element="/i)) {
        content = content.replace(
            /<nav(\s+)/gi,
            '<nav data-element="nav"$1'
        );
        modified = true;
    }
    
    // Add data-section to sections
    const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];
    sections.forEach(section => {
        const regex = new RegExp(`<section([^>]*?)id="${section}"`, 'gi');
        if (!content.match(new RegExp(`data-section="${section}"`, 'i'))) {
            content = content.replace(
                regex,
                `<section$1id="${section}" data-section="${section}"`
            );
            modified = true;
        }
    });
    
    // Wrap template variables with data attributes
    const variables = [
        'fullName', 'jobTitle', 'bio', 'email', 'phone', 'location',
        'linkedin', 'github', 'twitter', 'website'
    ];
    
    variables.forEach(variable => {
        // Only wrap if not already wrapped
        const regex = new RegExp(`(?<!data-content="${variable}">)\\{\\{${variable}\\}\\}`, 'g');
        content = content.replace(
            regex,
            `<span data-content="${variable}">{{${variable}}}</span>`
        );
    });
    
    // Add data-content to images
    content = content.replace(
        /class="profile-pic"/g,
        'class="profile-pic" data-content="profilePic"'
    );
    
    content = content.replace(
        /class="hero-image"/g,
        'class="hero-image" data-content="heroImage"'
    );
    
    // Add data attributes to skill bars
    content = content.replace(
        /class="skill-progress"/g,
        'class="skill-progress" data-element="skill-bar"'
    );
    
    // Add data attributes to project cards
    content = content.replace(
        /class="project-card"/g,
        'class="project-card" data-element="project-card"'
    );
    
    // Add data attributes to experience items
    content = content.replace(
        /class="timeline-item"/g,
        'class="timeline-item" data-element="experience-item"'
    );
    
    // Add data attributes to social links
    content = content.replace(
        /class="social-link"/g,
        'class="social-link" data-element="social-link"'
    );
    
    // Inject CSS variables support
    if (!content.includes('/* Builder CSS Variables */')) {
        const cssVariables = `
    /* Builder CSS Variables */
    :root {
        --builder-primary: var(--primary, #6366f1);
        --builder-secondary: var(--secondary, #8b5cf6);
        --builder-bg: var(--bg, #ffffff);
        --builder-text: var(--text, #1f2937);
        --builder-border-radius: var(--border-radius, 8px);
    }
    
    /* Builder Navigation Overrides */
    nav[data-element="nav"] {
        background-color: var(--nav-bg, var(--builder-bg));
        color: var(--nav-text, var(--builder-text));
    }
    
    nav[data-element="nav"] a {
        color: var(--nav-text, var(--builder-text));
    }
    
    /* Builder Content Placeholders */
    [data-content] {
        display: inline;
    }
    
    /* Builder Section Visibility */
    section[data-section] {
        display: block;
    }
    
    section[data-section].builder-hidden {
        display: none !important;
    }
        `;
        
        content = content.replace(
            /<\/style>/,
            cssVariables + '\n    </style>'
        );
        modified = true;
    }
    
    // Inject Real-time Update Script
    if (!content.includes('window.builderAPI')) {
        const updateScript = `
    <script>
    // Portfolio Builder Real-time Update API
    window.builderAPI = {
        updateContent: function(key, value) {
            const elements = document.querySelectorAll('[data-content="' + key + '"]');
            elements.forEach(el => {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.value = value;
                } else if (el.tagName === 'IMG') {
                    el.src = value;
                    el.alt = value;
                } else if (el.tagName === 'A') {
                    el.href = value;
                } else {
                    el.textContent = value;
                }
            });
            
            // Update any remaining template variables
            this.replaceVariable(key, value);
        },
        
        replaceVariable: function(key, value) {
            const walker = document.createTreeWalker(
                document.body,
                NodeFilter.SHOW_TEXT,
                null,
                false
            );
            
            let node;
            while (node = walker.nextNode()) {
                if (node.nodeValue.includes('{{' + key + '}}')) {
                    const span = document.createElement('span');
                    span.setAttribute('data-content', key);
                    span.textContent = value;
                    node.parentNode.replaceChild(span, node);
                }
            }
        },
        
        updateTheme: function(theme) {
            const root = document.documentElement;
            if (theme.primaryColor) root.style.setProperty('--primary', theme.primaryColor);
            if (theme.secondaryColor) root.style.setProperty('--secondary', theme.secondaryColor);
            if (theme.bgColor) root.style.setProperty('--bg', theme.bgColor);
            if (theme.textColor) root.style.setProperty('--text', theme.textColor);
            if (theme.borderRadius !== undefined) root.style.setProperty('--border-radius', theme.borderRadius + 'px');
            if (theme.fontFamily) document.body.style.fontFamily = theme.fontFamily;
        },
        
        updateNavigation: function(config) {
            const nav = document.querySelector('[data-element="nav"]');
            if (!nav) return;
            
            const root = document.documentElement;
            if (config.bgColor) root.style.setProperty('--nav-bg', config.bgColor);
            if (config.textColor) root.style.setProperty('--nav-text', config.textColor);
            if (config.opacity !== undefined) nav.style.opacity = config.opacity / 100;
            
            if (config.blur) {
                nav.style.backdropFilter = 'blur(10px)';
                nav.style.webkitBackdropFilter = 'blur(10px)';
            } else {
                nav.style.backdropFilter = 'none';
                nav.style.webkitBackdropFilter = 'none';
            }
        },
        
        toggleSection: function(sectionId, enabled) {
            const section = document.querySelector('[data-section="' + sectionId + '"]');
            if (section) {
                if (enabled) {
                    section.classList.remove('builder-hidden');
                } else {
                    section.classList.add('builder-hidden');
                }
            }
        },
        
        addSection: function(sectionData) {
            const section = document.createElement('section');
            section.id = sectionData.id;
            section.setAttribute('data-section', sectionData.id);
            section.style.padding = '5rem 0';
            
            section.innerHTML = \`
                <div class="container">
                    <h2 class="section-title">\${sectionData.title}</h2>
                    <div class="section-content">\${sectionData.content}</div>
                </div>
            \`;
            
            const allSections = document.querySelectorAll('section[data-section]');
            if (sectionData.position >= allSections.length) {
                document.body.appendChild(section);
            } else {
                allSections[sectionData.position].parentNode.insertBefore(
                    section, 
                    allSections[sectionData.position]
                );
            }
        },
        
        updateSkills: function(skills) {
            const skillsSection = document.querySelector('[data-section="skills"]');
            if (!skillsSection) return;
            
            const skillBars = skillsSection.querySelectorAll('[data-element="skill-bar"]');
            skills.forEach((skill, index) => {
                if (skillBars[index]) {
                    skillBars[index].style.width = skill.level + '%';
                    const nameEl = skillBars[index].closest('.skill-card, .skill-item').querySelector('.skill-name');
                    if (nameEl) nameEl.textContent = skill.name;
                }
            });
        },
        
        refresh: function() {
            // Trigger any animations or re-render logic
            const sections = document.querySelectorAll('section[data-section]');
            sections.forEach(section => {
                section.style.opacity = '0';
                setTimeout(() => {
                    section.style.opacity = '1';
                }, 50);
            });
        }
    };
    
    // Make API accessible from parent window (for iframe usage)
    if (window.parent !== window) {
        window.parent.postMessage({ type: 'builder-ready' }, '*');
    }
    
    console.log('Portfolio Builder API initialized');
    </script>
        `;
        
        content = content.replace(
            /<\/body>/,
            updateScript + '\n</body>'
        );
        modified = true;
    }
    
    if (modified) {
        fs.writeFileSync(filePath, content);
        return true;
    }
    
    return false;
}

console.log('========== MAKING TEMPLATES MANIPULABLE ==========\n');

// Process main templates
console.log('Processing templates folder...');
const templateFiles = fs.readdirSync(templatesDir).filter(f => f.endsWith('.html') && !f.endsWith('.bak'));
let baseProcessed = 0;
templateFiles.forEach(file => {
    const filePath = path.join(templatesDir, file);
    if (makeTemplateManipulable(filePath)) {
        baseProcessed++;
        console.log(`✓ ${file}`);
    }
});

console.log(`\nProcessing templates-generated folder...`);
const generatedFiles = fs.readdirSync(generatedDir).filter(f => f.endsWith('.html'));
let genProcessed = 0;
generatedFiles.forEach(file => {
    const filePath = path.join(generatedDir, file);
    if (makeTemplateManipulable(filePath)) {
        genProcessed++;
    }
});
console.log(`✓ Processed ${genProcessed} generated templates`);

console.log('\n========== SUMMARY ==========');
console.log(`Base templates: ${baseProcessed}/${templateFiles.length} made manipulable`);
console.log(`Generated templates: ${genProcessed}/${generatedFiles.length} made manipulable`);
console.log(`Total: ${baseProcessed + genProcessed}/${templateFiles.length + generatedFiles.length}`);
console.log('\n✓ Templates now support:');
console.log('  - Real-time content updates');
console.log('  - Theme customization');
console.log('  - Navigation styling');
console.log('  - Section visibility toggle');
console.log('  - Custom section addition');
console.log('  - Dynamic skill updates');
console.log('  - Full Builder API integration');
