import { initializeAnchorLinks } from './components/anchor-links'
import { initializeScrollSnapSliders } from './components/scroll-snap-slider'
import { initializePercentGauges } from './components/percent-gauges'
import { initializeTooltips } from './components/tooltips'
import 'simplebar'

document.addEventListener('DOMContentLoaded', () => {

  initializeAnchorLinks()
  initializeScrollSnapSliders()
  initializePercentGauges()
  initializeTooltips()

  if (document.querySelector('.cloudimage-360')) {
    window.CI360.init();
  }

})