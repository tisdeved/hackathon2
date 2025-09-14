document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        const hoverSound = document.getElementById('hoverSound');
        hoverSound.currentTime = 0; // Rewind to the start
        hoverSound.play();
    });
});

function showSection(id) {
  document.querySelectorAll('.container').forEach(c => c.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// To-Do List
function addTask() {
    const input = document.getElementById('taskInput');
    if (input.value.trim() === '') return;

    const li = document.createElement('li');
    
    // Create a checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.onclick = function() {
        if (this.checked) {
            span.style.textDecoration = 'line-through';
            
            // Add confetti when a task is checked off as completed
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
            
        } else {
            span.style.textDecoration = 'none';
        }
    };

    // Create a span for the task text
    const span = document.createElement('span');
    span.textContent = input.value;

    // Create a delete button
    const deleteButton = document.createElement('button');
    deleteButton.innerHTML = '🗑️'; // Trash can emoji
    deleteButton.className = 'delete-btn';
    deleteButton.onclick = function() {
        li.remove();
    };

    // Append elements to the list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);
    
    document.getElementById('taskList').appendChild(li);
    input.value = '';
}

// Notes (using localStorage)
function saveNotes() {
  const notes = document.getElementById('notesInput').value;
  localStorage.setItem('studentNotes', notes);
  document.getElementById('savedNotes').innerText = notes;
}

window.onload = function() {
  const saved = localStorage.getItem('studentNotes');
  if (saved) document.getElementById('savedNotes').innerText = saved;
}

// Function to update the date and time display
function updateDateTime() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    const formattedDateTime = now.toLocaleDateString('en-US', options);
    document.getElementById('dateTimeDisplay').textContent = formattedDateTime;
}

// Call the function once to display immediately and then every second
updateDateTime();
setInterval(updateDateTime, 1000);


// Timer / Stopwatch
let timerInterval;
let stopwatchInterval;
let timerSecondsLeft = 0;
let stopwatchSeconds = 0;
let isTimerRunning = false;
let isStopwatchRunning = false;
let lapCounter = 1;

function showTimerMode(mode) {
    document.getElementById('timerSection').classList.remove('active');
    document.getElementById('stopwatchSection').classList.remove('active');
    document.querySelectorAll('.timer-nav .nav-btn').forEach(btn => btn.classList.remove('active'));

    if (mode === 'timer') {
        document.getElementById('timerSection').classList.add('active');
        document.querySelector('.timer-nav button:nth-child(1)').classList.add('active');
        updatePomodoroDisplay(document.querySelector('.pomodoro-btn.active').dataset.time);
    } else {
        document.getElementById('stopwatchSection').classList.add('active');
        document.querySelector('.timer-nav button:nth-child(2)').classList.add('active');
    }
}

// Pomodoro Timer Functions
document.querySelectorAll('.pomodoro-btn').forEach(button => {
    button.addEventListener('click', () => {
        // Deactivate previous button
        document.querySelector('.pomodoro-btn.active').classList.remove('active');
        // Activate new button
        button.classList.add('active');
        // Set timer based on selected session
        updatePomodoroDisplay(button.dataset.time);
        resetPomodoro();
    });
});

function updatePomodoroDisplay(timeString) {
    const [minutes, seconds] = timeString.split(':').map(Number);
    timerSecondsLeft = (minutes * 60) + seconds;
    const hours = Math.floor(timerSecondsLeft / 3600);
    const updatedMinutes = Math.floor((timerSecondsLeft % 3600) / 60);
    const updatedSeconds = timerSecondsLeft % 60;
    document.getElementById('timeDisplay').innerText =
        `${String(hours).padStart(2, '0')}:${String(updatedMinutes).padStart(2, '0')}:${String(updatedSeconds).padStart(2, '0')}`;
}

function startPomodoro() {
    if (isTimerRunning) return;
    isTimerRunning = true;
    timerInterval = setInterval(() => {
        if (timerSecondsLeft > 0) {
            timerSecondsLeft--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            isTimerRunning = false;
            alert("Session finished!");
        }
    }, 1000);
}

