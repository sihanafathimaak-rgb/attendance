"use strict";

// Add the official class roster and verified classroom coordinates here.
const STUDENTS = [
  { rollNumber: "26BCS001", name: "Aditya vijay" },
  { rollNumber: "26BCS002", name: "Ahilesh M" },
  { rollNumber: "26BCS003", name: "Aksharaa S" },
  { rollNumber: "26BCS004", name: "Alan Akilesh N" },
  { rollNumber: "26BCS005", name: "Alen Antony" },
  { rollNumber: "26BCS006", name: "Aswath A" },
  { rollNumber: "26BCS007", name: "Deepak N" },
  { rollNumber: "26BCS008", name: "Dhanya S" },
  { rollNumber: "26BCS009", name: "Dhyana Merrley R" },
  { rollNumber: "26BCS010", name: "Faiza Aafreen A" },
  { rollNumber: "26BCS011", name: "Giftson Jonathan J" },
  { rollNumber: "26BCS012", name: "Harish S" },
  { rollNumber: "26BCS013", name: "Ishwarya N" },
  { rollNumber: "26BCS014", name: "Jaswaanth K S" },
  { rollNumber: "26BCS015", name: "Jenith Behinson L" },
  { rollNumber: "26BCS016", name: "Joshua Sam J" },
  { rollNumber: "26BCS017", name: "Kanishka B" },
  { rollNumber: "26BCS018", name: "Kavin R" },
  { rollNumber: "26BCS019", name: "Kiritharan K B" },
  { rollNumber: "26BCS020", name: "Kishore S" },
  { rollNumber: "26BCS021", name: "Lakshana R" },
  { rollNumber: "26BCS022", name: "Malathi R" },
  { rollNumber: "26BCS023", name: "Miruthula S J" },
  { rollNumber: "26BCS024", name: "Mohanamuthu K" },
  { rollNumber: "26BCS025", name: "Mukesh K" },
  { rollNumber: "26BCS026", name: "Navaneeth B" },
  { rollNumber: "26BCS027", name: "Niranjana G" },
  { rollNumber: "26BCS028", name: "Pavithra A" },
  { rollNumber: "26BCS029", name: "Pavithran S" },
  { rollNumber: "26BCS030", name: "Prajith M" },
  { rollNumber: "26BCS031", name: "Pranesh A G" },
  { rollNumber: "26BCS032", name: "Prithika V" },
  { rollNumber: "26BCS033", name: "Ragul S" },
  { rollNumber: "26BCS034", name: "Saai Rithanyaa G M" },
  { rollNumber: "26BCS035", name: "Sabareesh V" },
  { rollNumber: "26BCS036", name: "Sachin N" },
  { rollNumber: "26BCS037", name: "Sahaana K" },
  { rollNumber: "26BCS038", name: "Sahana B" },
  { rollNumber: "26BCS039", name: "Sai Vishnu R" },
  { rollNumber: "26BCS040", name: "Samiksha Senthil Kumar" },
  { rollNumber: "26BCS041", name: "Santhosh Keshav G K" },
  { rollNumber: "26BCS042", name: "Sarvesh Vikram M" },
  { rollNumber: "26BCS043", name: "Sasthika M" },
  { rollNumber: "26BCS044", name: "Selva Sangavi S" },
  { rollNumber: "26BCS045", name: "Sharwan Ahamed A" },
  { rollNumber: "26BCS046", name: "Shillan Shiza S" },
  { rollNumber: "26BCS047", name: "Sihana Fathima A K" },
  { rollNumber: "26BCS048", name: "Siva santhosh S" },
  { rollNumber: "26BCS049", name: "Sivaprasath V" },
  { rollNumber: "26BCS050", name: "Sivaramakrishnan M" },
  { rollNumber: "26BCS051", name: "Sridevi S" },
  { rollNumber: "26BCS052", name: "Srinithi S" },
  { rollNumber: "26BCS053", name: "Subaranjana S" },
  { rollNumber: "26BCS054", name: "Subash P" },
  { rollNumber: "26BCS055", name: "Supriyaa R S" },
  { rollNumber: "26BCS056", name: "Susindiran A S" },
  { rollNumber: "26BCS057", name: "Swithin Nikhilesh N" },
  { rollNumber: "26BCS058", name: "Tamizhinian C" },
  { rollNumber: "26BCS059", name: "Thamra B" },
  { rollNumber: "26BCS060", name: "Thiya B" },
  { rollNumber: "26BCS061", name: "Vaisakh S" },
  { rollNumber: "26BCS062", name: "Vidhya sagar V D" },
  { rollNumber: "26BCS063", name: "Vishnu T" },
  { rollNumber: "26BCS064", name: "Vishnu Vardhan R P" },
  { rollNumber: "26BCS065", name: "Yeshwanth K" },
  { rollNumber: "26BCS066", name: "Jawahar R" },
];

