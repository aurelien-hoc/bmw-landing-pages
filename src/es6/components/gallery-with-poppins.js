// import {inIframe, iFrameIsLoaded} from './utilities'
// const throttle = require('lodash/throttle')
import {inIframe} from './utilities'

/**
 * Initialize focus on scroll sections
 */
export function initializeGalleryWithPoppins() {

  const galleries = document.querySelectorAll('.section-gallery-with-poppins')

  if (galleries.length > 0) {
    galleries.forEach(gallery => {

      let poppin = gallery.querySelector('.gallery-poppin'),
          poppinButtons = gallery.querySelectorAll('.gallery-poppin-block'),
          poppinCloseBtn = gallery.querySelector('.gallery-poppin-close'),
          poppinBlocks = gallery.querySelectorAll('.gallery-poppin-poppin-block '),
          seeMoreBtn = gallery.querySelector('.poppin-carousel-see-more')

      seeMoreBtn.addEventListener('click', () => {
        let text = seeMoreBtn.getAttribute('data-switch-text')
        seeMoreBtn.setAttribute('data-switch-text', seeMoreBtn.querySelector('.text').textContent)
        seeMoreBtn.querySelector('.text').innerHTML = text
        gallery.classList.toggle('see-more')
        if (!gallery.classList.contains('see-more')) {
          let scrollTarget = seeMoreBtn,
              offset = inIframe() ? iframeOffsetTop : 0,
              scrollDistance = scrollTarget.offsetTop + offset - (inIframe ? window.parent.innerHeight * 0.90 : window.clientHeight * 0.90)

          // console.log(inIframe ? window.parent.innerHeight * 0.90 : window.clientHeight)
          inIframe() ? window.parent.scrollTo({
            top: scrollDistance,
            behavior: 'smooth'
          }) : window.scrollTo({
            top: scrollDistance,
            behavior: 'smooth'
          })
        }
      })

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
        poppinButton.addEventListener('click', (event) => {
          // close active popin
          if(document.querySelector('.gallery-poppin-poppin-block.active')) {
            document.querySelector('.gallery-poppin-poppin-block.active').classList.remove('active')
          }
          gallery.classList.add('display-popup')
          let poppinBlock = document.getElementById(poppinButton.getAttribute('data-target')),
              stepButtons = poppinBlock.querySelectorAll('ol li'),
              stepImages = poppinBlock.querySelectorAll('.gallery-poppin-poppin-image-holder')
          stepButtons.forEach(stepButton => {
            stepButton.classList.remove('active')
          })
          stepImages.forEach(stepImage => {
            stepImage.classList.remove('active')
          })
          stepButtons[0].classList.add('active')
          stepImages[0].classList.add('active')
          if (window.matchMedia('(max-width: 768px)').matches) {
            // console.log(event.target.getBoundingClientRect().top)
            setTimeout(() => {
              let poppinPositionTop = inIframe() ? event.target.getBoundingClientRect().top : event.target.offsetTop,
                  scrollDistance = poppinPositionTop
              poppin.style.top = poppinPositionTop + 'px'
              if ('parentIFrame' in window) {
                parentIFrame.scrollTo(0, scrollDistance)
              } else {
                window.scrollTo(0, scrollDistance)
              }
            }, 20)
          }
          poppinBlock.classList.add('active')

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
