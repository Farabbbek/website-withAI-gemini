import sys

with open('src/components/sections/hero-section.tsx', 'r') as f:
    content = f.read()

old_block = """    let angleX = 0;
    let angleY = 0;

    function draw() {"""

new_block = """    let angleX = 0;
    let angleY = 0;
    let isDragging = false;
    let previousTouch = { x: 0, y: 0 };
    let velocity = { x: 0, y: 0 };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      previousTouch = { x: e.clientX, y: e.clientY };
      canvas.style.cursor = "grabbing";
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousTouch.x;
      const deltaY = e.clientY - previousTouch.y;
      velocity.x = deltaX * 0.005;
      velocity.y = deltaY * 0.005;
      previousTouch = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = () => {
      isDragging = false;
      canvas.style.cursor = "grab";
    };

    canvas.addEventListener("pointerdown", handlePointerDown as any);
    window.addEventListener("pointermove", handlePointerMove as any);
    window.addEventListener("pointerup", handlePointerUp);
    canvas.style.cursor = "grab";
    canvas.style.touchAction = "none";

    function draw() {"""

old_draw_logic = """      ctx!.clearRect(0, 0, width, height);
      angleX += 0.0015;
      angleY += 0.0025;"""

new_draw_logic = """      ctx!.clearRect(0, 0, width, height);
      
      if (isDragging) {
        angleX += velocity.y;
        angleY += velocity.x;
        velocity.x *= 0.8;
        velocity.y *= 0.8;
      } else {
        angleX += 0.0015 + velocity.y;
        angleY += 0.0025 + velocity.x;
        velocity.x *= 0.95;
        velocity.y *= 0.95;
      }"""

old_return = """    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };"""

new_return = """    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener("pointerdown", handlePointerDown as any);
      window.removeEventListener("pointermove", handlePointerMove as any);
      window.removeEventListener("pointerup", handlePointerUp);
    };"""

content = content.replace(old_block, new_block).replace(old_draw_logic, new_draw_logic).replace(old_return, new_return)

with open('src/components/sections/hero-section.tsx', 'w') as f:
    f.write(content)

print("Patch applied successfully.")