const SETTINGS = {
  collegeLatitude: null, // Example: 11.0123
  collegeLongitude: null, // Example: 76.9356
  allowedRadiusMeters: 120,
  maximumGpsAccuracyMeters: 100,
  attendanceOpens: "08:30",
  attendanceCloses: "09:15",
  timeZone: "Asia/Kolkata",
  storageKey: "geosnap.attendance.v1",
  trustedTimeUrl: "https://worldtimeapi.org/api/timezone/Asia/Kolkata",
};

const elements = {
  clock: document.querySelector("#clock"),
  timeStatus: document.querySelector("#time-status"),
  select: document.querySelector("#student-select"),
  video: document.querySelector("#camera"),
  cameraPlaceholder: document.querySelector("#camera-placeholder"),
  cameraIndicator: document.querySelector("#camera-indicator"),
  cameraMessage: document.querySelector("#camera-message"),
  photoPreview: document.querySelector("#photo-preview"),
  locationResult: document.querySelector("#location-result"),
  locationTitle: document.querySelector("#location-title"),
  locationDetail: document.querySelector("#location-detail"),
  captureButton: document.querySelector("#capture-button"),
  submitButton: document.querySelector("#submit-button"),
  retakeButton: document.querySelector("#retake-button"),
  retryCamera: document.querySelector("#retry-camera"),
  attendanceRows: document.querySelector("#attendance-rows"),
  attendanceDate: document.querySelector("#attendance-date"),
  studentCount: document.querySelector("#student-count"),
  resultPanel: document.querySelector("#result-panel"),
  resultStatus: document.querySelector("#result-status"),
  resultPhoto: document.querySelector("#result-photo"),
  resultDetails: document.querySelector("#result-details"),
  resultMessage: document.querySelector("#result-message"),
  toast: document.querySelector("#toast"),
};

let cameraStream = null;
let capturedPhoto = null;
let capturedLocation = null;
let captureTimestamp = null;
let trustedAnchor = null;
let toastTimer = null;
let timeSyncPromise = null;
let attendanceReadError = false;

const rosterError = validateRoster();
if (!rosterError) {
  elements.studentCount.textContent = `${STUDENTS.length} student${STUDENTS.length === 1 ? "" : "s"}`;
  elements.select.innerHTML = `<option value="">Choose your student record</option>${STUDENTS
    .slice()
    .sort((a, b) => a.rollNumber.localeCompare(b.rollNumber))
    .map(student => `<option value="${escapeHtml(student.rollNumber)}">${escapeHtml(student.rollNumber)} — ${escapeHtml(student.name)}</option>`)
    .join("")}`;
} else {
  elements.select.disabled = true;
}
if (!hasValidLocation()) {
  elements.locationResult.classList.add("setup-needed");
  elements.locationTitle.textContent = "Location setup needed";
  elements.locationDetail.textContent = "Attendance location is not configured.";
}

elements.attendanceDate.textContent = "Attendance date will appear after trusted time sync.";
renderAttendanceTable();
elements.select.addEventListener("change", updateSubmitAvailability);
elements.captureButton.addEventListener("click", capturePhoto);
elements.submitButton.addEventListener("click", submitAttendance);
elements.retakeButton.addEventListener("click", resetCapture);
elements.retryCamera.addEventListener("click", startCamera);

