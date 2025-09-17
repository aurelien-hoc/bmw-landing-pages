import Glide from '@glidejs/glide'
/**
 * Initialize text blocks carousels
 */
export function initializeCarouselTextBlocks() {

  const textBlocksCarousels = document.querySelectorAll('.carousel-text-blocks'),
        sectionCarousel = document.querySelectorAll('.section-carousel-text-blocks')

  if (textBlocksCarousels.length > 0) {
    const initCarousels = () => {

      textBlocksCarousels.forEach(textBlockCarousel => {

        let glide = new Glide(textBlockCarousel, {
          perView: 1,
          gap: 0,
          breakpoints: {
            768: {
              gap: 20
            }
          }
        })
        glide.mount()


        textBlockCarousel.querySelectorAll('.glide__slide').forEach(slide => {

          let element = slide

          let observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
              if (mutation.attributeName === "class") {
                let oldClassValue = mutation.oldValue,
                    currentClassValue = mutation.target.className,
                    text = element.querySelector('p'),
                    link = element.querySelector('a')


                if (!oldClassValue.includes('glide__slide--active') && currentClassValue.includes('glide__slide--active')) {
                  console.log('glide__slide--active class has been added.')
                  console.log(element)
                  text.style.height = text.scrollHeight + 'px'
                  link.style.height = link.scrollHeight + 'px'

                  setTimeout(() => {
                    text.style.height = 'auto'
                    link.style.height = 'auto'
                  }, 500)
                }

                if (oldClassValue.includes('glide__slide--active') && !currentClassValue.includes('glide__slide--active')) {
                  console.log('glide__slide--active class has been removed.')
                  console.log(element)
                  text.style.height = '0px'
                  link.style.height = '0px'
                }
              }
            })
          })
          observer.observe(element, { attributes: true, attributeOldValue: true })
        })




      })

      window.dispatchEvent(new Event('resize'))
    }

    if(!sectionCarousel[0].classList.contains('noCarousel')) {
      initCarousels()
    }



  }
}