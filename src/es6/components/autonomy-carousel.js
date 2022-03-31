import Glide from '@glidejs/glide'
/**
 * Initialize autonomy carousels
 */
export function initializeAutonomyCarousels() {

  const autonomyCarousels = document.querySelectorAll('.autonomy-glide')

  if (autonomyCarousels.length > 0) {
    const initCarousels = () => {

      autonomyCarousels.forEach(autonomyCarousel => {

        let glide = new Glide(autonomyCarousel, {
          perView: 3,
          gap: 0,
          breakpoints: {
            768: {
              perView: 1,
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