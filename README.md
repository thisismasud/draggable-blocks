# 🧱 Draggable Blocks — Parent & Child Tree Structure

A simple interactive React app that lets you create, drag, and connect blocks visually — inspired by flowchart editors and node-based UIs.

Each block can have children, and all blocks stay connected with dynamic dashed lines that automatically update as you drag them around.

---

## 🚀 Features

✅ Randomly positioned root block when the page loads
✅ Each block has a **“+” button** to add a child at a random position
✅ **Draggable blocks** — move them freely inside the container
✅ **Dynamic connectors** — dashed lines between parent and child that move in real-time
✅ Prevents dragging blocks outside the container
✅ Simple, dependency-free logic (only React & Tailwind CSS)

---

## 🧠 How It Works

- Every block has:
  - `id`, `parentId`, `x`, `y`, and `label`
- When you click `+`, a new block is created with:
  - `parentId = id` of the clicked block
  - A random position within the container
- A dashed **SVG `<line>`** connects each child’s center to its parent’s center
- `onPointerDown`, `onPointerMove`, and `onPointerUp` are used to handle smooth dragging
- All position updates re-render the SVG lines instantly

---

## 🧰 Tech Stack

- **React 18+**
- **Tailwind CSS**
- No external drag libraries — built with pure pointer events
- Optional: React hooks (`useState`, `useRef`, `useEffect`, `useCallback`)

---

## 🧪 Getting Started

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/draggable-blocks.git
cd draggable-blocks
