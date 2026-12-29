export default [
  {
    repo: "InboxPilot",
    title: "InboxPilot",
    area: "Email automation",
    description:
      "Draft a reply in Gmail, pull action items from a thread and turn meeting details into a Google Calendar event. A Spring Boot API connects the extension and React app to the same services.",
    tags: ["Java", "Spring Boot", "React", "OAuth 2.0"],
    github: "https://github.com/igarvsoni/InboxPilot",
    source:
      "https://github.com/igarvsoni/InboxPilot/blob/main/inboxpilot-api/src/main/java/com/inboxpilot/core/GoogleCalendarService.java",
    updated: "2026-04-03T08:59:22Z",
    preview: "Inbox",
    problem: "A meeting request can get buried in a long email thread.",
    architecture: [
      "Gmail compose → Chrome extension",
      "or standalone React app",
      "↓ Shared Spring Boot API",
      "Mail service → Groq",
      "Calendar service → OAuth 2.0 → Google Calendar",
    ],
    decision:
      "I connected both clients to the same Spring Boot endpoints. Gmail hosts the extension, while calendar access uses a separate Google authorization flow.",
    lesson:
      "Extracting a time and writing an event are separate responsibilities. Showing the details before saving gives the reader a chance to catch mistakes.",
    screenshot: {
      height: 371,
      description: "Simulated calendar event created from the sample email.",
    },
  },
  {
    repo: "NeuroSlice-MRI",
    title: "NeuroSlice MRI",
    area: "Medical imaging",
    description:
      "Compare two tumour masks across three MRI views. The synthetic demo lets you jump to the slice with the biggest difference and inspect the overlap score without uploading a scan.",
    tags: ["Python", "Flask", "NumPy", "PyTorch", "MONAI"],
    github: "https://github.com/igarvsoni/NeuroSlice-MRI",
    demo: "https://igarvsoni.github.io/NeuroSlice-MRI/viewer.html#compare",
    source:
      "https://github.com/igarvsoni/NeuroSlice-MRI/blob/main/docs/analysis.js",
    updated: "2026-12-29T09:08:13Z",
    preview: "MRI",
    problem:
      "Two masks can look similar until you compare them slice by slice.",
    architecture: "Synthetic volume → aligned slices → browser viewer",
    decision:
      "I kept the public example reproducible with a seeded synthetic volume. This separates the browser comparison tools from the local Python inference setup.",
    lesson:
      "An overlap score can hide where masks differ. Jumping to a particular slice makes the disagreement visible.",
    screenshot: {
      height: 413,
      description: "Synthetic slice 88 with a T1ce view and highlighted mask.",
    },
  },
  {
    repo: "ascii-camera",
    title: "ASCII Camera",
    area: "Creative coding",
    description:
      "Turn a webcam feed into moving text. The renderer maps pixel brightness to characters and draws them on a canvas. Video frames stay in the browser.",
    tags: ["JavaScript", "Canvas API", "HTML", "CSS"],
    github: "https://github.com/igarvsoni/ascii-camera",
    demo: "https://igarvsoni.github.io/ascii-camera/",
    source: "https://github.com/igarvsoni/ascii-camera/blob/main/index.html",
    updated: "2026-04-18T09:09:23Z",
    preview: "Ascii",
    problem:
      "A live text portrait needs to stay responsive without sending frames to a server.",
    architecture: "Camera → Canvas pixels → character ramp → text frame",
    decision:
      "I sampled brightness on a grid and mapped it to characters. Larger cells reduce the work per frame but lose fine edges.",
    lesson:
      "A dark glyph covers more of its cell. Ordering characters by coverage preserves the shape of a face even at lower resolution.",
    screenshot: {
      height: 345,
      description: "The generated sphere before conversion to text.",
    },
  },
  {
    repo: "ticketBooking",
    title: "Train Booking",
    area: "Command line",
    description:
      "Search for trains, check the seating grid and choose a seat by row and column. I separated the booking logic from the terminal menu so each part can change independently.",
    tags: ["Java", "Gradle", "OOP"],
    github: "https://github.com/igarvsoni/ticketBooking",
    source:
      "https://github.com/igarvsoni/ticketBooking/blob/main/app/src/main/java/ticket/booking/service/UserBookingService.java",
    updated: "2024-07-15T17:16:32Z",
    preview: "Train",
    problem:
      "A terminal menu needs to handle invalid positions and occupied seats.",
    architecture: "Java CLI → booking service → train and seat grid",
    decision:
      "I checked row and seat bounds before reading the grid. The service updates a free seat and returns a failure for an occupied one.",
    lesson:
      "The menu can display a stale seat map. Availability needs to be checked again when the seat is booked.",
    screenshot: {
      height: 403,
      description: "Simulated confirmation for seat A6.",
    },
  },
];
