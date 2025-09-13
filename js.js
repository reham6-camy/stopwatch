

    let timer;
    let isRunning = false;
    let elapsedTime = 0;
    let lapCount = 0;

    function updateDisplay() {
      let hrs = Math.floor(elapsedTime / 3600000);
      let mins = Math.floor((elapsedTime % 3600000) / 60000);
      let secs = Math.floor((elapsedTime % 60000) / 1000);

      let displayHrs = hrs.toString().padStart(2, '0');
      let displayMins = mins.toString().padStart(2, '0');
      let displaySecs = secs.toString().padStart(2, '0');

      document.getElementById('display').innerText = `${displayHrs}:${displayMins}:${displaySecs}`;
    }

    function start() {
      if (!isRunning) {
        isRunning = true;
        let startTime = Date.now() - elapsedTime;
        timer = setInterval(() => {
          elapsedTime = Date.now() - startTime;
          updateDisplay();
        }, 1000);
      }
    }

    function stop() {
      if (isRunning) {
        isRunning = false;
        clearInterval(timer);
      }
    }

    function reset() {
      isRunning = false;
      clearInterval(timer);
      elapsedTime = 0;
      lapCount = 0;
      document.getElementById('laps').innerHTML = '';
      updateDisplay();
    }

    function lap() {
      if (isRunning) {
        lapCount++;
        let hrs = Math.floor(elapsedTime / 3600000);
        let mins = Math.floor((elapsedTime % 3600000) / 60000);
        let secs = Math.floor((elapsedTime % 60000) / 1000);

        let displayHrs = hrs.toString().padStart(2, '0');
        let displayMins = mins.toString().padStart(2, '0');
        let displaySecs = secs.toString().padStart(2, '0');

        let lapTime = `${displayHrs}:${displayMins}:${displaySecs}`;
        let lapDiv = document.createElement('div');
        lapDiv.textContent = `Lap ${lapCount}: ${lapTime}`;
        document.getElementById('laps').prepend(lapDiv);
      }
    }

    updateDisplay();