startCamera();
syncTrustedTime().catch(error => console.error("Trusted time is unavailable; attendance remains blocked.", error));
window.setInterval(updateClock, 1000);
window.setInterval(() => {
  syncTrustedTime().catch(error => console.error("Trusted time refresh failed; attendance remains blocked.", error));
}, 30_000);
window.addEventListener("pagehide", stopCamera);

function validateRoster() {
  if (!Array.isArray(STUDENTS) || STUDENTS.length === 0) {
    return "Add each student's name and unique roll number to the STUDENTS list in script.js.";
  }
  const rollNumbers = new Set();
  for (const student of STUDENTS) {
    if (!student || typeof student.name !== "string" || !student.name.trim()
      || typeof student.rollNumber !== "string" || !student.rollNumber.trim()) {
      return "Every roster entry needs both a student name and roll number.";
    }
    const normalized = student.rollNumber.trim().toUpperCase();
    if (rollNumbers.has(normalized)) return `Duplicate roll number in script.js: ${student.rollNumber}. Each student must have a unique roll number.`;
    rollNumbers.add(normalized);
  }
  return "";
}

function hasValidLocation() {
  return Number.isFinite(SETTINGS.collegeLatitude)
    && SETTINGS.collegeLatitude >= -90 && SETTINGS.collegeLatitude <= 90
    && Number.isFinite(SETTINGS.collegeLongitude)
    && SETTINGS.collegeLongitude >= -180 && SETTINGS.collegeLongitude <= 180
    && Number.isFinite(SETTINGS.allowedRadiusMeters) && SETTINGS.allowedRadiusMeters > 0;
}

async function startCamera() {
  stopCamera();
  elements.cameraMessage.textContent = "Requesting camera access…";
  elements.cameraIndicator.className = "status-dot";
  elements.cameraPlaceholder.classList.remove("hidden");
  elements.cameraPlaceholder.querySelector("strong").textContent = "Starting your camera…";
  try {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error("Camera access requires HTTPS or localhost and a supported browser.");
    }
    cameraStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: { ideal: "environment" },
        width: { ideal: 1280 },
        height: { ideal: 960 },
      },
    });
    elements.video.srcObject = cameraStream;
    await elements.video.play();
    elements.cameraPlaceholder.classList.add("hidden");
    elements.cameraIndicator.className = "status-dot live";
    elements.cameraMessage.textContent = "Live camera ready";
    updateSubmitAvailability();
  } catch (error) {
    elements.cameraPlaceholder.querySelector("strong").textContent = "Camera is unavailable";
    elements.cameraPlaceholder.querySelector("p").textContent = error.name === "NotAllowedError"
      ? "Camera permission was denied. Allow camera access, then tap Retry camera."
      : error.message || "Allow camera access and retry.";
    elements.cameraIndicator.className = "status-dot error";
    elements.cameraMessage.textContent = error.name === "NotAllowedError" ? "Camera permission denied" : "Camera unavailable";
    showToast(elements.cameraPlaceholder.querySelector("p").textContent, "error");
  }
}

