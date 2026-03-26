# 🚀 Pathfinding Visualizer Pro

A high-performance, interactive pathfinding visualization tool built with **React**, **TypeScript**, and **Vite**. This application demonstrates complex graph algorithms in real-time, offering both 2D grid and 3D environment (experimental) visualizations. It is designed for educational purposes, algorithm analysis, and software engineering demonstrations.

![Project Status](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-MIT-blue)
![Tech Stack](https://img.shields.io/badge/Tech-React%20%7C%20TypeScript%20%7C%20Vite%20%7C%20Tailwind-purple)

## 📖 Table of Contents

- [What is this?](#-what-is-this)
- [Key Features](#-key-features)
- [How to Work It](#-how-to-work-it)
- [Algorithms Explained](#-algorithms-explained)
- [Technical Architecture](#-technical-architecture)
- [Installation & Setup](#-installation--setup)
- [Use Cases](#-where-is-this-used)
- [Future Roadmap](#-future-roadmap)

---

## 🧐 What is this?

This **Pathfinding Visualizer** is a web-based simulation engine that visualizes how various pathfinding algorithms search for the shortest path between two points. It transforms abstract code logic into beautiful, animated visual patterns, helping users understand concepts like **Dijkstra's Algorithm**, **A* Search**, **BFS**, and **DFS**.

Unlike simple grid tools, this project includes advanced features like:
- **Weighted Nodes:** Simulate "traffic" or difficult terrain.
- **Maze Generation:** Automatically create complex recursive division mazes.
- **Multithreading:** Uses Web Workers to keep the UI smooth during heavy calculations.
- **Real-Time Updates:** Drag start/end nodes to see the path recalculate instantly.

---

## 🌟 Key Features

### 🧠 Advanced Algorithms
- **Dijkstra's Algorithm:** The father of pathfinding; guarantees the shortest path.
- **A* (A-Star) Search:** The industry standard for video games; uses heuristics for speed.
- **Breadth-First Search (BFS):** Unweighted shortest path guarantee.
- **Depth-First Search (DFS):** Explores as far as possible (good for maze solving, bad for shortest path).

### 🎮 Interactive Controls
- **Draw Walls:** Click and drag to create obstacles.
- **Move Start/End:** Drag the 🟢 Start and 🔴 End nodes anywhere.
- **Maze Generator:** instantly generate complex wall structures.
- **Speed Control:** From "Slow" for learning to "Instant" for performance.

### ⚡ Performance & Tech
- **Web Workers:** Heavy algorithmic computations run in a background thread, preventing UI freeze.
- **Direct DOM Manipulation:** optimized animations that don't rely on heavy React re-renders for every step.
- **Responsive Design:** Works on different screen sizes using Tailwind CSS.
- **3D Visualization (Beta):** A placeholder for a Three.js based 3D view (currently optimized for build performance).

---

## 🛠 How to Work It

1.  **Choose an Algorithm:** Select Dijkstra, A*, BFS, or DFS from the dropdown menu.
2.  **Draw Obstacles:** Click and drag on the grid to draw walls (black squares).
3.  **Generate Maze (Optional):** Click "Generate Maze" to build a random complex pattern.
4.  **Run Visualizer:** Click the "Run [Algorithm]" button.
    - *Watch as the algorithms explore nodes (light blue).*
    - *See the shortest path animate (yellow) once found.*
5.  **Clear/Reset:**
    - "Clear Path": Keeps walls but removes the search visualization.
    - "Clear Board": Resets everything to a blank grid.

---

## 📚 Algorithms Explained

| Algorithm | Weighted? | Shortest Path? | Description |
| :--- | :---: | :---: | :--- |
| **Dijkstra** | ✅ Yes | ✅ Yes | Explores all directions equally. Guarantees the shortest path but can be slower. |
| **A* (A-Star)** | ✅ Yes | ✅ Yes | Uses a "heuristic" (distance to end) to guide the search. Much faster and creates more human-like paths. |
| **BFS** | ❌ No | ✅ Yes | Great for unweighted grids. Expands layer by layer like a ripple in water. |
| **DFS** | ❌ No | ❌ No | Explores deep paths first. Often finds *a* path very quickly but rarely the *shortest* one. |

---

## 🏗 Technical Architecture

This project is built with professional-grade software engineering practices:

-   **React Context API:** Manages global state (grid, running status, mouse events).
-   **Web Workers:** Offloads CPU-intensive pathfinding logic to a background thread to keep the main thread (UI) responsive.
-   **CSS Animation & Keyframes:** smooth visual transitions for visited nodes and path tracing.
-   **Tailwind CSS:** Utility-first styling for a modern, responsive UI.
-   **React.lazy & Suspense:** Code splitting for optimized load times (especially for the 3D module).

---

## 💻 Installation & Setup

Follow these steps to run the project locally on your machine:

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/your-username/pathfinding-visualizer.git
    cd pathfinding-visualizer
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Start Development Server**
    ```bash
    npm run dev
    ```
    *Open http://localhost:5173 to view it in the browser.*

4.  **Build for Production**
    ```bash
    npm run build
    ```

---

## 🌍 Where is this used?

The concepts visualized here are used in real-world applications every day:

1.  **Google Maps / GPS:** Calculating the shortest route from A to B while accounting for traffic (weights).
2.  **Video Games:** NPCs (Non-Player Characters) finding their way around obstacles to reach the player.
3.  **Robotics:** Autonomous vacuums (Roomba) or warehouse robots mapping a floor plan.
4.  **Network Routing:** Sending data packets across the internet via the most efficient server hops.
5.  **Logistics:** Optimizing delivery routes for FedEx/UPS trucks.

---

## 🔮 Future Roadmap

-   [ ] **Full 3D Mode:** Re-enable the full Three.js visualization (currently a placeholder for build optimization).
-   [ ] **Traffic Simulation:** Add dynamic weights to simulate traffic jams.
-   [ ] **Checkpoints:** Add intermediate stops between Start and End.
-   [ ] **Save & Share:** Generate a unique URL for your custom maze.

---

Made with ❤️ by [CODELY DS]
