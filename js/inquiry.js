/**
 * Savitri Flooring - Shared Inquiry Helper
 * Production: v0.4.0 | Branch: sprint-4/lead-capture-real-data
 * 
 * Centralized functionality for:
 * - WhatsApp number validation
 * - Inquiry message formatting
 * * URL encoding
 * - Explicit WhatsApp navigation
 * - Clipboard copying with fallback
 * - Accessible status feedback
 * - Endpoint availability checks
 */

// Validate WhatsApp number format (digits only, 10-15 digits)
function isValidWhatsAppNumber(number) {
    if (!number || typeof number !== 'string') return false;
    return /^\d{10,15}$/.test(number) && number.length >= 10;
}

// Generate WhatsApp URL with encoded message
function generateWhatsAppUrl(number, message) {
    if (!isValidWhatsAppNumber(number)) return null;
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${number}?text=${encodedMessage}`;
}

// Generate project inquiry message
function generateProjectInquiryMessage(formData) {
    const lines = [
        "Hello Savitri Flooring,",
        "",
        "I would like to request a project consultation and BOQ quotation.",
        "",
        `Name: ${formData.name || ''}`,
        `Organization: ${formData.organization || ''}`,
        `Email: ${formData.email || ''}`,
        `Phone: ${formData.phone || ''}`,
        `Project location: ${formData.location || ''}`,
        `Sport discipline: ${formData.sport || ''}`,
        `Timber preference: ${formData.timber || ''}`,
        `Approximate area: ${formData.area || 'N/A'} sq.ft`,
        `Requirement: ${formData.requirement || ''}`,
        `Additional notes: ${formData.notes || ''}`,
        "",
        "Source: savitriflooring.com/contact"
    ];
    return lines.join('\n');
}

// Generate sample kit inquiry message
function generateSampleKitInquiryMessage(formData) {
    const lines = [
        "Hello Savitri Flooring,",
        "",
        "I would like to request a sample kit.",
        "",
        `Name: ${formData.name || ''}`,
        `Organization: ${formData.organization || ''}`,
        `Phone/WhatsApp: ${formData.phone || ''}`,
        `Email: ${formData.email || ''}`,
        `City/State: ${formData.city || ''}`,
        `Required timber sample: ${formData.timberSample || ''}`,
        `Sub-floor component sample: ${formData.subfloorSample || 'None'}`,
        formData.notes ? `Additional notes: ${formData.notes}` : '',
        "",
        "Request physical timber and sub-floor component samples. Contact our team for availability and dispatch details.",
        "",
        "Source: savitriflooring.com/contact"
    ];
    return lines.filter(line => line !== '').join('\n');
}

// Generate BOQ message from calculator state
function generateBOQMessage(calcState) {
    const disclaimer = "Indicative material estimate only. Final quantities, technical configuration and pricing are subject to project-specific verification and official quotation.";
    
    const lines = [
        "Hello Savitri Flooring,",
        "",
        "I would like to request an official BOQ quotation.",
        "",
        `Sport: ${calcState.sportName || ''}`,
        `Court Length: ${calcState.length} ft`,
        `Court Width: ${calcState.width} ft`,
        `Timber Species: ${calcState.speciesName || ''}`,
        `Board Thickness: ${calcState.thickness}mm`,
        `Sub-Floor System: ${calcState.systemName || ''}`,
        `Wastage: ${calcState.wastage}%`,
        `Net Playing Area: ${calcState.netArea} SQFT (${calcState.netAreaM} m²)`,
        `Gross Ordered Area: ${calcState.grossArea} SQFT (${calcState.grossAreaM} m²)`,
        `Surface Timber Volume: ${calcState.cft} CFT`,
        `Surface Timber Running Feet: ${calcState.rft} RFT`,
        `Sub-Floor Pine Runners: ${calcState.runners} RFT`,
        `EPDM Shock Pad Requirements: ${calcState.pads} Units`,
        `Ventilation Skirting Perimeter: ${calcState.skirtingM} RMT (${calcState.perimeterRft} RFT)`,
        "",
        disclaimer,
        "",
        "Source: savitriflooring.com/calculator"
    ];
    return lines.join('\n');
}

// Open WhatsApp in new tab (user action required)
function openWhatsApp(url, element) {
    if (!url) return false;
    window.open(url, '_blank', 'noopener,noreferrer');
    if (element) {
        element.setAttribute('aria-label', 'Opening WhatsApp...');
    }
    return true;
}

// Copy to clipboard with accessibility feedback
async function copyToClipboard(text, feedbackElement) {
    try {
        await navigator.clipboard.writeText(text);
        if (feedbackElement) {
            feedbackElement.textContent = 'Copied to clipboard!';
            feedbackElement.setAttribute('aria-live', 'polite');
        }
        return true;
    } catch (err) {
        // Fallback: create temporary textarea element
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        if (feedbackElement) {
            feedbackElement.textContent = 'Copied to clipboard!';
            feedbackElement.setAttribute('aria-live', 'polite');
        }
        return true;
    }
}

// Format calculator state for BOQ message
function formatCalcStateForBOQ() {
    const presetSelect = document.getElementById('preset-select');
    const speciesSelect = document.getElementById('species-select');
    const thicknessSelect = document.getElementById('thickness-select');
    const systemSelect = document.getElementById('system-select');
    const wastageSlider = document.getElementById('wastage-slider');
    const lengthInput = document.getElementById('length-input');
    const widthInput = document.getElementById('width-input');
    const outNetSqft = document.getElementById('out-net-sqft');
    const outGrossSqft = document.getElementById('out-gross-sqft');
    const outSqMeters = document.getElementById('out-sq-meters');
    const outCft = document.getElementById('out-cft');
    const outRft = document.getElementById('out-rft');
    const outRunners = document.getElementById('out-runners');
    const outPads = document.getElementById('out-pads');
    const outSkirting = document.getElementById('out-skirting');
    
    // Get values from display elements (same as calculator output)
    const parseDisplayValue = (text) => {
        const match = text.match(/([\d,]+(?:\.\d+)?)/);
        return match ? parseFloat(match[1].replace(/,/g, '')) : 0;
    };
    
    const netAreaText = outNetSqft ? outNetSqft.textContent : '';
    const grossAreaText = outGrossSqft ? outGrossSqft.textContent : '';
    const sqMetersText = outSqMeters ? outSqMeters.textContent : '';
    const cftText = outCft ? outCft.textContent : '';
    const rftText = outRft ? outRft.textContent : '';
    const runnersText = outRunners ? outRunners.textContent : '';
    const padsText = outPads ? outPads.textContent : '';
    const skirtingText = outSkirting ? outSkirting.textContent : '';
    
    // Calculate perimeter from dimensions
    let length = 0, width = 0;
    if (presetSelect && presetSelect.value === 'custom') {
        length = parseFloat(lengthInput.value) || 0;
        width = parseFloat(widthInput.value) || 0;
    } else if (presetSelect) {
        const presetValues = {
            badminton_standard: { length: 44, width: 20 },
            badminton_arena: { length: 50, width: 24 },
            badminton_intl: { length: 54, width: 28 },
            basketball_fiba: { length: 105, width: 62.3 },
            basketball_hs: { length: 84, width: 50 },
            squash_wsf: { length: 32, width: 21 }
        };
        const p = presetValues[presetSelect.value] || { length: 60, width: 40 };
        length = p.length;
        width = p.width;
    }
    
    const perimeterFt = 2 * (length + width);
    const perimeterM = Math.ceil(perimeterFt * 0.3048);
    
    return {
        sportName: presetSelect ? presetSelect.options[presetSelect.selectedIndex].text : '',
        speciesName: speciesSelect ? speciesSelect.options[speciesSelect.selectedIndex].text : '',
        thickness: thicknessSelect ? thicknessSelect.value : '21',
        systemName: systemSelect ? systemSelect.options[systemSelect.selectedIndex].text : '',
        wastage: wastageSlider ? wastageSlider.value : '10',
        length: length,
        width: width,
        netArea: parseDisplayValue(netAreaText),
        grossArea: parseDisplayValue(grossAreaText),
        netAreaM: sqMetersText,
        grossAreaM: sqMetersText,
        cft: parseDisplayValue(cftText),
        rft: parseDisplayValue(rftText),
        runners: parseDisplayValue(runnersText),
        pads: parseDisplayValue(padsText),
        skirtingM: perimeterM,
        perimeterRft: perimeterFt
    };
}

// Export for module compatibility (deferred script loading)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isValidWhatsAppNumber,
        generateWhatsAppUrl,
        generateProjectInquiryMessage,
        generateSampleKitInquiryMessage,
        generateBOQMessage,
        openWhatsApp,
        copyToClipboard,
        formatCalcStateForBOQ
    };
}