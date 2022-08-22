/**
 * Initialize switchable banners
 */
export function initializeBannerSwitchables() {

  const switchableBanners = document.querySelectorAll('.banner-switchable')

  if (switchableBanners) {

    switchableBanners.forEach(banner => {
      const switchHolder = banner.querySelector('.banner-switchable-button'),
            switchButtons = switchHolder.querySelectorAll('button'),
            switchableTitles = banner.querySelectorAll('.banner-switchable-title'),
            switchableSubtitles = banner.querySelectorAll('.banner-switchable-subtitle'),
            switchableContent = banner.querySelectorAll('.banner-switchable-image .first, .banner-switchable-image .second')

      switchButtons.forEach(switchButton => {

        switchButton.addEventListener('click', ()=> {
          if (!(switchButton.classList.contains('active'))) {

            switchButtons.forEach(elem => { elem.classList.toggle('active') })
            switchableContent.forEach(elem => { elem.classList.toggle('active') })
            switchableTitles.forEach(elem => { elem.classList.toggle('active') })
            switchableSubtitles.forEach(elem => { elem.classList.toggle('active') })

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