async function capturePhoto() {
  if (!cameraStream || !elements.video.videoWidth) {
    showToast("Wait for the live camera preview, or retry camera permission.", "error");
    return;
  }
  if (!navigator.geolocation) {
    showToast("Geolocation is not supported by this browser.", "error");
    return;
  }
  elements.captureButton.disabled = true;
  elements.locationTitle.textContent = "Checking location…";
  elements.locationDetail.textContent = "Allow location permission if your browser asks.";
  elements.locationResult.className = "location-result";

  try {
    await ensureTrustedTime();
    const capturedAt = getTrustedNow();
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 960 / elements.video.videoWidth);
    canvas.width = Math.round(elements.video.videoWidth * scale);
    canvas.height = Math.round(elements.video.videoHeight * scale);
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not prepare the camera image.");
    context.drawImage(elements.video, 0, 0, canvas.width, canvas.height);
    const photo = canvas.toDataURL("image/jpeg", 0.68);

    const position = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 15_000,
        maximumAge: 0,
      });
    });

    capturedPhoto = photo;
    captureTimestamp = capturedAt;
    capturedLocation = {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      accuracy: position.coords.accuracy,
    };
    elements.photoPreview.src = capturedPhoto;
    elements.photoPreview.classList.remove("hidden");
    elements.video.classList.add("hidden");
    elements.cameraPlaceholder.classList.add("hidden");
    elements.captureButton.classList.add("hidden");
    elements.retakeButton.classList.remove("hidden");
    stopCamera();
    updateLocationResult();
    updateSubmitAvailability();
  } catch (error) {
    if (error.code === 1) {
      elements.locationTitle.textContent = "Location permission denied";
      elements.locationDetail.textContent = "Allow location access to verify the classroom.";
    } else if (error.code === 2 || error.code === 3) {
      elements.locationTitle.textContent = "Could not read your location";
      elements.locationDetail.textContent = "Check device location services and try again.";
    } else {
      elements.locationTitle.textContent = "Capture could not be verified";
      elements.locationDetail.textContent = error.message || "Check the trusted time connection and try again.";
    }
    showToast(error.message || "Could not capture photo and location.", "error");
  } finally {
    elements.captureButton.disabled = false;
  }
}

function updateLocationResult() {
  if (!capturedLocation) return;
  const distance = distanceMeters(
    capturedLocation.latitude,
    capturedLocation.longitude,
    SETTINGS.collegeLatitude,
    SETTINGS.collegeLongitude,
  );
  const accurate = capturedLocation.accuracy <= SETTINGS.maximumGpsAccuracyMeters;
  const withinBoundary = distance <= SETTINGS.allowedRadiusMeters;
  const verified = hasValidLocation() && withinBoundary && accurate;

  elements.locationResult.className = `location-result ${verified ? "verified" : "rejected"}`;
  elements.locationTitle.textContent = verified ? "Location verified" : "Location not verified";
  elements.locationDetail.textContent = hasValidLocation()
    ? `${Math.round(distance)} m from classroom · GPS accuracy ±${Math.round(capturedLocation.accuracy)} m${accurate ? "" : ` (limit ±${SETTINGS.maximumGpsAccuracyMeters} m)`}`
    : "Classroom coordinates have not been configured.";
}

