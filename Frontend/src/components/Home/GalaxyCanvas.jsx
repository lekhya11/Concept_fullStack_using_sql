import { useEffect, useRef } from "react";

const GalaxyCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let mouse = { x: null, y: null };

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.x;
      mouse.y = e.y;
    });

    class Star {
      constructor(radius, speed, size, color) {
        this.radius = radius;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = speed;
        this.size = size;
        this.color = color;
      }

      draw() {
        const x = canvas.width / 2 + Math.cos(this.angle) * this.radius;
        const y = canvas.height / 2 + Math.sin(this.angle) * this.radius;

        ctx.beginPath();
        ctx.arc(x, y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.fill();

        // Hover interaction
        if (mouse.x && mouse.y) {
          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 80) {
            this.angle -= this.speed * 3; // reverse direction
            this.radius += 1.5; // move outward
          }
        }
      }

      update() {
        this.angle += this.speed;
        this.draw();
      }
    }

    const stars = [];
    const colors = ["#ff003c", "cyan", "white", "violet"];

    for (let i = 0; i < 200; i++) {
      stars.push(
        new Star(
          Math.random() * 500 + 50,
          Math.random() * 0.002 + 0.0005,
          Math.random() * 2 + 1,
          colors[Math.floor(Math.random() * colors.length)]
        )
      );
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((star) => star.update());
      requestAnimationFrame(animate);
    };

    animate();

    window.addEventListener("resize", () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 0,
      }}
    />
  );
};

export default GalaxyCanvas;
