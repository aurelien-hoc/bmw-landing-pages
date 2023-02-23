/**
 * Initialize simple active switches
 */
export function initializeActiveSwitches() {

  const activeSwitches = document.querySelectorAll('.active-switch')

  if (activeSwitches) {

    activeSwitches.forEach(activeSwitch => {

      let activeItem = activeSwitch.querySelector('.active'),
          switchableItems = activeItem.parentElement.childNodes

      switchableItems.forEach(switchableItem => {

        switchableItem.addEventListener('click', () => {
          switchableItems.forEach(switchableItem => {
            switchableItem.classList.remove('active')
          })
          switchableItem.classList.add('active')

          let mirrorData = switchableItem.getAttribute('data-mirror')
          if (mirrorData) {
            let mirrorItem = document.getElementById(mirrorData),
                mirrorItemSiblings = mirrorItem.parentElement.childNodes
            mirrorItemSiblings.forEach(mirrorItemSibling => {
              mirrorItemSibling.classList.remove('active')
            })
            mirrorItem.classList.add('active')
          }
        })
      })
    })
  }
}