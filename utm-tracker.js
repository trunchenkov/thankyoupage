/**
 * Universal UTM Parameter Tracking Script
 * Add this script to any page to capture and preserve UTM parameters across navigation
 */

(function() {
    'use strict';
    
    // Capture UTM parameters from URL
    function captureUTMParameters() {
        const urlParams = new URLSearchParams(window.location.search);
        
        const utmParams = {
            utm_source: urlParams.get('utm_source') || '',
            utm_medium: urlParams.get('utm_medium') || '',
            utm_campaign: urlParams.get('utm_campaign') || '',
            utm_term: urlParams.get('utm_term') || '',
            utm_content: urlParams.get('utm_content') || ''
        };
        
        // If any UTM parameter exists, save to sessionStorage
        const hasUtmParams = Object.values(utmParams).some(value => value !== '');
        
        if (hasUtmParams) {
            sessionStorage.setItem('utm_params', JSON.stringify(utmParams));
            console.log('✅ UTM parameters captured and stored:', utmParams);
        }
        
        return utmParams;
    }
    
    // Get stored UTM parameters
    function getStoredUTMParameters() {
        const stored = sessionStorage.getItem('utm_params');
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                console.error('Error parsing stored UTM parameters:', e);
                return {};
            }
        }
        return {};
    }
    
    // Build UTM query string from object
    function buildUTMQueryString(utmParams) {
        const params = [];
        
        for (const [key, value] of Object.entries(utmParams)) {
            if (value) {
                params.push(`${key}=${encodeURIComponent(value)}`);
            }
        }
        
        return params.length > 0 ? params.join('&') : '';
    }
    
    // Append UTM parameters to all internal links
    function appendUTMToLinks() {
        const storedUtm = getStoredUTMParameters();
        const utmQueryString = buildUTMQueryString(storedUtm);
        
        if (!utmQueryString) {
            return; // No UTM parameters to append
        }
        
        // Get all links on the page
        const links = document.querySelectorAll('a[href]');
        
        links.forEach(link => {
            const href = link.getAttribute('href');
            
            // Skip external links, anchor links, mailto, tel, etc.
            if (!href || 
                href.startsWith('#') || 
                href.startsWith('mailto:') || 
                href.startsWith('tel:') || 
                href.startsWith('javascript:') ||
                href.startsWith('http://') && !href.includes(window.location.hostname) ||
                href.startsWith('https://') && !href.includes(window.location.hostname)) {
                return;
            }
            
            // Skip if UTM parameters already exist in the link
            if (href.includes('utm_source') || href.includes('utm_medium') || href.includes('utm_campaign')) {
                return;
            }
            
            // Add UTM parameters to internal links
            const separator = href.includes('?') ? '&' : '?';
            const newHref = href + separator + utmQueryString;
            link.setAttribute('href', newHref);
        });
        
        console.log('✅ UTM parameters appended to internal links');
    }
    
    // Initialize on page load
    function init() {
        // Capture UTM parameters from current URL
        captureUTMParameters();
        
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', appendUTMToLinks);
        } else {
            appendUTMToLinks();
        }
        
        // Also append UTM to dynamically added links
        const observer = new MutationObserver(() => {
            appendUTMToLinks();
        });
        
        if (document.body) {
            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
        }
    }
    
    // Run initialization
    init();
    
    // Export functions for external use
    window.UTMTracker = {
        capture: captureUTMParameters,
        getStored: getStoredUTMParameters,
        buildQueryString: buildUTMQueryString
    };
})();
