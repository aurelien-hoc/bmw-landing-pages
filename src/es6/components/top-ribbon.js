/**
 * Initialize top ribbons
 */
export function initializeTopRibbons() {

  const topRibbonsCloseBtn = document.querySelectorAll('.ribbon-close')

  if (topRibbonsCloseBtn) {

    topRibbonsCloseBtn.forEach(topRibbonsCloseBt => {

      topRibbonsCloseBt.addEventListener('click', ()=> {
        topRibbonsCloseBt.closest('section').outerHTML = ''
      })
    })
  }
}