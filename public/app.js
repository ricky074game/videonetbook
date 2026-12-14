const canvas = document.getElementById('screen');
const ctx = canvas.getContext('2d');
const video = document.createElement('video');

document.getElementById('file').onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  URL.revokeObjectURL(video.src);
  video.src = URL.createObjectURL(file);
  video.play();
};

document.getElementById('play').onclick = () => {
  if (video.paused) video.play();
  else video.pause();
};

document.getElementById('full').onclick = () => canvas.requestFullscreen();

video.onloadedmetadata = () => {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
};

function draw() {
  ctx.drawImage(video, 0, 0);
  requestAnimationFrame(draw);
}
draw();
