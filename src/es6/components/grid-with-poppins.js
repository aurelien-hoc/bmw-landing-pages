import {inIframe} from './utilities'
import Glide from '@glidejs/glide'

/**
 * Initialize grid with poppins
 */
export function initializeGridsWithPoppins() {

  const gridsWithPoppins = document.querySelectorAll('.grid-with-poppins-section')

  if (gridsWithPoppins) {

    const maskSpeed = 500

    const resetMask = mask => {

      setTimeout(() => {
        mask.classList.add('lock-animation')
        setTimeout(() => {
          mask.classList.remove('mask-out', 'mask-in')
          setTimeout(() => {
            mask.classList.remove('lock-animation')
          }, 20)
        }, 20)
      }, 20)
    }

    const addMask = mask => {
      mask.classList.add('mask-in')
    }

    const removeMask = mask => {
      mask.classList.add('mask-out')
    }

    const openPoppin = (grid, poppin, targetPoppin) => {
      addMask(grid.previousElementSibling)
      targetPoppin.classList.add('open')
      setTimeout(() => {
        navToSectionTop(grid)
        // grid.style.height = grid.scrollHeight + 'px'
        // grid.style.opacity = '1'
        poppin.style.height = '0px'
        poppin.style.opacity = '0'

        setTimeout(() => {
          // grid.style.height = '0px'
          // grid.style.opacity = '0'
          poppin.style.height = grid.scrollHeight + 'px'
          poppin.style.opacity = '1'
        }, 20)

        setTimeout(() => {
          poppin.style.height = 'auto'
          grid.closest('.grid-with-poppins-section').classList.add('poppin-open')

          setTimeout(() => {
            removeMask(grid.previousElementSibling)
            setTimeout(() => {

              resetMask(grid.previousElementSibling)
            }, maskSpeed)

            grid.previousElementSibling.classList.add('mask-out')
          }, 200)
        }, 520)
      }, maskSpeed)
    }

    const closePoppin = (grid, poppin) => {

      addMask(grid.previousElementSibling)
      setTimeout(() => {
        poppin.style.height = grid.scrollHeight + 'px'
        poppin.style.opacity = '1'
        // grid.style.height = '0px'
        // grid.style.opacity = '0'

        setTimeout(() => {
          poppin.style.height = '0px'
          poppin.style.opacity = '0'
          // grid.style.height = grid.scrollHeight + 'px'
          // grid.style.opacity = '1'
        }, 20)

        setTimeout(() => {
          // grid.style.height = 'auto'
          grid.closest('.grid-with-poppins-section').classList.remove('poppin-open')

          setTimeout(() => {
            // poppin.classList.add('poppin-open')
            setTimeout(() => {

              resetMask(grid.previousElementSibling)
              poppin.querySelectorAll('.poppin-list-item').forEach(item => { item.classList.remove('open') })
            }, maskSpeed)
            removeMask(grid.previousElementSibling)
          }, 200)
        }, 520)
      }, maskSpeed)
      // poppin.classList.remove('poppin-open')
    }

    const moveToPoppinSlide = (grid, poppin, glide, slideNum) => {
      --slideNum
      glide.go('='+slideNum+'')
      navToSectionTop(grid)
    }

    const navToSectionTop = (grid) => {
      let poppinSection = grid.closest('.grid-with-poppins-section'),
          offset = inIframe() ? iframeOffsetTop : 0,
          scrollDistance = poppinSection.offsetTop + offset,
          targetWindow

      if ('parentIFrame' in window) {
        targetWindow = parentIFrame
      } else {
        targetWindow = window
      }
      targetWindow.scrollTo(0,scrollDistance)
    }

    const glideHandleHeight = (poppin) => {
      const activeSlide = poppin.querySelector('.glide__slide--active'),
            activeSlideHeight = activeSlide ? activeSlide.offsetHeight : 0,
            glideTrack = poppin.querySelector('.glide__track'),
            glideTrackHeight = glideTrack ? glideTrack.offsetHeight : 0

      if (activeSlideHeight !== glideTrackHeight) {
        glideTrack.style.height = `${activeSlideHeight}px`
      }
    }

    gridsWithPoppins.forEach(gridsWithPoppin => {
      const grid = gridsWithPoppin.querySelector('.grid-with-poppins'),
            poppin = gridsWithPoppin.querySelector('.grid-with-poppins-poppin-container')

      let glide = new Glide('.poppin-list-' + grid.getAttribute('data-id'), {
        perView: 1,
        gap: 0,
      })

      glide.on('build.after', () => {
        glideHandleHeight(poppin)
      })

      glide.on('run.after', () => {
        glideHandleHeight(poppin)
      })

      glide.mount()

      document.body.addEventListener('click', e => {
        if (e.target.matches('.grid-with-poppins-btn')) {

          if(e.target.closest('.grid-with-poppins-section').classList.contains('poppin-open')) {
            let slideNum = e.target.closest('.grid-with-poppins-block').getAttribute('data-poppin')
            moveToPoppinSlide(grid, poppin, glide, slideNum)
          } else {
            let targetPoppin = poppin.querySelector('[data-poppin="'+ e.target.closest('.grid-with-poppins-block').getAttribute('data-poppin') +'"]'),
                slideNum = e.target.closest('.grid-with-poppins-block').getAttribute('data-poppin')
            openPoppin(grid, poppin, targetPoppin)
            moveToPoppinSlide(grid, poppin, glide, slideNum)
          }
        }
        if (e.target.matches('.poppin-close')) {
          closePoppin(grid, poppin)
        }
      })
    })
  }
}