import Glide from '@glidejs/glide'

/**
 * Initialize articles carousel (only visible on mobile)
 */
export function initializeRechargeV2Carousels() {

  const carousel = document.querySelector('.recharge-v2-glide')

  if (carousel) {

    const tabDropdownButtons = document.querySelectorAll('.recharge-table-btn'),
          tabButtons = document.querySelectorAll('.recharge-table-dropdown button')

    const initCarousels = () => {

      let glideNight = new Glide('.recharge-v2-glide.night', {
        perView: 3,
        gap: 0,
        breakpoints: {
          768: {
            perView: 1,
          }
        }
      })
      glideNight.mount()

      let glideTown = new Glide('.recharge-v2-glide.town', {
        perView: 2,
        gap: 0,
        breakpoints: {
          768: {
            perView: 1,
          }
        }
      })
      glideTown.mount()

      window.dispatchEvent(new Event('resize'))
    }

    const tabDropdownButtonClick = (tabButton) => {
      const dropdown = tabButton.nextElementSibling
      if (tabButton.classList.contains('open')) {
        tabButton.classList.remove('open')
      } else {
        tabDropdownButtons.forEach(tabDropdownButton => {
          tabDropdownButton.classList.remove('open')
        })
        tabButton.classList.add('open')
      }
    }

    const tabButtonClick = (tabButton) => {
      const target = document.querySelector('.' + tabButton.getAttribute('data-target')),
            tabs = document.querySelectorAll('.recharge-table-content')

      tabs.forEach(tab => {
        tab.style.display = 'none'
      })
      target.style.display = 'block'
      window.dispatchEvent(new Event('resize'))
    }

    initCarousels()
    tabDropdownButtons.forEach(tabDropdownButton => {
      tabDropdownButton.addEventListener('click', ()=> {
        tabDropdownButtonClick(tabDropdownButton)
      })
    })
    tabButtons.forEach(tabButton => {
      tabButton.addEventListener('click', ()=> {
        tabButtonClick(tabButton)
      })
    })
    document.addEventListener('click', e => {
      if (!(e.target.classList.contains('recharge-table-btn'))) {
        tabDropdownButtons.forEach(tabDropdownButton => {
          tabDropdownButton.classList.remove('open')
        })
      }
    })
  }
}