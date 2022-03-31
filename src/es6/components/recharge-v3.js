import Glide from "@glidejs/glide";

/**
 * Initialize recharge blocks (v3)
 */
export function initializeRechargeV3() {

  const switchableRecharge = document.querySelectorAll('.recharge-switchable-control')
  const rechargeSwitchableEnergyMode = document.querySelectorAll('.recharge-section-v3 .recharge-list-switchable')

  if (switchableRecharge.length > 0) {

    switchableRecharge.forEach(banner => {
      const switchHolder = banner.querySelector('.banner-switchable-button'),
            switchButtons = switchHolder.querySelectorAll('button'),
            switchSections = switchHolder.closest('.recharge-section-v3').querySelectorAll('.switchable-recharge-block')

      switchButtons.forEach(switchButton => {

        switchButton.addEventListener('click', ()=> {

          if (!(switchButton.classList.contains('active'))) {

            switchButtons.forEach(elem => { elem.classList.toggle('active') })
            switchSections.forEach(elem => { elem.classList.toggle('active') })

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

  if (rechargeSwitchableEnergyMode.length > 0) {

    rechargeSwitchableEnergyMode.forEach(energyModeBtn => {
      energyModeBtn.addEventListener('click', ()=> {
        energyModeBtn.closest('.recharge-list').querySelectorAll('.recharge-list-switchable').forEach(elem => { elem.classList.remove('active') })
        energyModeBtn.classList.add('active')
      })
    })
  }

}