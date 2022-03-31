const throttle = require('lodash/throttle')
import {iFrameIsLoaded, inIframe, isInViewport} from './utilities'

/**
 * Initialize animated texts
 */

export function initializeAnimatedTexts() {

  const animatedTexts = document.querySelectorAll('.animated-text')

  if (animatedTexts.length > 0) {

    const letterByLetter = letter => {
      letter.classList.add('triggered')
      if (letter.nextElementSibling) {
        setTimeout(() => {
          letterByLetter(letter.nextElementSibling)
        }, 50)
      } else if (letter.parentElement.nextElementSibling && letter.parentElement.nextElementSibling.querySelector('.line > *:first-child')) {
        setTimeout(() => {
          letterByLetter(letter.parentElement.nextElementSibling.querySelector('.line > *:first-child'))
        }, 50)
      } else if (letter.parentElement.parentElement.nextElementSibling && letter.parentElement.parentElement.nextElementSibling.querySelector('.line > *:first-child')) {
        setTimeout(() => {
          letterByLetter(letter.parentElement.parentElement.nextElementSibling.querySelector('.line > *:first-child'))
        }, 50)
      }
    }

    const checkAnimatedTexts = () => {
      animatedTexts.forEach(animatedText => {

        if (!(animatedText.classList.contains('triggered')) && isInViewport(animatedText)) {
          animatedText.classList.add('triggered')
          if (animatedText.classList.contains('letter-by-letter')) {
            letterByLetter(animatedText.querySelector('.line > *:first-child'))
          }
        }
      })
    }

    const initAnimatedTexts = () => {
      checkAnimatedTexts()
      let targetWindow
      if ('parentIFrame' in window) {
        targetWindow = parentIFrame
      } else {
        targetWindow = window
      }
      targetWindow.addEventListener('resize', throttle(checkAnimatedTexts, 300))
      targetWindow.addEventListener('scroll', throttle(checkAnimatedTexts, 300))
    }

    const initAnimatedTextsInFrame = () => {
      if (iFrameIsLoaded()) {
        initAnimatedTexts()
      } else {
        setTimeout(() => {
          initAnimatedTextsInFrame()
        }, 500)
      }
    }

    if (inIframe()) {
      initAnimatedTextsInFrame()
    } else {
      // setTimeout(() => {
        initAnimatedTexts()
      // }, 1000)
    }
  }
}