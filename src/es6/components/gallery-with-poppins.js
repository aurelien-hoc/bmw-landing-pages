// import {inIframe, iFrameIsLoaded} from './utilities'
// const throttle = require('lodash/throttle')
import {inIframe} from './utilities'
import Glide from '@glidejs/glide'

/**
 * Initialize focus on scroll sections
 */
export function initializeGalleryWithPoppins() {

  const galleries = document.querySelectorAll('.section-gallery-with-poppins')
  let glide = null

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
            poppinBlock.querySelectorAll('ol li')
            stepButton.classList.add('active')
            console.log(stepButton)
            console.log(stepButton.parentNode.parentNode.parentNode)
            console.log('#' + stepButton.getAttribute('data-target'))

            stepButton.parentNode.parentNode.parentNode.querySelector('#' + stepButton.getAttribute('data-target')).classList.add('active')
          })
        })

        stepImages.forEach(stepImage => {

          stepImage.addEventListener('click', () => {
            stepButtons.forEach(stepButton => {
              stepButton.classList.remove('active')
            })
            stepImages.forEach(stepImage => {
              stepImage.classList.remove('active')
            })
            let nextImage = stepImage.nextElementSibling
            if(!nextImage) {
              nextImage = stepImages[0];
            }

            nextImage.classList.add('active')
            document.querySelector('li[data-target="' + nextImage.getAttribute('id') + '"]').classList.add('active')
          })
        })
      })

      poppinButtons.forEach(poppinButton => {
        poppinButton.addEventListener('click', (event) => {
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

            setTimeout(() => {
              let poppinPositionTop = inIframe() ? event.target.getBoundingClientRect().top : event.target.offsetTop,
                  scrollDistance = poppinPositionTop
              if (window.matchMedia('(max-width: 768px)').matches) {
                poppinPositionTop+=30
              }
              poppin.style.top = poppinPositionTop + 'px'
              if ('parentIFrame' in window) {
                parentIFrame.scrollTo(0, scrollDistance)
              } else {
                window.scrollTo(0, scrollDistance)
              }
            }, 20)
          }

          if (!glide) {
            glide = new Glide(poppin, {
              type: 'slider',
              perView: 1,
              gap: 0,
              startAt: poppinButton.dataset.poppinIndex,
              breakpoints: {
                768: {
                  gap: 20
                }
              }
            })
            glide.on('build.before', function (move) {

            })
            glide.on('run.before', function (move) {
              console.log(move)
            })
            glide.mount()
          } else {
            glide.go('=' + poppinButton.dataset.poppinIndex)
          }

        })
      })

      poppinCloseBtn.addEventListener('click', () => {
        gallery.classList.remove('display-popup')
      })
    })
  }

}
