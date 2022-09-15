/**
 * Initialize simple accordions (can be used multiple times, but only one item is handled in each accordion)
 */
export function initializeAccordions() {

  const accordionButtons = document.querySelectorAll('.accordion-button')

  if (accordionButtons) {

    const openAccordion = (accordionButton, options) => {
      let accordion = accordionButton.nextElementSibling

      if (options.closeSiblings === true || options.closeSiblings === 'true' || options.closeSiblings === '') {
        let accordionSiblings = accordionButton.parentElement.querySelectorAll('.accordion-button')

        accordionSiblings.forEach(accordionSibling => {
          closeAccordion(accordionSibling, options)
        })
      }

      accordion.style.height = '0px'
      accordion.style.opacity = '0'
      accordionButton.setAttribute('aria-expanded', 'true')
      accordionButton.classList.add('accordion-button-open')
      accordion.removeAttribute('tabindex')
      accordion.classList.add('accordion-open')

      setTimeout(() => {
        accordion.style.height = accordion.scrollHeight + 'px'
        accordion.style.opacity = '1'
      }, 20)

      setTimeout(() => {
        accordion.style.height = 'auto'
      }, 220)
    }

    const closeAccordion = (accordionButton, options) => {
      if (accordionButton.classList.contains('accordion-button-open')) {
        let accordion = accordionButton.nextElementSibling
        accordion.style.height = accordion.scrollHeight + 'px'
        accordion.style.opacity = '1'
        accordionButton.setAttribute('aria-expanded', 'false')
        accordionButton.classList.remove('accordion-button-open')
        accordion.setAttribute('tabindex', '-1')
        accordion.classList.remove('accordion-open')

        setTimeout(() => {
          accordion.style.height = '0px'
          accordion.style.opacity = '0'
        }, 20)
      }
    }

    accordionButtons.forEach(accordionButton => {

      const options = {
        closeSiblings: accordionButton.getAttribute('data-close-siblings')
      }

      accordionButton.addEventListener('click', () => {
        if (accordionButton.getAttribute('aria-expanded') === 'false') {
          openAccordion(accordionButton, options)
        } else {
          closeAccordion(accordionButton, options)
        }
      })
    })
  }
}