import {ScrollSnapSlider} from '../vendor/ScrollSnapSlider'
import {inIframe, isInViewport} from './utilities'
const throttle = require('lodash/throttle')

/**
 * Initialize percent gauges
 */
export function initializePercentGauges() {

    const percentGauges = document.querySelectorAll('.percent-gauge')

    if (percentGauges.length > 0) {

        const showGauge = (gauge) => {
            let roundRadius = gauge.querySelector('circle').getAttribute('r'),
                roundPercent = gauge.getAttribute('data-percent'),
                roundCircum = 2 * roundRadius * Math.PI,
                roundDraw = roundPercent * roundCircum / 100

            gauge.style.strokeDasharray = roundDraw  + ' 999'
        }

        const checkGauges = () => {
            percentGauges.forEach(gauge => {

                if (!(gauge.classList.contains('triggered')) && isInViewport(gauge)) {
                    gauge.classList.add('triggered')
                    showGauge(gauge)
                }
            })
        }

        // checkGauges()

        percentGauges.forEach(gauge => {
            showGauge(gauge)
        })

        // let targetWindow
        // if ('parentIFrame' in window) {
        //     targetWindow = parentIFrame
        // } else {
        //     targetWindow = window
        // }
        // targetWindow.addEventListener('resize', throttle(checkGauges, 300))
        // targetWindow.addEventListener('scroll', throttle(checkGauges, 300))

        percentGauges.forEach(gauge => {

            if (gauge.closest('.scroll-snap-slider') && gauge.classList.contains('event-added')) {
                gauge.classList.add('event-added')
                gauge.closest('.scroll-snap-slider').addEventListener('slide-pass', checkGauges)
                gauge.closest('.scroll-snap-slider').addEventListener('slide-stop', checkGauges)
            }
        })
    }
}