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
// import {initializeScrollableVideos} from './components/scrollable-video'
import {initializeGridsWithPoppins} from './components/grid-with-poppins'
import {initializeBannerSwitchables} from './components/banner-switchable'
import {initializeTopRibbons} from './components/top-ribbon'
import {initializeFocusOnScroll} from './components/focus-on-scroll'
import {initializeRechargeV3} from './components/recharge-v3'
import {initializeRechargeV4} from './components/recharge-v4'
import {initializeAutonomyCarousels} from './components/autonomy-carousel'
import {initializeCarouselsWithPoppins} from './components/carousels-with-poppins'
import {initializeAutonomyV2} from './components/autonomy-v2'
import {initializeOfferSection} from './components/offer-section'
import {initializeCarouselApps} from './components/carousel-app'
import {initializeActiveSwitches} from './components/active-switch'
import {initializeTextsCarousels} from './components/texts-carousel'
import {initializeTableSlidables} from './components/table-slidable'
import {initializeSliderWithLinkedVideosSection} from './components/slider-with-linked-videos'
import {initializeGalleryWithPoppins} from './components/gallery-with-poppins'
import {initializeClickableImagesToVideos} from './components/click-image-to-video'
import {initializePlayPauseButtons} from './components/play-pause-videos-button'
import {initializeCarouselTextBlocks} from './components/carousel-text-blocks'
import {initializeCarouselCars} from './components/carousel-cars'
// import {initializeAnimatedTexts} from './components/animated-text'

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
  // initializeScrollableVideos()
  initializeGridsWithPoppins()
  initializeCarouselsWithPoppins()
  initializeBannerSwitchables()
  initializeTopRibbons()
  initializeFocusOnScroll()
  // initializeAnimatedTexts()
  initializeRechargeV3()
  initializeRechargeV4()
  initializeAutonomyCarousels()
  initializeAutonomyV2()
  initializeOfferSection()
  initializeCarouselApps()
  initializeActiveSwitches()
  initializeTextsCarousels()
  initializeTableSlidables()
  initializeSliderWithLinkedVideosSection()
  initializeGalleryWithPoppins()
  initializeClickableImagesToVideos()
  initializePlayPauseButtons()
  initializeCarouselTextBlocks()
  initializeCarouselCars()

  if (document.querySelector('.cloudimage-360')) {
    window.CI360.init();
  }

})
