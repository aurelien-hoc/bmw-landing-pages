import {iFrameIsLoaded, inIframe} from './utilities'
const throttle = require('lodash/throttle')

/**
 * Initialize simple accordions (can be used multiple times, but only one item is handled in each accordion)
 */
export function initializeScrollableVideos() {

  const scrollableVideos = document.querySelectorAll('.scrollable-video video')

  if (scrollableVideos.length > 0) {

    const initScrollableVIdeos = () => {

      scrollableVideos.forEach(video => {

        let playbackConst = 1, // lower numbers = faster playback
            fps = 25,
            weAreInIframe = inIframe(),
            targetWindow = weAreInIframe ? parentIFrame : window,
            rect, rectBody, videoTop, videoStart, wHeight, videoEnd, pageScroll, videoSegment
        video.pause()

        // video.addEventListener('loadeddata', function() {
          // setHeight.style.height = Math.floor(video.duration) * playbackConst + "px"
          // console.log('duration : ' + video.duration )
        //   video.pause()
        // })

        const getCoords = () => {
          rect = video.getBoundingClientRect(),
            rectBody = document.body.getBoundingClientRect()
          if (weAreInIframe) {
            wHeight = parentWindowHeight
            videoTop = rect.top - rectBody.top + iframeOffsetTop
            video.currentTime  = window.pageYOffset / playbackConst
          } else {
            wHeight = window.innerHeight
            videoTop = rect.top - rectBody.top
            video.currentTime  = window.pageYOffset / playbackConst
          }
          videoStart = videoTop - wHeight
          videoEnd = videoTop + video.clientHeight
          videoSegment = videoEnd - videoStart
          // console.log(videoStart)
          // console.log(videoEnd)
        }
        getCoords()

        targetWindow.addEventListener('resize', throttle(getCoords, 300))

        function scrollPlay () {
          setTimeout(() => {
            if (weAreInIframe) {
              pageScroll = parentScroll
            } else {
              pageScroll = window.pageYOffset
            }
            // console.log('duration : ' + video.duration )
            // console.log(((pageScroll - videoStart) / videoSegment) * video.duration)
            video.currentTime = ((pageScroll - videoStart) / videoSegment) * video.duration
            targetWindow.requestAnimationFrame(scrollPlay)
          }, 1000 / fps)
        }

        targetWindow.requestAnimationFrame(scrollPlay)
      })
    }

    const initScrollableVIdeosInFrame = () => {
      if (iFrameIsLoaded()) {
        initScrollableVIdeos()
      } else {
        setTimeout(() => {
          initScrollableVIdeosInFrame()
        }, 500)
      }
    }

    if (inIframe()) {
      initScrollableVIdeosInFrame()
    } else {
      setTimeout(() => {
      initScrollableVIdeos()
      }, 1200)
    }
  }
}