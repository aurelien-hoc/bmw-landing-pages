import {PanoViewer} from "@egjs/view360"

/**
 * Initialize 360° panoramas
 */
export function initializePanoramas() {

  const panoramas = document.querySelectorAll('[data-panorama]')

  if (panoramas) {

    const initPanorama = (panorama) => {

      const panoViewer = new PanoViewer(
        document.getElementById(panorama.id), {
          image: panorama.getAttribute('data-panorama')
        }
      )
    }

    const checkPanoramas = (panoramas) => {
      panoramas.forEach(panorama => {
        let tab = panorama.closest('.tab-360')
        if (tab) {
          if (window.getComputedStyle(tab).display === "none") {
            return
          }
        }
        if (panorama.querySelector('canvas')) {
          return
        }
        initPanorama(panorama)
      })
    }

    checkPanoramas(panoramas)

    window.addEventListener('tab-360-change', () => {
      checkPanoramas(panoramas)
    })
  }
}