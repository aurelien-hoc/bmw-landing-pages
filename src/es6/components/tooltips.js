import tippy from 'tippy.js'

/**
 * Initialize tooltips
 */
export function initializeTooltips() {

    if (document.querySelector('.info')) {

      tippy('.info', {
        content: (reference) => reference.getAttribute('data-tooltip'),
        allowHTML: true,
      })

    }
}