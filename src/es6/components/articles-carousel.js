import Glide from '@glidejs/glide'

/**
 * Initialize articles carousel (only visible on mobile)
 */
export function initializeArticlesMobileCarousels() {

  const carousel = document.querySelector('.articles-glide')

  if (carousel) {

    const initCarousels = () => {

        let glide = new Glide('.articles-glide', {
          perView: 3,
          gap: 0,
          breakpoints: {
            768: {
              perView: 1,
            }
          }
        })
        glide.mount()
    }

    initCarousels()
  }
}