async function submitAttendance() {
  const rollNumber = elements.select.value;
  const student = STUDENTS.find(item => item.rollNumber === rollNumber);
  if (!student) {
    showToast("Select your name and roll number first.", "error");
    return;
  }
  if (!capturedPhoto || !capturedLocation || !captureTimestamp) {
    showToast("Capture a new classroom photo and GPS location first.", "error");
    return;
  }
  if (!hasValidLocation()) {
    showToast("Faculty must configure the classroom coordinates in script.js first.", "error");
    return;
  }
  elements.submitButton.disabled = true;
  elements.submitButton.textContent = "Verifying…";
  try {
    await ensureTrustedTime(true);
    const submittedAt = getTrustedNow();
    const today = dateAtIST(submittedAt);
    const records = readAttendance();
    const todayRecords = records[today] || {};
    if (attendanceReadError) throw new Error("Saved attendance could not be read, so this submission cannot be safely checked for duplicates.");

    if (isAfterClose(submittedAt)) {
      markAllAbsent(today, records);
      renderAttendanceTable(records);
      showResult(student, "ABSENT", "Attendance closed at 9:15 AM IST. This browser records students without a valid check-in as absent.", submittedAt);
      return;
    }
    if (todayRecords[student.rollNumber]) {
      showToast("Attendance has already been recorded for this student today.", "error");
      renderAttendanceTable();
      return;
    }
    if (!isWithinWindow(submittedAt) || !isWithinWindow(captureTimestamp)) {
      showToast(isBeforeOpen(submittedAt)
        ? "Attendance opens at 8:30 AM IST."
        : "The photo must be captured and submitted between 8:30 and 9:15 AM IST.", "error");
      return;
    }

    const distance = distanceMeters(
      capturedLocation.latitude,
      capturedLocation.longitude,
      SETTINGS.collegeLatitude,
      SETTINGS.collegeLongitude,
    );
    const locationVerified = distance <= SETTINGS.allowedRadiusMeters
      && capturedLocation.accuracy <= SETTINGS.maximumGpsAccuracyMeters;
    if (!locationVerified) {
      showResult(
        student,
        "ABSENT",
        `Location check failed (${Math.round(distance)} m from the approved location; GPS accuracy ±${Math.round(capturedLocation.accuracy)} m). Attendance was rejected. You may capture again before 9:15 AM.`,
        submittedAt,
      );
      return;
    }

    const record = {
      rollNumber: student.rollNumber,
      studentName: student.name,
      status: "PRESENT",
      time: timeAtIST(captureTimestamp),
      captureTimestamp,
      submittedTimestamp: submittedAt,
      photo: capturedPhoto,
      latitude: capturedLocation.latitude,
      longitude: capturedLocation.longitude,
      accuracy: capturedLocation.accuracy,
      distanceMeters: Math.round(distance),
    };
    todayRecords[student.rollNumber] = record;
    records[today] = todayRecords;
    writeAttendance(records);
    renderAttendanceTable(records);
    showResult(student, "PRESENT", "Attendance recorded. Photo, capture time, and location were saved in this browser.", submittedAt, record);
    showToast("Attendance marked PRESENT.", "success");
  } catch (error) {
    showToast(error.message || "Could not submit attendance.", "error");
  } finally {
    elements.submitButton.textContent = "Submit attendance";
    updateSubmitAvailability();
  }
}

function updateSubmitAvailability() {
  const hasStudent = Boolean(elements.select.value);
  const hasCapture = Boolean(capturedPhoto && capturedLocation);
  const timeReady = Boolean(trustedAnchor);
  elements.submitButton.disabled = !(hasStudent && hasCapture && timeReady && hasValidLocation());
  elements.captureButton.disabled = !cameraStream;
}

function resetCapture() {
  capturedPhoto = null;
  capturedLocation = null;
  captureTimestamp = null;
  elements.photoPreview.removeAttribute("src");
  elements.photoPreview.classList.add("hidden");
  elements.video.classList.remove("hidden");
  elements.cameraPlaceholder.classList.remove("hidden");
  elements.captureButton.classList.remove("hidden");
  elements.retakeButton.classList.add("hidden");
  elements.locationResult.className = "location-result";
  elements.locationTitle.textContent = "Location not captured";
  elements.locationDetail.textContent = "Your GPS coordinates are captured with the photo.";
  startCamera();
  updateSubmitAvailability();
}

