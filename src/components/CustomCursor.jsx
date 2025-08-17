import { useEffect, useRef, useState } from "react";
import { motion, useSpring } from "framer-motion";

const CustomCursor = () => {
  const [hovering, setHovering] = useState(false);
  const mouse = useRef({ x: 0, y: 0 });

  const springX = useSpring(0, { stiffness: 500, damping: 30 });
  const springY = useSpring(0, { stiffness: 500, damping: 30 });

  useEffect(() => {
    const move = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      springX.set(e.clientX - 16); 
      springY.set(e.clientY - 16);
    };

    const addHover = () => setHovering(true);
    const removeHover = () => setHovering(false);

    window.addEventListener("mousemove", move);

    const hoverables = document.querySelectorAll("a, button, [data-cursor='hover']");
    hoverables.forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      hoverables.forEach((el) => {
        el.removeEventListener("mouseenter", addHover);
        el.removeEventListener("mouseleave", removeHover);
      });
    };
  }, [springX, springY]);

  return (
    <motion.img
      src={hovering ? "/pointer.png" : "/cursor.png"}
      alt="custom cursor"
      className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block"
      style={{
        width: "32px",
        height: "32px",
        translateX: springX,
        translateY: springY,
      }}
    />
  );
};

export default CustomCursor;
