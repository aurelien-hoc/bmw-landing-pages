import {inIframe} from './utilities'
import Glide from '@glidejs/glide'

export function initializeCarouselCars() {
  const carCarousels = document.querySelectorAll('.carousel-cars')

  const switchCars = (carCarousel, newCarButton, moduleVersion, v2ClickOption) => {

    // define
    const option_1 = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(1) p'),
        option_2 = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(2) p'),
        option_3 = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(3) p'),
        option_4 = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(4) p'),
        option_1_label = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(1) h4'),
        option_2_label = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(2) h4'),
        option_3_label = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(3) h4'),
        option_4_label = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(4) h4'),
        cta_1 = carCarousel.querySelector('.button-block:first-child'),
        cta_2 = carCarousel.querySelector('.button-block:last-child'),
        main_image = carCarousel.querySelector('.carousel-cars-car img'),
        currentCarThumbs = carCarousel.querySelector('.current-car-thumbs')

    if (moduleVersion === 1) {

      // get
      const button = newCarButton,
          {
            img,
            alt,
            optA,
            optB,
            optC,
            optD,
            optAHide,
            optBHide,
            optCHide,
            optDHide,
            ctaAText,
            ctaAUrl,
            ctaATitle,
            ctaAStyle,
            ctaBText,
            ctaBUrl,
            ctaBTitle,
            ctaBStyle
          } = button.dataset,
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
    }

    if (moduleVersion === 2) {

      const button = newCarButton,
          {
            img,
            alt,
            nameModel,
            labelAria,
            optA,
            optB,
            optC,
            optD,
            optAHide,
            optBHide,
            optCHide,
            optDHide,
            optALabelOverride,
            optBLabelOverride,
            optCLabelOverride,
            optDLabelOverride,
            ctaAText,
            ctaAUrl,
            ctaATitle,
            ctaAStyle,
            ctaBText,
            ctaBUrl,
            ctaBTitle,
            ctaBStyle
          } = button.dataset

      carCarousel.querySelector('h3').innerHTML = nameModel
      carCarousel.querySelector('.carouselNameItem').id = 'carouselCars-' + nameModel.replaceAll(' ', '-')
      carCarousel.querySelector('.carouselNameItem').ariaLabel = labelAria

      const option_1 = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(1) p.value'),
          option_2 = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(2) p.value'),
          option_3 = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(3) p.value'),
          option_4 = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(4) p.value'),
          option_1_label = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(1) .h4'),
          option_2_label = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(2) .h4'),
          option_3_label = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(3) .h4'),
          option_4_label = carCarousel.querySelector('.carousel-cars-info ul li:nth-child(4) .h4')

      const liOptionA = document.querySelector('.option-1'),
          liOptionB = document.querySelector('.option-2'),
          liOptionC = document.querySelector('.option-3'),
          liOptionD = document.querySelector('.option-4')

      option_1.innerHTML = optA
      if (optAHide === 'true') {
        liOptionA.classList.add('hide')
      } else {
        liOptionA.classList.remove('hide')
      }
      if (optALabelOverride) {
        option_1_label.innerHTML = optALabelOverride
      } else {
        option_1_label.innerHTML = option_1_label.dataset.default
      }
      option_2.innerHTML = optB
      if (optBHide === 'true') {
        liOptionB.classList.add('hide')
      } else {
        liOptionB.classList.remove('hide')
      }
      if (optBLabelOverride) {
        option_2_label.innerHTML = optBLabelOverride
      } else {
        option_2_label.innerHTML = option_2_label.dataset.default
      }
      option_3.innerHTML = optC
      if (optCHide === 'true') {
        liOptionC.classList.add('hide')
      } else {
        liOptionC.classList.remove('hide')
      }
      if (optBLabelOverride) {
        option_3_label.innerHTML = optCLabelOverride
      } else {
        option_3_label.innerHTML = option_3_label.dataset.default
      }
      option_4.innerHTML = optD
      if (optDHide === 'true') {
        liOptionD.classList.add('hide')
      } else {
        liOptionD.classList.remove('hide')
      }
      if (optDLabelOverride) {
        option_4_label.innerHTML = optDLabelOverride
      } else {
        option_4_label.innerHTML = option_4_label.dataset.default
      }
      cta_1.innerHTML = ctaAText
      cta_1.href = ctaAUrl
      cta_1.title = ctaATitle
      cta_1.classList = ctaAStyle
      cta_2.innerHTML = ctaBText
      cta_2.href = ctaBUrl
      cta_2.title = ctaBTitle
      cta_2.classList = ctaBStyle


      if (v2ClickOption) {
        const activeSlideIndex = Array.from(carCarousel.querySelectorAll('.carousel-cars-btns li:not(.glide__slide--clone)')).findIndex(li => li.contains(button)),
            correspondingDot = carCarousel.querySelectorAll('.glide__bullet')[activeSlideIndex]

        if (correspondingDot) {
          correspondingDot.click()
        }
      }
    }

    moveScreen(carCarousel)

    // animation
    if (moduleVersion === 2) {

      // main_image.classList.add('fly-image')
      // setTimeout(()=> {
      //   main_image.classList.add('active')
      //   main_image.src = newCarButton.dataset.img
      //   main_image.alt = newCarButton.dataset.alt
      //   setTimeout(()=> {
      //     main_image.classList.add('animated')
      //     setTimeout(()=> {
      //       main_image.classList.remove('active', 'fly-image')
      //       setTimeout(()=> {
      //         main_image.classList.remove('animated')
      //       }, 400 )
      //     }, 10 )
      //   }, 10 )
      // }, 400 )

      main_image.classList.add('fly-image')
      main_image.addEventListener('transitionend', function transitionHandler(e) {
        e.currentTarget.removeEventListener(e.type, transitionHandler)

        main_image.classList.add('active')
        const newImage = new Image()
        newImage.src = newCarButton.dataset.img
        newImage.alt = newCarButton.dataset.alt
        newImage.nameModel = newCarButton.dataset.nameModel
        newImage.labelAria = newCarButton.dataset.labelAria
        newImage.onload = () => {
          main_image.src = newImage.src
          main_image.alt = newImage.alt
          main_image.nameModel = newImage.nameModel
          main_image.labelAria = newImage.labelAria
          setTimeout(() => {
            main_image.classList.add('animated')
            setTimeout(() => {
              main_image.classList.remove('active', 'fly-image')
              setTimeout(() => {
                main_image.classList.remove('animated')
              }, 800)
            }, 10)
          }, 10)
        }

      })

    } else {

      main_image.classList.add('active')
      setTimeout(() => {
        main_image.classList.add('animated')
        setTimeout(() => {
          main_image.classList.remove('active')
          setTimeout(() => {
            main_image.classList.remove('animated')
          }, 400)
        }, 10)
      }, 10)

    }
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
    targetWindow.scrollTo(0, scrollDistance)
  }

  if (carCarousels.length > 0) {
    carCarousels.forEach(carCarousel => {

      const moduleVersion = carCarousel.closest('.section-carousel-cars').classList.contains('version-2') ? 2 : 1
      let glide

      if (moduleVersion === 2) {

        glide = new Glide(carCarousel.querySelector('.glide-carousel-cars-v2'), {
          type: 'carousel',
          perView: 4,
          gap: 0,
          breakpoints: {
            768: {
              perView: 3,
              gap: 20
            }
          }
        })
        glide.on('run.after', () => {
          setTimeout(() => {
            switchCars(carCarousel, carCarousel.querySelector('.glide__slide--active button'), moduleVersion, false)
          }, 30)
        })
        glide.mount()

        displayAriaElements(0)
      }

      carCarousel.addEventListener('click', e => {
        if (!e.target.matches('.carousel-cars-btns .glide__slide:not(.glide__slide--active) button')) return

        if (moduleVersion === 2) {
          let activeSlideIndex
          const parentLi = e.target.closest('li')

          if (parentLi.classList.contains('glide__slide--clone')) {
            const imgSrc = e.target.dataset.img
            const sourceLis = Array.from(carCarousel.querySelectorAll('.carousel-cars-btns li:not(.glide__slide--clone)'))
            const sourceLi = sourceLis.find(li => li.querySelector('button').dataset.img === imgSrc)
            activeSlideIndex = sourceLis.indexOf(sourceLi)
          } else {
            activeSlideIndex = Array.from(carCarousel.querySelectorAll('.carousel-cars-btns li:not(.glide__slide--clone)')).findIndex(li => li.contains(e.target))
          }

          carCarousel.querySelectorAll('.glide__bullet')[activeSlideIndex].click()

          displayAriaElements(activeSlideIndex)
        } else {
          switchCars(carCarousel, e.target, moduleVersion, true)
        }
      })

      const prev_btn = carCarousel.querySelector('.carousel-cars-arrow-left'),
          next_btn = carCarousel.querySelector('.carousel-cars-arrow-right')

      // left
      prev_btn.addEventListener('click', () => {
        if (moduleVersion === 1) {
          carCarousel.querySelectorAll('.carousel-cars-btns button')[2].click()
          setTimeout(() => {
            let buttonToMove = carCarousel.querySelectorAll('.carousel-cars-btns button')[2].cloneNode(true)
            carCarousel.querySelectorAll('.carousel-cars-btns button')[2].remove()
            carCarousel.querySelectorAll('.carousel-cars-btns button')[0].parentNode.insertBefore(buttonToMove, carCarousel.querySelectorAll('.carousel-cars-btns button')[0])
          }, 20)
        } else if (moduleVersion === 2) {
          let slideToPick,
              prevSlide = carCarousel.querySelector('.glide__bullet--active').previousElementSibling
          if (prevSlide) {
            slideToPick = prevSlide
          } else {
            slideToPick = carCarousel.querySelector('.glide__bullet:last-child')
          }
          slideToPick.click()
          displayAriaElements(slideToPick.getAttribute('data-glide-dir').substring(1))
        }
      })

      // right
      next_btn.addEventListener('click', () => {
        if (moduleVersion === 1) {
          carCarousel.querySelectorAll('.carousel-cars-btns button')[0].click()
          setTimeout(() => {
            let buttonToMove = carCarousel.querySelectorAll('.carousel-cars-btns button')[0].cloneNode(true)
            carCarousel.querySelectorAll('.carousel-cars-btns button')[0].remove()
            carCarousel.querySelectorAll('.carousel-cars-btns button')[1].parentNode.appendChild(buttonToMove)
          }, 20)
        } else if (moduleVersion === 2) {
          let slideToPick,
              nextSlide = carCarousel.querySelector('.glide__bullet--active').nextElementSibling
          if (nextSlide) {
            slideToPick = nextSlide
          } else {
            slideToPick = carCarousel.querySelector('.glide__bullet:first-child')
          }
          slideToPick.click()
          displayAriaElements(slideToPick.getAttribute('data-glide-dir').substring(1))
        }
      })

      if (moduleVersion === 2) {
        const dots = carCarousel.querySelectorAll('.glide__bullet')

        dots.forEach((dot, dotIndex) => {
          dot.addEventListener('click', () => {
            // carCarousel.querySelectorAll('.carousel-cars-btns li')[dotIndex].querySelector('button').click()
            displayAriaElements(dot.getAttribute('data-glide-dir').substring(1))
          })
        })
      }
    })
  }
}

