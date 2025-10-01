// script.js

// وظيفة لتشغيل الفيديو
function playVideo(videoPath, title) {
  const videoPlayer = document.getElementById('video-player');
  const videoTitle = document.getElementById('video-title');

  // تحديث العنوان ومسار الفيديو
  videoTitle.textContent = title;
  videoPlayer.src = videoPath;

  // تشغيل الفيديو تلقائيًا
  videoPlayer.play();
}
