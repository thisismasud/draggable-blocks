export default function Block({
  w,
  h,
  x,
  y,
  onPointerDown,
  id,
  addChild,
  value,
}) {
  return (
    <div
      className="absolute bg-white rounded-sm shadow-md flex flex-col items-center border border-gray-200 select-none"
      style={{
        width: w,
        minHeight: h,
        left: x,
        top: y,
        touchAction: "none",
        cursor: "grab",
        padding: "8px",
      }}
      onPointerDown={(e) => onPointerDown(e, id)}
    >
      <div className="text-xl">{value}</div>
      <button
        className="text-white bg-blue-500 hover:bg-blue-700 rounded-sm w-[90%]"
        onClick={(e) => {
          e.stopPropagation();
          addChild(id);
        }}
      >
        +
      </button>
    </div>
  );
}
