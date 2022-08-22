import {inIframe} from './utilities'
import Glide from '@glidejs/glide'

/**
 * Initialize carousel with poppins
 */
export function initializeCarouselsWithPoppins() {

  const carouselsWithPoppins = document.querySelectorAll('.carousels-with-poppins-section')

  if (carouselsWithPoppins) {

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
      // console.log("grid:")
      // console.log(grid)
      // console.log("grid prev element:")
      // console.log(grid.previousElementSibling.previousElementSibling)
      addMask(grid.previousElementSibling.previousElementSibling)
      targetPoppin.classList.add('open')
      setTimeout(() => {
        navToSectionTop(grid)
        poppin.style.height = '0px'
        poppin.style.opacity = '0'

        setTimeout(() => {
          poppin.style.height = grid.scrollHeight + 'px'
          poppin.style.opacity = '1'
        }, 20)

        setTimeout(() => {
          poppin.style.height = 'auto'
          grid.closest('.carousels-with-poppins-section').classList.add('poppin-open')

          setTimeout(() => {
            removeMask(grid.previousElementSibling.previousElementSibling)
            setTimeout(() => {

              resetMask(grid.previousElementSibling.previousElementSibling)
            }, maskSpeed)

            grid.previousElementSibling.previousElementSibling.classList.add('mask-out')
          }, 200)
        }, 520)
      }, maskSpeed)
    }

    const closePoppin = (grid, poppin) => {

      addMask(grid.previousElementSibling.previousElementSibling)
      setTimeout(() => {
        poppin.style.height = grid.scrollHeight + 'px'
        poppin.style.opacity = '1'

        setTimeout(() => {
          poppin.style.height = '0px'
          poppin.style.opacity = '0'
        }, 20)

        setTimeout(() => {
          grid.closest('.carousels-with-poppins-section').classList.remove('poppin-open')

          setTimeout(() => {
            setTimeout(() => {

              resetMask(grid.previousElementSibling.previousElementSibling)
              poppin.querySelectorAll('.poppin-list-item').forEach(item => { item.classList.remove('open') })
            }, maskSpeed)
            removeMask(grid.previousElementSibling.previousElementSibling)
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
      let poppinSection = grid.closest('.carousels-with-poppins-section'),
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

    carouselsWithPoppins.forEach(carouselsWithPoppin => {
      const grid = carouselsWithPoppin.querySelector('.carousels-with-poppins'),
            poppin = carouselsWithPoppin.querySelector('.carousels-with-poppins-poppin-container'),
            allCarousels = carouselsWithPoppin.querySelectorAll('.glide[class*=poppin-carousel]'),
            moduleUniqueId = carouselsWithPoppin.getAttribute('data-id')

      let glide = new Glide('.poppin-list-' + moduleUniqueId, {
        perView: 1,
        gap: 0,
      })

      // console.log(allCarousels)
      let allCarouselsQty = 0
      allCarousels.forEach(carousel => {
        allCarouselsQty++
        if (carousel.classList.contains('poppin-carousel-v2')) {
          let glide = new Glide('.poppin-carousel-' + moduleUniqueId + '-' + allCarouselsQty, {
            perView: 5,
            gap: 0,
            rewind: true,
            startAt: 1,
            breakpoints: {
              768: {
                perView: 1,
                // gap: 13 background si carousel mobile,
                gap: 0,
                startAt: 2,
              }
            }
            // peek: {
            // before: 50,
            //   after: 50
            // }
          })
          glide.mount()
        } else {
          let glide = new Glide('.poppin-carousel-' + moduleUniqueId + '-' + allCarouselsQty, {
            perView: 3,
            gap: 0,
            rewind: true,
            startAt: 1,
            // peek: {
            // before: 50,
            //   after: 50
            // }
          })
          glide.mount()
        }
      })

      glide.on('build.after', () => {
        glideHandleHeight(poppin)
      })

      glide.on('run.after', () => {
        glideHandleHeight(poppin)
      })

      glide.mount()

      document.body.addEventListener('click', e => {
        if (e.target.matches('.carousels-with-poppins-btn')) {

          if(e.target.closest('.carousels-with-poppins-section').classList.contains('poppin-open')) {
            let slideNum = e.target.closest('.carousels-with-poppins-block').getAttribute('data-poppin')
            moveToPoppinSlide(grid, poppin, glide, slideNum)
          } else {
            let targetPoppin = poppin.querySelector('[data-poppin="'+ e.target.closest('.carousels-with-poppins-block').getAttribute('data-poppin') +'"]'),
                slideNum = e.target.closest('.carousels-with-poppins-block').getAttribute('data-poppin')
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