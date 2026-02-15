import { useEffect, useRef, useState } from "react";
import Block from "./components/Block";
import { uidgenerator } from "./utils/utilities";

const BLOCK_W = 120;
const BLOCK_H = 64;
const RANDOM_PADDING = 40;

//get random position,
function randomPosition(containerWidth, containerHeight) {
  const x = Math.max(
    RANDOM_PADDING,
    Math.random() * Math.max(0, containerWidth - BLOCK_W - RANDOM_PADDING)
  );

  const y = Math.max(
    RANDOM_PADDING,
    Math.random() * Math.max(0, containerHeight - BLOCK_H - RANDOM_PADDING)
  );

  return { x, y };
}

export default function App() {
  const [blocks, setBlocks] = useState([]);
  const containerRef = useRef(null);
  const dragState = useRef({ draggingId: null, offsetX: 0, offsetY: 0 });

  useEffect(() => {
    const containerElement = containerRef.current;
    if (!containerElement) return;
    const rect = containerElement.getBoundingClientRect();
    setBlocks([
      {
        id: uidgenerator(),
        parentId: null,
        value: 0,
        ...randomPosition(rect.width, rect.height),
      },
    ]);
  }, []);

  //find container dimenstions
  const getBounds = () => {
    const rect = containerRef.current.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    return { w, h };
  };

  //add child
  const addChild = (parentId) => {
    const { w, h } = getBounds();
    const position = randomPosition(w, h);
    const nextValue = blocks[blocks.length - 1].value + 1;
    setBlocks((prev) => [
      ...prev,
      { id: uidgenerator(), parentId, value: nextValue, ...position },
    ]);
  };

  //on pointer down (dragging start)
  const onPointerDown = (e, id) => {
    e.stopPropagation();
    const pointerX = e.clientX;
    const pointerY = e.clientY;
    dragState.current.draggingId = id;
    dragState.current.offsetX = pointerX;
    dragState.current.offsetY = pointerY;
    const block = blocks.find((b) => b.id === id);
    if (!block) return;
    dragState.current.offsetX = pointerX - block.x;
    dragState.current.offsetY = pointerY - block.y;

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  //on pointer move (dragging)
  const onPointerMove = (e) => {
    const id = dragState.current.draggingId;
    e.preventDefault();
    const pointerX = e.clientX;
    const pointerY = e.clientY;
    const newX = pointerX - dragState.current.offsetX;
    const newY = pointerY - dragState.current.offsetY;
    const { w, h } = getBounds();
    //clamp inside container
    const clampedX = Math.max(0, Math.min(newX, w - BLOCK_W));
    const clampedY = Math.max(0, Math.min(newY, h - BLOCK_H));

    setBlocks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, x: clampedX, y: clampedY } : b))
    );
  };

  //on pointer up (dragging end)
  const onPointerUp = () => {
    dragState.current.draggingId = null;
    window.removeEventListener("pointermove", onPointerMove);
  };
  // compute positions for SVG lines
  const getCenter = (b) => ({ cx: b.x + BLOCK_W / 2, cy: b.y + BLOCK_H / 2 });

  console.log("rendered..");

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-start lg:p-7 p-5 flex-col">
      <h1 className="text-2xl font-semibold mb-4">Draggable Blocks</h1>

      <div className="border rounded-lg bg-white shadow-sm overflow-hidden w-full">
        <div className="flex gap-4 p-4 border-b bg-gray-50">
          <div className="text-sm text-gray-600">
            Click <span className="font-medium">+</span> to create children.
          </div>
        </div>
        {/* container for blocks */}
        <div className="relative min-h-[600px]" ref={containerRef}>
          {/* svg */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {blocks.map((child) => {
              if (!child.parentId) return null;
              const parent = blocks.find((b) => b.id === child.parentId);
              if (!parent) return null;
              const p = getCenter(parent);
              const c = getCenter(child);

              const midX = p.cx;
              const midY = c.cy;

              const path = `M ${p.cx} ${p.cy} L ${midX} ${midY} L ${c.cx} ${c.cy}`;

              return (
                <path
                  key={`${parent.id}-${child.id}`}
                  d={path}
                  stroke="#3b82f6"
                  strokeWidth={1.5}
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                  opacity={0.9}
                />
              );
            })}
          </svg>

          {/* blocks */}
          {blocks.map((block) => (
            <Block
              id={block.id}
              key={block.id}
              w={BLOCK_W}
              h={BLOCK_H}
              x={block.x}
              y={block.y}
              onPointerDown={onPointerDown}
              addChild={addChild}
              value={block.value}
            />
          ))}
        </div>
      </div>
      <div className="mt-6 text-sm text-gray-500">
        <strong>Notes:</strong> Blocks are draggable using mouse (press and
        drag). Dashed lines are rendered as SVG lines and update during
        dragging.
      </div>
    </div>
  );
}