function resetPomodoro() {
    clearInterval(timerInterval);
    isTimerRunning = false;
    const timeString = document.querySelector('.pomodoro-btn.active').dataset.time;
    updatePomodoroDisplay(timeString);
}

// Timer Functions (Manual Set)
function setTimer() {
    clearInterval(timerInterval);
    isTimerRunning = false;
    const hours = parseInt(document.getElementById('hoursInput').value) || 0;
    const minutes = parseInt(document.getElementById('minutesInput').value) || 0;
    const seconds = parseInt(document.getElementById('secondsInput').value) || 0;
    timerSecondsLeft = (hours * 3600) + (minutes * 60) + seconds;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const hours = Math.floor(timerSecondsLeft / 3600);
    const minutes = Math.floor((timerSecondsLeft % 3600) / 60);
    const seconds = timerSecondsLeft % 60;
    document.getElementById('timeDisplay').innerText =
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}


function startStopwatch() {
    if (isStopwatchRunning) return;
    isStopwatchRunning = true;
    stopwatchInterval = setInterval(() => {
        stopwatchSeconds++;
        updateStopwatchDisplay();
    }, 1000);
}

function pauseStopwatch() {
    clearInterval(stopwatchInterval);
    isStopwatchRunning = false;
}

function resetStopwatch() {
    clearInterval(stopwatchInterval);
    isStopwatchRunning = false;
    stopwatchSeconds = 0;
    lapCounter = 1;
    document.getElementById('lapList').innerHTML = '';
    updateStopwatchDisplay();
}

function updateStopwatchDisplay() {
    const hours = Math.floor(stopwatchSeconds / 3600);
    const minutes = Math.floor((stopwatchSeconds % 3600) / 60);
    const seconds = stopwatchSeconds % 60;
    document.getElementById('stopwatchDisplay').innerText =
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function addLap() {
    const li = document.createElement('li');
    const display = document.getElementById('stopwatchDisplay').innerText;
    li.innerText = `Lap ${lapCounter}: ${display}`;
    document.getElementById('lapList').appendChild(li);
    lapCounter++;
}

// Initial state on page load
document.addEventListener('DOMContentLoaded', () => {
    showTimerMode('timer'); // Start with the timer view
    updatePomodoroDisplay("25:00"); // Initial Pomodoro time
});

// Initial state on page load
document.addEventListener('DOMContentLoaded', () => {
    // Other event listeners
    showTimer('timer'); // Start with the timer view
});

async function getQuote() {
    const quoteElement = document.getElementById('quote');
    quoteElement.textContent = 'Loading...';

    try {
        const response = await fetch('https://api.adviceslip.com/advice');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Extract advice
        const quoteText = data.slip.advice;

        if (quoteText) {
            quoteElement.innerHTML = `"${quoteText}"`;
        } else {
            throw new Error('Quote data is incomplete');
        }
    } catch (error) {
        console.error('Error fetching quote:', error);
        quoteElement.textContent = 'Failed to load quote. Please try again.';
    }
}

// Add event listener to the quote button
document.addEventListener('DOMContentLoaded', () => {
    const quoteButton = document.querySelector('button[onclick="getQuote()"]');
    if (quoteButton) {
        quoteButton.addEventListener('click', getQuote);
    }
    // Load initial quote
    getQuote();
});

// Calculator
function press(value) {
  document.getElementById('calcDisplay').value += value;
}
function calculate() {
  try {
    document.getElementById('calcDisplay').value = eval(document.getElementById('calcDisplay').value);
  } catch {
    document.getElementById('calcDisplay').value = 'Error';
  }
}
function clearCalc() {
  document.getElementById('calcDisplay').value = '';
}
// Background Sound Player
const backgroundAudio = document.getElementById('backgroundAudio');
const soundSelector = document.getElementById('soundSelector');

soundSelector.addEventListener('change', (event) => {
    backgroundAudio.src = event.target.value;
    // Autoplay the sound when it's selected
    if (event.target.value) {
        backgroundAudio.play();
    }
});

function playAudio() {
    backgroundAudio.play();
}

function pauseAudio() {
    backgroundAudio.pause();
}