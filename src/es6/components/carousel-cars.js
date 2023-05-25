import {inIframe} from './utilities'

export function initializeCarouselCars() {
  const carCarousels = document.querySelectorAll('.carousel-cars');

  if (carCarousels.length > 0) {
    carCarousels.forEach(carCarousel => {

      // define
      const option_1 = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(1) p'),
            option_2 = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(2) p'),
            option_3 = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(3) p'),
            option_4 = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(4) p'),
            cta_1 = carCarousel.querySelector('.button-block:first-child'),
            cta_2 = carCarousel.querySelector('.button-block:last-child'),
            main_image = carCarousel.querySelector('.carousel-cars-car img'),
            prev_btn = carCarousel.querySelector('.carousel-cars-arrow-left'),
            next_btn = carCarousel.querySelector('.carousel-cars-arrow-right'),
            currentCarThumbs = carCarousel.querySelector('.current-car-thumbs')

      const moveScreen = (scrollTarget) => {
        let offset = inIframe() ? iframeOffsetTop : 0,
            scrollDistance = scrollTarget.offsetTop + offset,
            targetWindow

        if ('parentIFrame' in window) {
          targetWindow = parentIFrame
        } else {
          targetWindow = window
        }
        targetWindow.scrollTo(0,scrollDistance)
      }

      carCarousel.addEventListener('click', e=> {

        if (!e.target.matches('.carousel-cars-btns button')) return

        // get
        const button = e.target,
              { img, alt, optA, optB, optC, optD, ctaAText, ctaAUrl, ctaATitle, ctaAStyle, ctaBText, ctaBUrl, ctaBTitle, ctaBStyle } = button.dataset,
              currentThumbs = currentCarThumbs.innerHTML,
              currentImg = main_image,
              currentAlt = currentImg.alt,
              currentOpt1 = option_1.innerHTML,
              currentOpt2 = option_2.innerHTML,
              currentOpt3 = option_3.innerHTML,
              currentOpt4 = option_4.innerHTML,
              currentCtaAText = cta_1.innerHTML,
              currentCtaAUrl = cta_1.href,
              currentCtaATitle = cta_1.title,
              currentCtaAStyle = cta_1.classList,
              currentCtaBText = cta_2.innerHTML,
              currentCtaBUrl = cta_2.href,
              currentCtaBTitle = cta_2.title,
              currentCtaBStyle = cta_2.classList

        // store
        button.dataset.img = currentImg.src
        button.dataset.alt = currentAlt
        button.dataset.optA = currentOpt1
        button.dataset.optB = currentOpt2
        button.dataset.optC = currentOpt3
        button.dataset.optD = currentOpt4
        button.dataset.ctaAText = currentCtaAText
        button.dataset.ctaAUrl = currentCtaAUrl
        button.dataset.ctaATitle = currentCtaATitle
        button.dataset.ctaAStyle = currentCtaAStyle
        button.dataset.ctaBText = currentCtaBText
        button.dataset.ctaBUrl = currentCtaBUrl
        button.dataset.ctaBTitle = currentCtaBTitle
        button.dataset.ctaBStyle = currentCtaBStyle
        currentCarThumbs.innerHTML = button.querySelector('span').innerHTML

        // set
        currentImg.src = img
        currentImg.alt = alt
        carCarousel.querySelector('h3').innerHTML = alt
        option_1.innerHTML = optA
        option_2.innerHTML = optB
        option_3.innerHTML = optC
        option_4.innerHTML = optD
        cta_1.innerHTML = ctaAText
        cta_1.href = ctaAUrl
        cta_1.title = ctaATitle
        cta_1.classList = ctaAStyle
        cta_2.innerHTML = ctaBText
        cta_2.href = ctaBUrl
        cta_2.title = ctaBTitle
        cta_2.classList = ctaBStyle
        button.querySelector('span').innerHTML = currentThumbs
        button.querySelector('img').alt = currentAlt
        button.firstChild.nodeValue = currentAlt


        moveScreen(carCarousel)

        // animation
        main_image.classList.add('active')
        setTimeout(()=> {
          main_image.classList.add('animated')
          setTimeout(()=> {
            main_image.classList.remove('active')
            setTimeout(()=> {
              main_image.classList.remove('animated')
            }, 400 )
          }, 10 )
        }, 10 )

      })

      // left
      prev_btn.addEventListener('click', ()=> {
        carCarousel.querySelectorAll('.carousel-cars-btns button')[2].click()
        // setTimeout(()=> {
          let buttonToMove = carCarousel.querySelectorAll('.carousel-cars-btns button')[2].cloneNode(true)
          carCarousel.querySelectorAll('.carousel-cars-btns button')[2].remove()
          carCarousel.querySelectorAll('.carousel-cars-btns button')[0].parentNode.insertBefore(buttonToMove, carCarousel.querySelectorAll('.carousel-cars-btns button')[0])
        // }, 20 )
      })

      // right
      next_btn.addEventListener('click', () => {
        carCarousel.querySelectorAll('.carousel-cars-btns button')[0].click()
        // setTimeout(()=> {
          let buttonToMove = carCarousel.querySelectorAll('.carousel-cars-btns button')[0].cloneNode(true)
          carCarousel.querySelectorAll('.carousel-cars-btns button')[0].remove()
          carCarousel.querySelectorAll('.carousel-cars-btns button')[1].parentNode.appendChild(buttonToMove)
        // }, 20 )
      })
    })
  }
}
