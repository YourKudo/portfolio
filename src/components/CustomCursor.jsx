import { useEffect, useState } from "react";

function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    const updateEnabled = () => {
      setEnabled(mediaQuery.matches);
    };

    updateEnabled();
    mediaQuery.addEventListener("change", updateEnabled);

    return () => {
      mediaQuery.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const updateHoverState = (target) => {
      const interactiveTarget = target?.closest(
        'a, button, input, textarea, select, [role="button"], [data-cursor="hover"]'
      );
      setIsHovering(Boolean(interactiveTarget));
    };

    const handleMouseMove = (event) => {
      setVisible(true);
      setPosition({ x: event.clientX, y: event.clientY });
      updateHoverState(event.target);
    };

    const handleWindowLeave = (event) => {
      if (event.relatedTarget) {
        return;
      }

      setVisible(false);
      setIsHovering(false);
    };

    const handleMouseOver = (event) => {
      updateHoverState(event.target);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mouseout", handleWindowLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleWindowLeave);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <div
        className={`pointer-events-none fixed left-0 top-0 z-[100] hidden rounded-full border border-white/22 bg-white/6 backdrop-blur-sm transition-[width,height,opacity,transform,background-color,border-color] duration-300 ease-out md:block ${
          visible ? "opacity-100" : "opacity-0"
        } ${isHovering ? "h-14 w-14" : "h-8 w-8"}`}
        style={{
          transform: `translate(${position.x}px, ${position.y}px) translate(-50%, -50%)`,
          borderColor: isHovering ? "rgba(103, 232, 249, 0.45)" : "rgba(255,255,255,0.2)",
          backgroundColor: isHovering ? "rgba(103, 232, 249, 0.08)" : "rgba(255,255,255,0.04)",
        }}
      />
      <div
        className={`pointer-events-none fixed left-0 top-0 z-[101] hidden rounded-full bg-cyan-300 transition-[opacity,transform,width,height] duration-200 ease-out md:block ${
          visible ? "opacity-100" : "opacity-0"
        } ${isHovering ? "h-2.5 w-2.5" : "h-1.5 w-1.5"}`}
        style={{
          transform: `translate(${position.x}px, ${position.y}px) translate(-50%, -50%)`,
        }}
      />
    </>
  );
}

export default CustomCursor;