export function displayAriaElements (activeSlideIndex) {
  const previous = [],
      next = [],
      count = (window.innerWidth <= 768) ? 1 : (window.innerWidth <= 1280) ? 2 : 3;

  document.querySelectorAll('.glide__bullet').forEach(el => {
    el.ariaCurrent = "false"
    el.ariaSelected = "false"
  })
  document.querySelector('.bullet-item-' + activeSlideIndex).ariaCurrent = "true"
  document.querySelector('.bullet-item-' + activeSlideIndex).ariaSelected = "true"

  document.querySelectorAll('.glide__slide').forEach(el => {
    el.ariaSelected = "false"
    el.querySelectorAll('button').forEach(el => {
      el.ariaCurrent = "false"
    })
  })
  document.querySelectorAll('#carouselCars-item-' + activeSlideIndex).forEach(el => {
    if (!el.classList.contains("glide__slide--clone")) {
      el.ariaSelected = "true"

      el.querySelector('button').ariaCurrent = "true"

      // Récupérer les 3 éléments précédents
      let prevEl = el.previousElementSibling
      while (prevEl && previous.length < count) {
        previous.unshift(prevEl); // Ajouter au début pour garder l’ordre
        prevEl = prevEl.previousElementSibling
      }

      // Récupérer les éléments suivants
      let nextEl = el.nextElementSibling
      while (nextEl && next.length < count) {
        next.push(nextEl)
        nextEl = nextEl.nextElementSibling
      }
    }
  })
}
