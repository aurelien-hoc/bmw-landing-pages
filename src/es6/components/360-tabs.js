import {PanoViewer} from "@egjs/view360"

/**
 * Initialize 360 view section's tabs
 */
export function initialize360Tabs() {

  let test = document.querySelector('.tabs-360')

  if (test) {

    document.addEventListener('click', e => {
      if (e.target.matches('.tabs-360-navigation button')) {
        e.preventDefault()
        if (!(e.target.classList.contains('active'))) {
          e.target.closest('.tabs-360-navigation').querySelectorAll('button').forEach(btn => {
            btn.classList.remove('active')
          })
          e.target.closest('.tabs-360-navigation').previousElementSibling.querySelectorAll('.tab-360').forEach(tab => {
            tab.setAttribute('aria-expanded', 'false')
            tab.setAttribute('tabindex', '-1')
            tab.classList.remove('active')
          })
          e.target.classList.add('active')
          let tabToShow = document.getElementById(e.target.getAttribute('data-target'))
          tabToShow.classList.add('active')
          tabToShow.setAttribute('aria-expanded', 'true')
          tabToShow.removeAttribute('tabindex')
          window.dispatchEvent(new Event('tab-360-change', {cancelable: false, bubbles: true}))
        }
      }
    })
  }
}