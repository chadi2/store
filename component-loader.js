// COMPONENT LOADER - Loads HTML templates and initializes components

class ComponentLoader {
    constructor() {
        this.templates = {};
        this.loadedComponents = new Set();
    }

    // Load component templates
    async loadTemplates() {
        try {
            const response = await fetch('component-templates.html');
            const html = await response.text();
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');

            // Extract all templates
            const templates = doc.querySelectorAll('template');
            templates.forEach(template => {
                this.templates[template.id] = template;
            });

            console.log('Templates loaded:', Object.keys(this.templates));
        } catch (error) {
            console.error('Error loading templates:', error);
        }
    }

    // Render component by ID
    renderComponent(componentId, targetSelector, data = {}) {
        const template = this.templates[componentId];
        if (!template) {
            console.error(`Template ${componentId} not found`);
            return;
        }

        const clone = template.content.cloneNode(true);
        const target = document.querySelector(targetSelector);

        if (!target) {
            console.error(`Target ${targetSelector} not found`);
            return;
        }

        // Replace template variables
        this.interpolateTemplate(clone, data);

        // Add to loaded components
        this.loadedComponents.add(componentId);

        target.appendChild(clone);
        return clone;
    }

    // Interpolate template variables
    interpolateTemplate(element, data) {
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null, false);

        while (walker.nextNode()) {
            const node = walker.currentNode;
            let text = node.textContent;

            // Replace {{variable}} with data values
            Object.keys(data).forEach(key => {
                const regex = new RegExp(`{{${key}}}`, 'g');
                text = text.replace(regex, data[key]);
            });

            node.textContent = text;
        }

        // Handle attributes
        const allElements = element.querySelectorAll('*');
        allElements.forEach(el => {
            Array.from(el.attributes).forEach(attr => {
                let value = attr.value;
                Object.keys(data).forEach(key => {
                    const regex = new RegExp(`{{${key}}}`, 'g');
                    value = value.replace(regex, data[key]);
                });
                el.setAttribute(attr.name, value);
            });
        });
    }

    // Load and render multiple components
    async loadComponents(components) {
        await this.loadTemplates();

        components.forEach(({ id, selector, data = {} }) => {
            this.renderComponent(id, selector, data);
        });
    }

    // Check if component is loaded
    isLoaded(componentId) {
        return this.loadedComponents.has(componentId);
    }

    // Remove component
    removeComponent(componentId, selector) {
        const target = document.querySelector(selector);
        if (target) {
            // Find and remove the component
            const component = target.querySelector(`[data-component="${componentId}"]`);
            if (component) {
                component.remove();
                this.loadedComponents.delete(componentId);
            }
        }
    }
}

// Global component loader instance
const componentLoader = new ComponentLoader();

// Auto-load common components on page load
document.addEventListener('DOMContentLoaded', async () => {
    // Load shared scripts
    await import('./shared-scripts.js');

    // Load common components for all pages
    await componentLoader.loadComponents([
        { id: 'overlay-template', selector: 'body' },
        { id: 'fab-template', selector: 'body' },
        { id: 'contact-bar-template', selector: 'body' }
    ]);

    // Load page-specific components
    const pageComponents = getPageComponents();
    await componentLoader.loadComponents(pageComponents);
});

// Get page-specific components based on current page
function getPageComponents() {
    const path = window.location.pathname;
    const components = [];

    // Common components for all pages
    components.push(
        { id: 'auth-modal-template', selector: 'body' },
        { id: 'profile-modal-template', selector: 'body' },
        { id: 'cart-modal-template', selector: 'body' },
        { id: 'product-details-modal-template', selector: 'body' },
        { id: 'checkout-modal-template', selector: 'body' },
        { id: 'wishlist-modal-template', selector: 'body' }
    );

    // Page-specific components
    if (path.includes('index.html') || path === '/' || path.endsWith('/')) {
        components.push(
            { id: 'sale-timer-template', selector: '.hero-section' },
            { id: 'purchase-feed-template', selector: '.container' }
        );
    }

    return components;
}

// Utility function to render product cards
function renderProductCard(product, container) {
    const cardData = {
        image: product.image,
        title: product.title,
        price: product.price,
        description: product.description,
        tag: product.tag || '',
        whatsappLink: product.whatsappLink,
        actionText: product.actionText || '💬 Message to Buy',
        urgency1: product.urgency1 || '',
        urgency2: product.urgency2 || ''
    };

    componentLoader.renderComponent('product-card-template', container, cardData);
}

// Export for use in other scripts
window.ComponentLoader = ComponentLoader;
window.componentLoader = componentLoader;
window.renderProductCard = renderProductCard;
