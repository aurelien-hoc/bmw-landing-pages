import Glide from '@glidejs/glide'
/**
 * Initialize autonomy V2
 */
export function initializeAutonomyV2() {

  const autonomySwitchButtons = document.querySelectorAll('.autonomy-switch-button')

  if (autonomySwitchButtons) {

    const switchVisual = (btn, img) => {
      const parent = img.closest('.section-autonomy-v2'),
            imgs = parent.querySelectorAll('.autonomy-top-img img'),
            btns = parent.querySelectorAll('.autonomy-switch-button')

      imgs.forEach(img => {
        // img.style.display = 'none'
        img.classList.remove('active')
      })
      // img.style.display = 'block'
      img.classList.add('active')

      btns.forEach(btn => {
        btn.classList.remove('active')
      })
      btn.classList.add('active')
    }

    autonomySwitchButtons.forEach(autonomySwitchButton => {

      autonomySwitchButton.addEventListener('click', ()=> {
        if (autonomySwitchButton.classList.contains('active')) {
          return 0
        } else {
          let target = autonomySwitchButton.closest('.section-autonomy-v2').querySelector('img[data-target="'+autonomySwitchButton.getAttribute('data-target')+'"]')
          switchVisual(autonomySwitchButton, target)
        }
      })
    })
  }
}