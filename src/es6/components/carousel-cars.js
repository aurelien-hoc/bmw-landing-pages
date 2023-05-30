import {inIframe} from './utilities'

export function initializeCarouselCars() {
  const carCarousels = document.querySelectorAll('.carousel-cars')

  const switchCars = (carCarousel, newCarButton) => {
    // define
    const option_1 = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(1) p'),
      option_2 = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(2) p'),
      option_3 = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(3) p'),
      option_4 = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(4) p'),
      cta_1 = carCarousel.querySelector('.button-block:first-child'),
      cta_2 = carCarousel.querySelector('.button-block:last-child'),
      main_image = carCarousel.querySelector('.carousel-cars-car img'),
      currentCarThumbs = carCarousel.querySelector('.current-car-thumbs')

    // get
    const button = newCarButton,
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
    newCarButton.dataset.img = currentImg.src
    newCarButton.dataset.alt = currentAlt
    newCarButton.dataset.optA = currentOpt1
    newCarButton.dataset.optB = currentOpt2
    newCarButton.dataset.optC = currentOpt3
    newCarButton.dataset.optD = currentOpt4
    newCarButton.dataset.ctaAText = currentCtaAText
    newCarButton.dataset.ctaAUrl = currentCtaAUrl
    newCarButton.dataset.ctaATitle = currentCtaATitle
    newCarButton.dataset.ctaAStyle = currentCtaAStyle
    newCarButton.dataset.ctaBText = currentCtaBText
    newCarButton.dataset.ctaBUrl = currentCtaBUrl
    newCarButton.dataset.ctaBTitle = currentCtaBTitle
    newCarButton.dataset.ctaBStyle = currentCtaBStyle
    currentCarThumbs.innerHTML = newCarButton.querySelector('span').innerHTML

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
    newCarButton.querySelector('span').innerHTML = currentThumbs
    newCarButton.querySelector('img').alt = currentAlt
    newCarButton.firstChild.nodeValue = currentAlt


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
  }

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

  if (carCarousels.length > 0) {
    carCarousels.forEach(carCarousel => {

      carCarousel.addEventListener('click', e=> {
        console.log(e.target)
        if (!e.target.matches('.carousel-cars-btns button')) return
        if (!e.target.matches('.carousel-cars-btns button')) return
        switchCars(carCarousel, e.target)
      })

      const prev_btn = carCarousel.querySelector('.carousel-cars-arrow-left'),
            next_btn = carCarousel.querySelector('.carousel-cars-arrow-right')

      // left
      prev_btn.addEventListener('click', ()=> {
        carCarousel.querySelectorAll('.carousel-cars-btns button')[2].click()
        setTimeout(()=> {
          let buttonToMove = carCarousel.querySelectorAll('.carousel-cars-btns button')[2].cloneNode(true)
          carCarousel.querySelectorAll('.carousel-cars-btns button')[2].remove()
          carCarousel.querySelectorAll('.carousel-cars-btns button')[0].parentNode.insertBefore(buttonToMove, carCarousel.querySelectorAll('.carousel-cars-btns button')[0])
        }, 20 )
      })

      // right
      next_btn.addEventListener('click', () => {
        carCarousel.querySelectorAll('.carousel-cars-btns button')[0].click()
        setTimeout(()=> {
          let buttonToMove = carCarousel.querySelectorAll('.carousel-cars-btns button')[0].cloneNode(true)
          carCarousel.querySelectorAll('.carousel-cars-btns button')[0].remove()
          carCarousel.querySelectorAll('.carousel-cars-btns button')[1].parentNode.appendChild(buttonToMove)
        }, 20 )
      })
    })
  }
}
