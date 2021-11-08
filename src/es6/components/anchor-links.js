/**
 * Initialize anchor links
 */
export function initializeAnchorLinks() {

    if (document.querySelector('[href^="#"]')) {

        document.addEventListener('click', e => {
          if (e.target.matches('[href^="#"]')) {
              e.preventDefault()

            let scrollTarget = document.getElementById(e.target.getAttribute('href').substring(1)),
                scrollDistance = window.matchMedia('(max-width: 768px)').matches ? scrollTarget.offsetTop - 73 : scrollTarget.offsetTop + 80

            // window.parent.scroll({top: scrollDistance, left: 0, behavior: 'smooth'})
            if ('parentIFrame' in window) {
              parentIFrame.scrollTo(0,scrollDistance)
            }
          }
        })
    }
}