function showResult(student, status, message, submittedAt, record = null) {
  elements.resultPanel.classList.remove("hidden");
  elements.resultStatus.textContent = status;
  elements.resultStatus.className = `status-badge ${status === "PRESENT" ? "present" : "absent"}`;
  elements.resultPhoto.src = capturedPhoto || "";
  const locationText = capturedLocation
    ? `${capturedLocation.latitude.toFixed(6)}, ${capturedLocation.longitude.toFixed(6)}`
    : "Not captured";
  const captureDate = captureTimestamp ? dateAtIST(captureTimestamp) : dateAtIST(submittedAt);
  const captureTime = captureTimestamp ? timeAtIST(captureTimestamp) : timeAtIST(submittedAt);
  const rows = [
    ["Student name", student.name],
    ["Roll number", student.rollNumber],
    ["Geo-tag location", locationText],
    ["Photo capture date", captureDate],
    ["Photo capture time", captureTime],
    ["Attendance status", status],
  ];
  if (record) rows.push(["Distance from classroom", `${record.distanceMeters} m`]);
  elements.resultDetails.innerHTML = rows.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("");
  elements.resultMessage.textContent = message;
  elements.resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

async function syncTrustedTime(force = false) {
  if (timeSyncPromise) return timeSyncPromise;
  if (!force && trustedAnchor && performance.now() - trustedAnchor.performanceMs < 25_000) {
    updateClock();
    return getTrustedNow();
  }
  elements.timeStatus.textContent = "Verifying time";
  elements.timeStatus.className = "time-status";
  timeSyncPromise = (async () => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 6000);
    try {
      let epochMs;
      let source;
      try {
        const response = await fetch(SETTINGS.trustedTimeUrl, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Trusted time service returned HTTP ${response.status}.`);
        const data = await response.json();
        if (!Number.isFinite(data.unixtime)) throw new Error("Trusted time response was invalid.");
        epochMs = data.unixtime * 1000;
        source = "WorldTimeAPI";
      } catch (timeApiError) {
        if (isLocalHost()) throw timeApiError;
        const response = await fetch(location.href, {
          method: "HEAD",
          cache: "no-store",
          signal: controller.signal,
        });
        const serverDate = response.headers.get("Date");
        epochMs = serverDate ? Date.parse(serverDate) : NaN;
        if (!response.ok || !Number.isFinite(epochMs)) {
          throw new Error("Neither the trusted time service nor the hosting server provided a valid time.");
        }
        source = "hosting server";
      }
      trustedAnchor = {
        epochMs,
        performanceMs: performance.now(),
      };
      elements.timeStatus.textContent = `Verified · ${source}`;
      elements.timeStatus.className = "time-status ready";
      updateClock();
      renderAttendanceTable();
      updateSubmitAvailability();
      return getTrustedNow();
    } catch (error) {
      trustedAnchor = null;
      elements.clock.textContent = "Time unavailable";
      elements.timeStatus.textContent = "Time verification unavailable";
      elements.timeStatus.className = "time-status error";
      updateSubmitAvailability();
      throw new Error(`Trusted time is unavailable. Reconnect and retry; your device clock is not used for attendance. ${error.message}`);
    } finally {
      window.clearTimeout(timeout);
      timeSyncPromise = null;
    }
  })();
  return timeSyncPromise;
}

async function ensureTrustedTime(force = false) {
  if (!trustedAnchor || force || performance.now() - trustedAnchor.performanceMs >= 25_000) {
    await syncTrustedTime(true);
  }
}

function getTrustedNow() {
  if (!trustedAnchor) throw new Error("Trusted time has not been verified.");
  return trustedAnchor.epochMs + (performance.now() - trustedAnchor.performanceMs);
}

function updateClock() {
  if (!trustedAnchor) {
    elements.clock.textContent = "Syncing trusted time…";
    return;
  }
  const now = getTrustedNow();
  elements.clock.textContent = `${timeAtIST(now)} IST`;
  elements.timeStatus.textContent = "Trusted time verified";
  elements.timeStatus.className = "time-status ready";
  updateSubmitAvailability();
  if (isAfterClose(now)) {
    const records = readAttendance();
    const date = dateAtIST(now);
    if (markAllAbsent(date, records)) renderAttendanceTable(records);
  }
}

function isWithinWindow(timestamp) {
  const milliseconds = millisecondsOfDay(timestamp);
  return milliseconds >= millisecondsFromClock(SETTINGS.attendanceOpens)
    && milliseconds <= millisecondsFromClock(SETTINGS.attendanceCloses);
}

function isBeforeOpen(timestamp) {
  return millisecondsOfDay(timestamp) < millisecondsFromClock(SETTINGS.attendanceOpens);
}

function isAfterClose(timestamp) {
  return millisecondsOfDay(timestamp) > millisecondsFromClock(SETTINGS.attendanceCloses);
}

function isLocalHost() {
  return location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.hostname === "[::1]";
}

function millisecondsOfDay(timestamp) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: SETTINGS.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    fractionalSecondDigits: 3,
    hourCycle: "h23",
  }).formatToParts(new Date(timestamp));
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return Number(values.hour) * 3_600_000 + Number(values.minute) * 60_000
    + Number(values.second) * 1000 + Number(values.fractionalSecond || 0);
}

function millisecondsFromClock(value) {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 3_600_000 + minutes * 60_000;
}

function dateAtIST(timestamp) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: SETTINGS.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(timestamp));
}

function timeAtIST(timestamp) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: SETTINGS.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(new Date(timestamp));
}

function readAttendance() {
  attendanceReadError = false;
  try {
    const raw = localStorage.getItem(SETTINGS.storageKey);
    if (!raw) return {};
    const records = JSON.parse(raw);
    return records && typeof records === "object" && !Array.isArray(records) ? records : {};
  } catch (error) {
    attendanceReadError = true;
    showToast(`Could not read saved attendance from this browser: ${error.message}`, "error");
    return {};
  }
}

function writeAttendance(records) {
  try {
    localStorage.setItem(SETTINGS.storageKey, JSON.stringify(records));
  } catch (error) {
    throw new Error(error.name === "QuotaExceededError"
      ? "This browser has run out of local storage for attendance photos. Clear old browser attendance data before continuing."
      : `Could not save attendance in this browser: ${error.message}`);
  }
}

function markAllAbsent(date, records = readAttendance()) {
  if (rosterError || attendanceReadError) return false;
  const dayRecords = records[date] || {};
  let changed = false;
  for (const student of STUDENTS) {
    if (!dayRecords[student.rollNumber]) {
      dayRecords[student.rollNumber] = {
        rollNumber: student.rollNumber,
        studentName: student.name,
        status: "ABSENT",
        time: "—",
        reason: "No valid check-in before 9:15 AM IST.",
      };
      changed = true;
    }
  }
  if (changed) {
    records[date] = dayRecords;
    try {
      writeAttendance(records);
    } catch (error) {
      showToast(error.message, "error");
      return false;
    }
  }
  return changed;
}

function renderAttendanceTable(records = readAttendance()) {
  if (rosterError || STUDENTS.length === 0) {
    elements.attendanceRows.innerHTML = `<tr><td colspan="4" class="empty-row">Add your class list in script.js to get started.</td></tr>`;
    return;
  }
  if (!trustedAnchor) {
    elements.attendanceDate.textContent = "Attendance date will appear after trusted time sync.";
    elements.attendanceRows.innerHTML = `<tr><td colspan="4" class="empty-row">Waiting for trusted India Standard Time…</td></tr>`;
    return;
  }
  const date = dateAtIST(getTrustedNow());
  elements.attendanceDate.textContent = `Attendance status for ${date} (IST)`;
  const dayRecords = records[date] || {};
  elements.attendanceRows.innerHTML = STUDENTS.slice()
    .sort((a, b) => a.rollNumber.localeCompare(b.rollNumber))
    .map(student => {
      const record = dayRecords[student.rollNumber];
      const status = record?.status || "NOT MARKED";
      const className = status === "PRESENT" ? "present" : status === "ABSENT" ? "absent" : "not-marked";
      return `<tr>
        <td>${escapeHtml(student.rollNumber)}</td>
        <td>${escapeHtml(student.name)}</td>
        <td><span class="status-badge ${className}">${status}</span></td>
        <td>${escapeHtml(record?.time || "—")}</td>
      </tr>`;
    }).join("");
}

function distanceMeters(latitude1, longitude1, latitude2, longitude2) {
  const radians = degrees => degrees * Math.PI / 180;
  const deltaLatitude = radians(latitude2 - latitude1);
  const deltaLongitude = radians(longitude2 - longitude1);
  const value = Math.sin(deltaLatitude / 2) ** 2
    + Math.cos(radians(latitude1)) * Math.cos(radians(latitude2)) * Math.sin(deltaLongitude / 2) ** 2;
  return 6_371_000 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
}

function showToast(message, type = "") {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.className = `toast ${type}`;
  toastTimer = window.setTimeout(() => elements.toast.classList.add("hidden"), 4500);
}

function stopCamera() {
  if (cameraStream) cameraStream.getTracks().forEach(track => track.stop());
  cameraStream = null;
  elements.video.srcObject = null;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}
