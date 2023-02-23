/**
 * Initialize clickable images to autoplay video
 */
export function initializeClickableImagesToVideos() {

  const clickImageToVideoElements = document.querySelectorAll('.video-target-from-image')

  const showVideo = clickImageToVideoElement => {
    let image = clickImageToVideoElement.previousElementSibling
    image.style.display = 'none'
    clickImageToVideoElement.style.display = 'block'

    if (clickImageToVideoElement.nextElementSibling) {
      if (clickImageToVideoElement.nextElementSibling.classList.contains('play-pause-button')) {
        clickImageToVideoElement.nextElementSibling.style.display = 'flex'
      }
    }
  }

  if (clickImageToVideoElements) {

    clickImageToVideoElements.forEach(clickImageToVideoElement => {
      if (clickImageToVideoElement.classList.contains('show-video-on-load')) {
        showVideo(clickImageToVideoElement)
      } else {
        let image = clickImageToVideoElement.previousElementSibling
        image.addEventListener('click', () => {
          showVideo(clickImageToVideoElement)
        })
      }
    })
  }
}
