import {ScrollSnapSlider} from '../vendor/ScrollSnapSlider'

/**
 * Initialize scroll snap sliders
 */
export function initializePercentGauges() {

    const percentGauges = document.querySelectorAll('.percent-gauge')

    if (percentGauges) {

        const isInViewport = function (elem) {
            let bounding = elem.getBoundingClientRect()
            return (
              bounding.top >= 0 &&
              bounding.left >= 0 &&
              bounding.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
              bounding.right <= (window.innerWidth || document.documentElement.clientWidth)
            )
        }

        const showGauge = (gauge) => {
            let roundRadius = gauge.querySelector('circle').getAttribute('r'),
              roundPercent = gauge.getAttribute('data-percent'),
              roundCircum = 2 * roundRadius * Math.PI,
              roundDraw = roundPercent * roundCircum / 100

            gauge.style.strokeDasharray = roundDraw  + ' 999'
        }

        const checkGauges = () => {
            percentGauges.forEach(gauge => {

                if (!(gauge.classList.contains('triggered'))) {
                    if (isInViewport(gauge)) {
                        gauge.classList.add('triggered')
                        showGauge(gauge)
                    }
                }
            })
        }

        checkGauges()
        window.addEventListener('scroll', checkGauges, false)
        window.addEventListener('resize', checkGauges, false)

        percentGauges.forEach(gauge => {

            if (gauge.closest('.scroll-snap-slider') && gauge.classList.contains('event-added')) {
                gauge.classList.add('event-added')
                gauge.closest('.scroll-snap-slider').addEventListener('slide-pass', checkGauges)
                gauge.closest('.scroll-snap-slider').addEventListener('slide-stop', checkGauges)
            }
        })
    }
}