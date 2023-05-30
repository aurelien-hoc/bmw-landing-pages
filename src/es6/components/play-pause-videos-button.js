/**
 * Initialize clickable images to autoplay video
 */
export function initializePlayPauseButtons() {
  const playPauseButtons = document.querySelectorAll('.play-pause-button');

  if (playPauseButtons) {
    playPauseButtons.forEach(playPauseButton => {
      const video = playPauseButton.previousElementSibling
      // console.log(video)

      playPauseButton.addEventListener('click', () => {

        if (video.paused) {
          video.play()
          playPauseButton.classList.toggle('playing')
        } else {
          video.pause()
          playPauseButton.classList.toggle('playing')
        }
      })
    })
  }
}