import Glide from '@glidejs/glide'

/**
 * Initialize Slider with linked video section
 */
export function initializeSliderWithLinkedVideosSection() {

    const iconCarrousels = document.querySelectorAll('.section-icon-slider-videos')

    if (iconCarrousels.length > 0) {
        const initCarousels = () => {

            iconCarrousels.forEach(iconCarousel => {

                let glide = new Glide(iconCarousel, {
                    type: 'carousel',
                    perView: 1,
                    startAt: 0,
                    gap: 0,
                })
                glide.on(['mount.after', 'run'], function() {
                    const currentIndex = glide.index;
                    document.querySelectorAll('.video-container > *').forEach(function (elem, index) {
                        let video = elem.querySelector('video')
                        elem.classList.add('hide');
                        if (video) {
                            video.pause();
                        }
                        if (currentIndex === index) {
                            elem.classList.remove('hide');
                            if (video) {
                                video.currentTime = 0;
                                video.play();
                            }
                        }
                    })
                })

                glide.mount()

                let clickableItems = iconCarousel.querySelectorAll('.offer-list-item')

                clickableItems.forEach(clickableItem => {
                    clickableItem.addEventListener('click', () => {
                        clickableItems.forEach(clickableItem => {
                            clickableItem.classList.remove('active')
                        })
                        clickableItem.classList.add('active')
                    })
                })
            })

            window.dispatchEvent(new Event('resize'))
        }

        initCarousels()


    }
}
