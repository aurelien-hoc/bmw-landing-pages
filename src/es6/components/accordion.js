import {PanoViewer} from "@egjs/view360"

/**
 * Initialize simple accordions (can be used multiple times, but only one item is handled in each accordion)
 */
export function initializeAccordions() {

  const accordionButtons = document.querySelectorAll('.accordion-button')

  if (accordionButtons) {

    const openAccordion = (accordionButton) => {
      let accordion = accordionButton.nextElementSibling
      accordion.style.height = '0px'
      accordion.style.opacity = '0'
      accordionButton.setAttribute('aria-expanded', 'true')
      accordion.removeAttribute('tabindex')

      setTimeout(() => {
        accordion.style.height = accordion.scrollHeight + 'px'
        accordion.style.opacity = '1'
      }, 20)

      setTimeout(() => {
        accordion.style.height = 'auto'
      }, 220)
    }

    const closeAccordion = (accordionButton) => {
      let accordion = accordionButton.nextElementSibling
      accordion.style.height = accordion.scrollHeight + 'px'
      accordion.style.opacity = '1'
      accordionButton.setAttribute('aria-expanded', 'false')
      accordion.setAttribute('tabindex', '-1')

      setTimeout(() => {
        accordion.style.height = '0px'
        accordion.style.opacity = '0'
      }, 20)
    }

    accordionButtons.forEach(accordionButton => {
      accordionButton.addEventListener('click', () => {
        if (accordionButton.getAttribute('aria-expanded') === 'false') {
          openAccordion(accordionButton)
        } else {
          closeAccordion(accordionButton)
        }
      })
    })
  }
}