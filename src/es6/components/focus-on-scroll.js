import {inIframe, iFrameIsLoaded} from './utilities'
const throttle = require('lodash/throttle')

/**
 * Initialize focus on scroll sections
 */
export function initializeFocusOnScroll() {

  const items = document.querySelectorAll('.focus-on-scroll-item'),
        iconsHoverImages = document.querySelectorAll('.image-with-icon-icon')

  if (items.length > 0) {
    items.forEach(item => {
      item.addEventListener('click', () => {
        items.forEach(item => { item.classList.remove('active') })
        iconsHoverImages.forEach(iconHoverImage => {
          iconHoverImage.querySelectorAll('img').forEach(img => {
            img.classList.remove('active')
          })
        })
        item.classList.add('active')
        iconsHoverImages.forEach(iconHoverImage => {
          iconHoverImage.querySelectorAll('img')[item.getAttribute('data-focus') - 1].classList.add('active')
        })
      })
    })
  }

  // const initFocusOnScroll = () => {
  //   document.querySelectorAll('.focus-on-scroll').forEach(focusOnScroll => {
  //
  //     const navigationItems = focusOnScroll.querySelectorAll('.focus-on-scroll-item'),
  //           iconsHoverImages = focusOnScroll.querySelectorAll('.image-with-icon-icon')
  //     let mappingData = [0]
  //
  //     const updateNavigation = () => {
  //       let placementTop = inIframe() ? parentScroll - iframeOffsetTop : window.scrollY,
  //           index = mappingData.findIndex((value) => placementTop <= value),
  //           currentPosition = index === -1 ? mappingData.length : index
  //
  //       navigationItems.forEach(navItem => {
  //         navItem.classList.remove('shown')
  //       })
  //
  //       iconsHoverImages.forEach(iconHoverImage => {
  //         iconHoverImage.querySelectorAll('img').forEach(iconHoverImage => {
  //           iconHoverImage.classList.remove('shown')
  //         })
  //       })
  //
  //       if ( currentPosition === 0 ) {
  //         navigationItems[currentPosition].classList.add('shown')
  //         iconsHoverImages.forEach(iconHoverImage => {
  //           iconHoverImage.children.item(currentPosition).classList.add('shown')
  //         })
  //       } else if ( currentPosition !== 1 ) {
  //         navigationItems[currentPosition - 2].classList.add('shown')
  //         iconsHoverImages.forEach(iconHoverImage => {
  //           iconHoverImage.children.item(currentPosition - 2).classList.add('shown')
  //         })
  //       } else if ( currentPosition === 1 ) {
  //         navigationItems[0].classList.add('shown')
  //         iconsHoverImages.forEach(iconHoverImage => {
  //           iconHoverImage.children.item(0).classList.add('shown')
  //         })
  //       }
  //     }
  //
  //     const getStepsMapping = () => {
  //       mappingData = [0]
  //       const firstElementTitle = navigationItems[0].querySelector('h3'),
  //             rect = firstElementTitle.getBoundingClientRect(),
  //             rectBody = document.body.getBoundingClientRect()
  //       let stepsStart, wHeight
  //       if (inIframe()) {
  //         wHeight = parentWindowHeight
  //         stepsStart = (rect.top - rectBody.top + iframeOffsetTop) - wHeight
  //       } else {
  //         wHeight = window.innerHeight
  //         stepsStart = (rect.top - rectBody.top) - wHeight
  //       }
  //       let multiplier = window.matchMedia('(max-width: 768px)').matches ? 1.4 : 1.75,
  //           stepsGap = (wHeight / multiplier) / navigationItems.length
  //       let i = 1
  //       navigationItems.forEach(o => {
  //         mappingData.push(Math.round(stepsStart + (i * stepsGap)))
  //         i++
  //       })
  //       updateNavigation()
  //     }
  //
  //     getStepsMapping()
  //     updateNavigation()
  //
  //     let targetWindow
  //     // let targetWindow = inIframe() ? window.parent : window
  //
  //     if ('parentIFrame' in window) {
  //       targetWindow = parentIFrame
  //     } else {
  //       targetWindow = window
  //     }
  //     targetWindow.addEventListener('resize', throttle(getStepsMapping, 300))
  //     targetWindow.addEventListener('scroll', throttle(updateNavigation, 300))
  //   })
  // }
  //
  // const initFocusOnScrollInIframe = () => {
  //   if (iFrameIsLoaded()) {
  //     initFocusOnScroll()
  //   } else {
  //     setTimeout(() => {
  //       initFocusOnScrollInIframe()
  //     }, 500)
  //   }
  // }
  //
  // if (inIframe()) {
  //   initFocusOnScrollInIframe()
  // } else {
  //   setTimeout(() => {
  //     initFocusOnScroll()
  //   }, 1000)
  // }
}