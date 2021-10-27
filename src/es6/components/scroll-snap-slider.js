import {ScrollSnapSlider} from '../vendor/ScrollSnapSlider'

/**
 * Initialize scroll snap sliders
 */
export function initializeScrollSnapSliders() {

    const scrollSnapSliders = document.querySelectorAll('.scroll-snap-slider')

    if (scrollSnapSliders) {

        scrollSnapSliders.forEach(item => {

            const removeActive = function (slides) {
                slides.forEach(slide => {
                    slide.classList.remove('active')
                })
            }

            const countSlides = function (slides) {
                let count = 0
                slides.forEach(slide => {
                    count++
                })
                return count
            }

            const slider = new ScrollSnapSlider(item),
                slides = item.querySelectorAll('.scroll-snap-slide'),
                slidesTotal = countSlides(slides),
                buttons = item.closest('.snap-container').querySelectorAll('.snap-bullets label')

            for (const button of buttons) {
                const trueValue = parseInt(button.control.value, 10)
                button.addEventListener('click', function (event) {
                    event.preventDefault()
                    slider.slideTo(trueValue)
                    removeActive(slides)
                    slides[trueValue].classList.add('active')
                })
            }

            const showGauge = (gauge) => {
                let roundRadius = gauge.querySelector('circle').getAttribute('r'),
                  roundPercent = gauge.getAttribute('data-percent'),
                  roundCircum = 2 * roundRadius * Math.PI,
                  roundDraw = roundPercent * roundCircum / 100

                gauge.style.strokeDasharray = roundDraw  + ' 999'
            }

            const setSelected = function (event) {
                // console.log('setSelected')
                // console.log(slides[event.detail])
                buttons[event.detail].control.checked = true
                removeActive(slides)
                slides[event.detail].classList.add('active')

                slides[event.detail].querySelectorAll('.percent-gauge').forEach(gauge => {

                    if (!(gauge.classList.contains('triggered'))) {
                        setTimeout(() => {
                            if (!(gauge.classList.contains('triggered'))) {
                                gauge.classList.add('triggered')
                                showGauge(gauge)
                            }
                        }, 500)
                    }
                })
            }

            const setHeight = (event) => {
                // console.log('setHeight')
                // console.log(slides[event.detail].querySelector('.recharge-block'))
                console.log(slides[event.detail].querySelector('.recharge-block').scrollHeight + 'px')
                item.style.height = slides[event.detail].querySelector('.recharge-block').scrollHeight + 'px'
            }

            setTimeout(() => {
                console.log(item.querySelector('.scroll-snap-slide.active .recharge-block').scrollHeight + 'px')
                item.style.height = item.querySelector('.scroll-snap-slide.active .recharge-block').scrollHeight + 'px'
            }, 200)



            slider.addEventListener('slide-pass', setSelected)
            slider.addEventListener('slide-stop', setSelected)
            slider.addEventListener('slide-stop', setHeight)
        })

    }
}