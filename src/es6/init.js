import { initializeAnchorLinks } from './components/anchor-links'
import { initializeScrollSnapSliders } from './components/scroll-snap-slider'
import { initializePercentGauges } from './components/percent-gauges'

document.addEventListener('DOMContentLoaded', () => {

  initializeAnchorLinks()
  initializeScrollSnapSliders()
  initializePercentGauges()

  if (document.querySelector('.cloudimage-360')) {
    window.CI360.init();
  }

})