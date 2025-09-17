import Glide from '@glidejs/glide'
/**
 * Initialize table slidables
 */
export function initializeTableSlidables() {

  const tableSlidablesCarousels = document.querySelectorAll('.table-slidable-glide')

  if (tableSlidablesCarousels.length > 0) {
    const initCarousels = () => {

      tableSlidablesCarousels.forEach(tableSlidablesCarousel => {
        let seeMoreBtn = tableSlidablesCarousel.nextElementSibling.firstElementChild

        seeMoreBtn.addEventListener('click', () => {
          let text = seeMoreBtn.getAttribute('data-switch-text')
          seeMoreBtn.setAttribute('data-switch-text', seeMoreBtn.textContent)
          seeMoreBtn.innerHTML = text
          tableSlidablesCarousel.classList.toggle('see-more')
        })

        let glide = new Glide(tableSlidablesCarousel, {
          type: 'carousel',
          perView: 3,
          gap: 0,
          startAt: -1,
        })
        glide.mount()

        let activeColumnContent = tableSlidablesCarousel.querySelector('.glide__slide--active + .glide__slide').innerHTML
        tableSlidablesCarousel.querySelector('.slidable-duplicate').innerHTML = activeColumnContent

        // const glideHandleHeight = (poppin) => {
        //   const activeSlide = poppin.querySelector('.glide__slide--active'),
        //     activeSlideHeight = activeSlide ? activeSlide.offsetHeight : 0,
        //     glideTrack = poppin.querySelector('.glide__track'),
        //     glideTrackHeight = glideTrack ? glideTrack.offsetHeight : 0
        //
        //   if (activeSlideHeight !== glideTrackHeight) {
        //     glideTrack.style.height = `${activeSlideHeight}px`
        //   }
        // }
        //
        // glide.on('build.after', () => {
        //   glideHandleHeight(poppin)
        // })
        //
        // glide.on('run.after', () => {
        //   glideHandleHeight(poppin)
        // })
      })

      window.dispatchEvent(new Event('resize'))
    }

    initCarousels()

    const accordions = document.querySelectorAll(".accordion");
    accordions.forEach(button => {
      button.addEventListener("click", () => {
        button.classList.toggle("active");
        const panel = button.closest("tr").nextElementSibling.querySelector(".panel");
        panel.classList.toggle("open");
      });
    });
  }
}