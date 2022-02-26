import {PanoViewer} from "@egjs/view360"

/**
 * Initialize 360 view section's tabs
 */
export function initialize360Tabs() {

  const tabs = document.querySelector('.tabs-360')

  if (tabs) {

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
          let switchableControl = e.target.closest('.wrapper-tabs-360').querySelector('.view360-switchable-control')
          if (switchableControl) {
            if (e.target.closest('.wrapper-tabs-360').querySelector('#tab-outside').classList.contains('active')) {
              switchableControl.style.display = 'block'
            } else {
              switchableControl.style.display = 'none'
            }
          }
          window.dispatchEvent(new Event('tab-360-change', {cancelable: false, bubbles: true}))
        }
      }
    })
  }

  const switchable360s = document.querySelectorAll('.view360-switchable-control')

  if (switchable360s.length > 0) {

    switchable360s.forEach(switchable360 => {
      const switchHolder = switchable360.querySelector('.view360-switchable-button'),
            switchButtons = switchHolder.querySelectorAll('button'),
            switchableContent = switchable360.closest('.wrapper-tabs-360').querySelectorAll('.cloudimage-360')

      switchButtons.forEach(switchButton => {

        switchButton.addEventListener('click', ()=> {
          if (!(switchButton.classList.contains('active'))) {

            switchButtons.forEach(elem => { elem.classList.toggle('active') })
            switchableContent.forEach(elem => { elem.classList.toggle('active') })

            if (switchButton.getAttribute('data-index') === '1') {
              switchButtons[0].focus()
            } else {
              switchButtons[1].focus()
            }
          }
        })
      })
    })
  }
}