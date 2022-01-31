import 'simplebar'
import { initializeAnchorLinks } from './components/anchor-links'
import { initializeScrollSnapSliders } from './components/scroll-snap-slider'
import { initializePercentGauges } from './components/percent-gauges'
import { initializeTooltips } from './components/tooltips'
import { initializePanoramas } from './components/panoramas'
import {initialize360Tabs} from './components/360-tabs'
import {initializeAccordions} from './components/accordion'
import {initializeArticlesMobileCarousels} from './components/articles-carousel'
import {initializeRechargeV2Carousels} from './components/recharge-v2-carousel'


document.addEventListener('DOMContentLoaded', () => {

  initializeAnchorLinks()
  initializeScrollSnapSliders()
  initializePercentGauges()
  initializeTooltips()
  initializePanoramas()
  initialize360Tabs()
  initializeAccordions()
  initializeArticlesMobileCarousels()
  initializeRechargeV2Carousels()

  if (document.querySelector('.cloudimage-360')) {
    window.CI360.init();
  }

})