/**
 * Savitri Flooring - Centralized Site Configuration
 * Production: v0.4.0 | Branch: sprint-4/lead-capture-real-data
 * 
 * One authoritative source for WhatsApp number and form endpoints.
 * Empty endpoints indicate unconfigured state - no network requests will be made.
 * 
 * APPROVED CONFIGURATION:
 * - WhatsApp Number: 918791765762 (digits only, international format)
 * - Form Endpoints: Empty (activation pending)
 */

const SITE_CONFIG = Object.freeze({
    // Official WhatsApp number - digits only format, no plus sign, spaces, or punctuation
    whatsappNumber: "918791765762",
    
    // Form processing endpoints (empty = unconfigured)
    projectFormEndpoint: "",
    sampleKitFormEndpoint: ""
});

// Validation helper for WhatsApp number
function isValidWhatsAppNumber(number) {
    if (!number || typeof number !== 'string') return false;
    return /^\d{10,15}$/.test(number) && number.length >= 10;
}

// Export for module compatibility (deferred script loading)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SITE_CONFIG, isValidWhatsAppNumber };
}