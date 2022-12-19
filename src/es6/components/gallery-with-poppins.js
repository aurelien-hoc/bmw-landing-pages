// import {inIframe, iFrameIsLoaded} from './utilities'
// const throttle = require('lodash/throttle')

/**
 * Initialize focus on scroll sections
 */
export function initializeGalleryWithPoppins() {

  const galleries = document.querySelectorAll('.section-gallery-with-poppins')

  if (galleries.length > 0) {
    galleries.forEach(gallery => {

      let poppinButtons = gallery.querySelectorAll('.gallery-poppin-block'),
          poppinCloseBtn = gallery.querySelector('.gallery-poppin-close'),
          poppinBlocks = gallery.querySelectorAll('.gallery-poppin-poppin-block ')

      poppinBlocks.forEach(poppinBlock => {
        let stepButtons = poppinBlock.querySelectorAll('ol li'),
            stepImages = poppinBlock.querySelectorAll('.gallery-poppin-poppin-image-holder')

        stepButtons.forEach(stepButton => {

          stepButton.addEventListener('click', () => {
            stepButtons.forEach(stepButton => {
              stepButton.classList.remove('active')
            })
            stepImages.forEach(stepImage => {
              stepImage.classList.remove('active')
            })
            stepButton.classList.add('active')
            document.getElementById(stepButton.getAttribute('data-target')).classList.add('active')
          })
        })
      })

      poppinButtons.forEach(poppinButton => {
        poppinButton.addEventListener('click', () => {
          gallery.classList.add('display-popup')
          document.getElementById(poppinButton.getAttribute('data-target')).classList.add('active')
        })
      })

      poppinCloseBtn.addEventListener('click', () => {
        gallery.classList.remove('display-popup')
        poppinBlocks.forEach(poppinBlock => {
          poppinBlock.classList.remove('active')
        })
      })
    })
  }

}