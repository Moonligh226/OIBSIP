# QuestAdventure — Tactical Quest Manager

An interactive, gamified task management web application that transforms everyday productivity into an adventure. Organize quests, track progress, earn experience points, unlock achievements, and manage daily objectives through an immersive and responsive interface built with vanilla web technologies.

This project was developed as part of the **Oasis Infobyte Internship Program – Web Development and Designing (OIBSIP), Level 2 – Task 3**.

---

## Screenshots

### Desktop Version
![Desktop Version 1](screenshots/Desktop1.png)

![Desktop Version 2](screenshots/Desktop2.png)

### Mobile Version
<div align="center">
  <img src="screenshots/mobile1.png" alt="Mobile Version 1" width="380" />
  <img src="screenshots/mobile2.png" alt="Mobile Version 2" width="380" />
</div>

---

## Project Overview

The objective of this project is to develop an interactive and engaging task management application that allows users to organize their daily activities through a quest-based productivity system.

Instead of a traditional to-do list, QuestAdventure introduces gamification mechanics, including experience points, progression levels, achievements, and interactive feedback. The application also features bilingual localization, persistent data storage, sound effects, and visual animations.

### Key Features Implemented:

- **Quest Management (CRUD):** Create, edit, complete, and delete tasks through an intuitive quest management interface.
- **Pending & Completed Quests:** Automatically organize tasks into active and completed categories.
- **Gamified XP System:** Earn 20 experience points (XP) for every completed quest.
- **Level Progression:** Accumulate experience points and progress through different levels.
- **Achievement System:** Unlock achievements based on quest completion milestones and session activity.
- **Persistent Data Storage:** Automatically save tasks, progression, language preferences, and sound settings using `localStorage`.
- **Bilingual Internationalization (i18n):** Switch between French (`FR`) and English (`EN`) interfaces.
- **Quest Timestamps:** Track task creation and completion dates.
- **Interactive Sound Effects:** Dynamic audio feedback generated using the Web Audio API.
- **Particle Effects & Animations:** Visual effects that enhance interactions and reward quest completion.
- **Responsive Design:** Adapted interface for desktop and mobile devices.
- **User Feedback System:** Interactive notifications and visual feedback for application actions.

---

## Tech Stack

- **HTML5:** Semantic architecture and accessible application structure.
- **CSS3:** Custom interface styling, responsive layouts, transitions, animations, and visual effects.
- **JavaScript (Vanilla ES6+):** DOM manipulation, event handling, task management, gamification logic, and bilingual localization.
- **Web Storage API (`localStorage`):** Persistent storage of tasks, user progression, language preferences, and sound settings.
- **Web Audio API:** Programmatically generated sound effects without requiring external audio files.

---

## Gamification System

QuestAdventure integrates a progression system designed to make everyday task management more engaging.

### Experience Points (XP)

- Completing a quest rewards the user with **20 XP**.
- Accumulated XP contributes to the user's level progression.
- The interface dynamically displays progression information.

### Achievement System

Achievements are unlocked by reaching specific productivity milestones:

| Achievement | Unlock Condition |
|---|---|
| First Quest | Complete your first quest |
| Quest Beginner | Complete 5 quests |
| Quest Master | Complete 20 quests |
| Quest Legend | Complete 50 quests |
| Session Champion | Complete 5 quests in one session |

---

## Project Structure

```text
WebDev-L2-TodoApp/
│
├── css/
│   ├── animations.css    # Visual animations and effects
│   └── style.css         # Main design system and responsive styling
│
├── js/
│   ├── app.js            # Main application controller and interface logic
│   ├── gamification.js   # XP, levels, and achievement system
│   ├── particles.js      # Particle effects and visual feedback
│   ├── sfx.js            # Sound effects using the Web Audio API
│   ├── storage.js        # LocalStorage management and persistence
│   └── tasks.js          # Quest creation, editing, completion, and deletion
│
├── screenshots/
│   ├── Desktop1.png      # Desktop screenshot
│   ├── Desktop2.png      # Desktop screenshot
│   ├── mobile1.png       # Mobile screenshot
│   └── mobile2.png       # Mobile screenshot
│
├── index.html            # Main HTML application
└── README.md             # Project documentation
```

---

## Getting Started

No compilation, bundler, or external package installation is required.

1. **Clone the repository:**

   ```bash
   git clone https://github.com/Moonligh226/OIBSIP.git
   ```

2. **Navigate into the task folder:**

   ```bash
   cd OIBSIP/WebDev-L2-TodoApp
   ```

3. **Launch the application:**

   Open `index.html` directly in your web browser or launch the project using the VS Code Live Server extension.

---

## Author

**Moonligh226**  

Developed for the **Oasis Infobyte Internship Program (OIBSIP)**  
Track: *Web Development & Designing*  
Level: *Level 2 – Task 3*  

Official Hashtag: `#oasisinfobyte`

---

## Acknowledgements

- **Oasis Infobyte** – For providing this practical web development internship challenge.
- **MDN Web Docs** – Documentation and learning resources for HTML, CSS, JavaScript, Web Storage API, and Web Audio API.
