import Glide from '@glidejs/glide'
/**
 * Initialize app carousels
 */
export function initializeCarouselApps() {

  const appCarousels = document.querySelectorAll('.carousel-app-glide')

  if (appCarousels.length > 0) {
    const initCarousels = () => {

      appCarousels.forEach(appCarousel => {

        let glide = new Glide(appCarousel, {
          perView: 1,
          gap: 0,
          breakpoints: {
            768: {
              gap: 20
            }
          }
        })
        glide.mount()
      })

      window.dispatchEvent(new Event('resize'))
    }

    initCarousels()
  }
}