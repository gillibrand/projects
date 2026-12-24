import playUrl from "/images/play.svg";
import pauseUrl from "/images/pause.svg";
import replayUrl from "/images/replay.svg";

const players = document.querySelectorAll(".vidplayer");

/**
 * Creates a new image element with the given source URL.
 *
 * @param {string} src - The source URL of the image.
 * @returns {HTMLImageElement} The created image element.
 */
function newImg(src: string): HTMLImageElement {
  const img = document.createElement("img");
  img.src = src;
  img.alt = "";
  return img;
}

/**
 * Sets the text and image of a button element.
 *
 * @param {HTMLElement} button - The button element to update.
 * @param {string} text - The text to set on the button.
 * @param {HTMLImageElement} img - The image to append to the button.
 * @param {string} videoName - Name of the video for screen readers, to tell the buttons apart.
 */
function setButton(button: HTMLElement, text: string, img: HTMLImageElement, videoName: string): void {
  const srName = document.createElement("span");
  srName.className = "sr-only";
  srName.textContent = videoName;
  button.replaceChildren(text, img, srName);
}

players.forEach((player) => {
  const video = player.querySelector(".vidplayer__video") as HTMLVideoElement;
  const button = player.querySelector(".vidplayer__button") as HTMLButtonElement;
  const overlay = player.querySelector<HTMLElement>(".vidplayer__overlay");

  const videoName = video.getAttribute("aria-label") ?? "";

  function played() {
    if (overlay) overlay.style.display = "none";
    setButton(button, "Pause ", newImg(pauseUrl), videoName);
  }

  function paused() {
    setButton(button, "Play ", newImg(playUrl), videoName);
  }

  function ended() {
    setButton(button, "Replay ", newImg(replayUrl), videoName);
  }

  function togglePlay() {
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  }

  button.addEventListener("click", togglePlay);
  video.addEventListener("click", (e) => {
    e.preventDefault();
    togglePlay();
  });

  video.addEventListener("play", played);
  video.addEventListener("pause", paused);
  video.addEventListener("ended", ended);

  // Init button to right state with glyph
  paused();
});
