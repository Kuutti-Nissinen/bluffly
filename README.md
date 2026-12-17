# Bluffly

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

A browser-based social deduction party game designed to be played together using a single device. Every participant receives the same secret word, except for one person—the **impostor**—who tries to blend in without knowing what the word is.

🌐 **Play online:** [bluffly.live](https://bluffly.live)

<!-- Lisää ruutukaappaus tai GIF-animaatio kun se on valmis:
![Bluffly Gameplay](./assets/gameplay.gif)
-->

## 🎮 How to Play

1. **Assign roles:** Hand the device around so each player can privately view either the secret word or the impostor status.
2. **Give hints:** Go around the group and say a single word connected to the secret term. The impostor must bluff and guess the context from others' clues.
3. **Cast votes:** After everyone has given a clue, point at the player you suspect is bluffing on the count of three.
4. **Check results:** Uncover the roles to see if the group successfully identified the impostor!

## ✨ Key Features

- **Instant access:** Completely free to play right in your web browser without downloads or sign-ups.
- **Single-device multiplayer:** Built specifically for in-person gatherings sharing one phone.
- **Group size:** Ideal for **3–10+ players** (adjusts easily to small and large parties).
- **Languages:** Includes word lists in **English** and **Finnish**.

## 💻 Local Setup

Make sure you have **Node.js** and **npm** installed on your machine.

```bash
git clone https://github.com
cd bluffly
npm install
npm run dev
```

To generate a production bundle, run:

```bash
npm run build
```

## 📂 Repository Overview

```text
bluffly/
├── .github/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   └── style.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── LICENSE
```

## 📄 License

Distributed under the [MIT License](./LICENSE).

## 👤 Author

Developed by **[Kuutti Nissinen](https://github.com/kuutti-nissinen)**

---

*Built for fun, good company, and a touch of deception. 🕵️*
