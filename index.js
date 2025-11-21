let timerInterval;
let seconds = 0;

const timerDisplay = document.getElementById('timer');
const startButton = document.getElementById('startButton');

startButton.addEventListener('click', () => {
  // Xóa khoảng thời gian trước đó để tránh chạy nhiều lần
  clearInterval(timerInterval);

  // Khởi tạo lại giá trị giây
  seconds = 0;

  // Chạy hàmsetInterval
  timerInterval = setInterval(() => {
    seconds++;
    timerDisplay.textContent = formatTime(seconds);
  }, 1000);
});

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = totalSeconds % 60;

  // Thêm số 0 vào trước nếu giá trị < 10
  const formattedMinutes = String(minutes).padStart(2, '0');
  const formattedSeconds = String(remainingSeconds).padStart(2, '0');

  return `${formattedMinutes}:${formattedSeconds}`;
}
