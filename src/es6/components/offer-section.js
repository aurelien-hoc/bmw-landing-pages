import Glide from '@glidejs/glide'

/**
 * Initialize offer section
 */
export function initializeOfferSection() {

  const offerCarousels = document.querySelectorAll('.offer-glide')

  if (offerCarousels.length > 0) {
    const initCarousels = () => {

      offerCarousels.forEach(offerCarousel => {

        let glide = new Glide(offerCarousel, {
          perView: 1,
          startAt: 0,
          gap: 0,
          rewind: false,
        })
        glide.mount()

        let clickableItems = offerCarousel.querySelectorAll('.offer-list-item')

        clickableItems.forEach(clickableItem => {
          clickableItem.addEventListener('click', () => {
            clickableItems.forEach(clickableItem => {
              clickableItem.classList.remove('active')
            })
            clickableItem.classList.add('active')
          })
        })
      })

      window.dispatchEvent(new Event('resize'))
    }

    initCarousels()


  }
}