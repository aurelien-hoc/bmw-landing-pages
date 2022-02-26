import {inIframe} from './utilities'
/**
 * Initialize anchor links
 */
export function initializeAnchorLinks() {

  if (document.querySelector('[href^="#"]')) {

    document.addEventListener('click', e => {
      if (e.target.matches('[href^="#"], [href^="#"] *')) {
        e.preventDefault()
        let link
        if (e.target.matches('a')) {
          link = e.target
        } else {
          link = e.target.closest('a')
        }
        let scrollTarget = document.getElementById(link.getAttribute('href').substring(1)),
            offset = inIframe() ? iframeOffsetTop : 0,
            scrollDistance = scrollTarget.offsetTop + offset

        // window.parent.scroll({top: scrollDistance, left: 0, behavior: 'smooth'})
        inIframe() ? window.parent.scrollTo(0,scrollDistance) : window.scrollTo(0,scrollDistance)
      }
    })
  }
}