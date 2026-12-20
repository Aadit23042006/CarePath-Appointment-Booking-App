# CarePath — Healthcare Appointment Booking App

CarePath is a healthcare appointment booking UI/UX project designed to provide users with a simple and convenient experience for finding doctors, selecting appointments, entering patient details, and managing bookings.

The project includes a Figma design, interactive prototype, browser-based demonstration, project documentation, and supporting evidence.

---

## Project Information

| Field | Details |
|---|---|
| Project Name | CarePath — Healthcare Appointment Booking App |
| Category | UI/UX Design |
| Project Type | Healthcare Appointment Booking |
| Design Tool | Figma |
| Browser Technologies | HTML, CSS, JavaScript |
| Prototype | Interactive Figma Prototype |
| Deliverable | Design, Prototype, Browser Demo and Documentation |

---

## Project Links

### Figma Design and Interactive Prototype

[Open CarePath in Figma](https://www.figma.com/design/yNDmyF8YzUwU2UzExibeDj/CarePath_Appointment_Booking_App?node-id=0-1&t=WWVPe96rlQ5EsiL1-1)

### Project Demonstration Video

[Watch CarePath Demo Video](https://drive.google.com/file/d/1S3FUOE7h8oPu6VjCeLEVZKqsRGcZV8uL/view?usp=sharing)

The demonstration video presents the CarePath application screens and booking experience.

---

## Project Overview

CarePath is designed to simplify the healthcare appointment booking journey through a clean, user-friendly interface.

Users can explore healthcare services, view doctor information, select appointment dates and available time slots, enter patient details, and access appointment management options.

The design focuses on usability, clear navigation, consistent visual hierarchy, and a straightforward booking experience.

---

## Main Features

### 1. Find Care
- Healthcare service discovery.
- Doctor search interface.
- Specialty categories.
- Doctor selection.

### 2. Doctor Profile
- Doctor information.
- Specialty details.
- Appointment booking entry point.

### 3. Choose Appointment
- Appointment date selection.
- Available time slots.
- Selected date and time states.
- Continue to patient details.

### 4. Patient Details
- Full name field.
- Email field.
- Phone number field.
- Patient information form.
- Booking continuation.

### 5. Appointment Processing States
- Finding Appointments.
- Try Again.
- Saved Successfully.

### 6. My Appointments
- Upcoming appointments.
- Completed appointments.
- Reschedule option.
- Cancel appointment option.

### 7. Appointment Cancellation
- Appointment cancellation confirmation.
- Cancelled appointment status.
- Navigation back to appointments.

---

## Design and Interaction Considerations

The project is intended to demonstrate the following UI/UX concepts:

- Interactive buttons and navigation.
- Clear visual feedback.
- Selected and unselected states.
- Loading and success states.
- Consistent typography and spacing.
- Reusable design components.
- Responsive interface considerations.
- Smooth screen transitions where configured.
- User-friendly appointment booking flow.

The actual availability of each interaction should be verified in the Figma Present mode and browser demonstration.

---

## Project Folder Structure

```text
CarePath_Final_Submission/
│
├── README.md
│
├── index.html
├── style.css
├── script.js
│
├── figma/
│   └── CarePath_Appointment_Booking_App.fig
│
├── screenshots/
│   └── figma_overview.png
│
├── evidence/
│   ├── README.md
│   ├── figma_thumbnail.png
│   └── CarePath_Project_Demo.mp4
│
├── plugin/
│   ├── manifest.json
│   └── code.js
│
├── docs/
│   ├── source-inventory.md
│   └── prototype-flow.md
│
└── tests/
    └── manual-qa-checklist.md
```

---

## How to Open the Figma Project

1. Download and extract the project ZIP.
2. Open Figma.
3. Select the Import option.
4. Choose:

```text
figma/CarePath_Appointment_Booking_App.fig
```

5. Wait for the design to load.
6. Review the available screens and components.
7. Open Prototype mode.
8. Select Present to review the interactive prototype.

---

## How to Run the Browser Website

### Requirements

- Windows 10 or Windows 11.
- Python 3 installed.
- A modern web browser.

### Step 1 — Open the Project Folder

Open the extracted project directory:

```text
D:\CarePath_Final_Submission\CarePath_Final_Submission
```

### Step 2 — Open Command Prompt

Click the File Explorer address bar, type:

```text
cmd
```

Press Enter.

### Step 3 — Start the Local Server

Run:

```bash
python -m http.server 8000
```

### Step 4 — Open the Website

Open the following address:

```text
http://localhost:8000
```

### Step 5 — Stop the Server

Press:

```text
Ctrl + C
```

The browser implementation is a local demonstration. It should not be considered a production healthcare booking service or a live appointment management system.

---

## Figma Design Audit Plugin

The project includes a Figma Design Audit plugin.

Files:

```text
plugin/
├── manifest.json
└── code.js
```

### Plugin Usage

1. Open the project in Figma.
2. Navigate to Plugins.
3. Select Development.
4. Choose Import plugin from manifest.
5. Select `plugin/manifest.json`.
6. Run the CarePath Design Audit plugin.
7. Review the generated report.

The included audit plugin is read-only. It reports information about the currently open Figma document and does not automatically connect or modify prototype interactions.

---

## Prototype User Journey

The intended user journey is:

```text
Find Care
    |
    v
Doctor Selection
    |
    v
Doctor Profile
    |
    v
Choose Appointment
    |
    v
Patient Details
    |
    v
Finding Appointments
    |
    v
Saved Successfully
    |
    v
My Appointments
```

Additional appointment management paths:

```text
My Appointments
    |
    |----> Reschedule
    |
    |----> Cancel Visit
                 |
                 v
         Appointment Cancelled
```

These flows describe the intended experience. Confirm the actual transitions in the running prototype before treating every connection as verified.

---

## Evidence and Documentation

The project contains supporting materials:

- Figma visual overview.
- Figma source file.
- Project demonstration video.
- Design audit plugin.
- Source inventory documentation.
- Prototype flow documentation.
- Manual QA checklist.

The demonstration video is available through the Google Drive link provided above.

---

## Testing and Verification

The following areas should be reviewed before final submission:

- Figma file opens successfully.
- Browser website starts successfully.
- Main screens display correctly.
- Navigation buttons respond correctly.
- Date and time selection states work.
- Patient details form behaves correctly.
- Booking flow reaches the intended confirmation state.
- Reschedule and cancellation paths work where implemented.
- Layout remains usable at different screen sizes.
- No unintended overflow or clipped controls.

Only mark individual tests as passed after actually performing them.

### Verification Status

The presence of project files and documentation does not independently establish that every Figma interaction or browser feature has passed testing.

Live Figma Present-mode interactions and any automated tests should be verified separately and documented with genuine evidence.

---

## Limitations

- This project is a UI/UX demonstration, not a production healthcare platform.
- No real patient records should be entered.
- No real appointment is created, rescheduled, or cancelled through the demonstration.
- The Figma audit plugin is read-only.
- Actual prototype interactions must be checked in Figma Present mode.
- Browser demo functionality should not be confused with live healthcare backend functionality.

---

## Conclusion

CarePath demonstrates a healthcare appointment booking experience through interface design, prototyping, and a browser-based demonstration.

The project brings together doctor discovery, appointment selection, patient information, booking states, and appointment management in one consistent user experience.

**Project:** CarePath — Healthcare Appointment Booking App

**Figma:** [View Design and Prototype](https://www.figma.com/design/yNDmyF8YzUwU2UzExibeDj/CarePath_Appointment_Booking_App?node-id=0-1&t=WWVPe96rlQ5EsiL1-1)

**Demo Video:** [Watch Project Demonstration](https://drive.google.com/file/d/1S3FUOE7h8oPu6VjCeLEVZKqsRGcZV8uL/view?usp=sharing)