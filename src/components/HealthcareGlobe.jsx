
import { useEffect, useRef } from "react";
import "../styles/HealthcareGlobe.css";

const land = [
  [[-17,15],[-17,28],[-6,36],[10,37],[32,31],[43,12],[51,11],[40,-5],[35,-24],[20,-35],[12,-17],[9,4],[-8,4]],
  [[-10,36],[-9,44],[-1,46],[-5,50],[8,54],[5,62],[25,71],[60,69],[105,77],[180,68],[160,60],[140,54],[130,42],[122,39],[121,30],[108,21],[105,9],[100,13],[104,1],[98,8],[94,17],[90,22],[87,21],[80,15],[77,8],[73,17],[67,25],[57,25],[52,24],[59,22],[52,17],[43,13],[35,28],[36,36],[27,37],[22,37],[13,45],[8,44],[0,39]],
  [[114,-22],[122,-18],[131,-12],[142,-11],[153,-27],[146,-39],[131,-32],[115,-34]],
  [[-6,50],[2,52],[-3,59],[-10,52]],
  [[44,-25],[50,-15],[48,-13],[43,-22]],
  [[95,5],[106,-6],[104,-2]],
  [[109,1],[117,7],[118,-3],[110,-3]],
  [[132,-1],[150,-10],[140,-8]]
];

const inside = (x, y, polygon) =>
  polygon.reduce((c, [a, b], i) => {
    const [d, e] = polygon[(i + polygon.length - 1) % polygon.length];
    return (b > y) !== (e > y) && x < ((d-a)*(y-b))/(e-b)+a ? !c : c;
  }, false);

const R = Math.PI / 180;
const radius = 396;
const tilt = 18 * R;

const vec = ([lo, la]) => [
  Math.cos(la * R) * Math.sin(lo * R),
  Math.sin(la * R),
  Math.cos(la * R) * Math.cos(lo * R)
];

export default function HealthcareGlobe() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dots = [];

    for (let la = -56; la <= 76; la += 2.6) {
      const step = 2.6 / Math.cos(la * R);

      for (let lo = -180; lo < 180; lo += step) {
        if (land.some(p => inside(lo, la, p))) {
          dots.push(vec([lo, la]));
        }
      }
    }

    const india = vec([78, 22]);

    const routes = [
      [55,25], [37,-1], [69,41],
      [8,9], [38,56], [115,-30]
    ].map(from => {
      const a = vec(from);
      const angle = Math.acos(
        Math.max(-1, Math.min(1, a.reduce((t,v,i) => t + v * india[i], 0)))
      );

      return Array.from({ length: 61 }, (_, i) => {
        const t = i / 60;
        const h = 1 + Math.sin(Math.PI * t) * angle * 0.14;

        return a.map((v,k) =>
          (
            Math.sin((1-t)*angle)*v +
            Math.sin(t*angle)*india[k]
          ) / Math.sin(angle) * h
        );
      });
    });

    const dot = (px, py, size, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(px, py, size, 0, Math.PI * 2);
      ctx.fill();
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let animation;
    let startTime = null;

    function draw(ms) {
      if (startTime === null) startTime = ms;

      const t = reducedMotion.matches ? 0 : (ms - startTime) / 1000;
      const view = 70 + Math.sin(t * 0.25) * 28;

      function project([X,Y,Z]) {
        const a = view * R;
        const px = X * Math.cos(a) - Z * Math.sin(a);
        const z = X * Math.sin(a) + Z * Math.cos(a);

        return [
          400 + px * radius,
          400 - (Y * Math.cos(tilt) - z * Math.sin(tilt)) * radius,
          Y * Math.sin(tilt) + z * Math.cos(tilt)
        ];
      }

      ctx.clearRect(0, 0, 800, 800);

      const gradient = ctx.createRadialGradient(
        280, 250, 20, 400, 400, radius
      );

     gradient.addColorStop(0, "#398f7d");
gradient.addColorStop(0.45, "#176052");
gradient.addColorStop(1, "#092f2a");
      dot(400, 400, radius, gradient);

      ctx.save();
      ctx.beginPath();
      ctx.arc(400, 400, radius, 0, Math.PI * 2);
      ctx.clip();

      dots.forEach(v => {
        const [px, py, z] = project(v);
        if (z > 0) {
          dot(px, py, 3.4, `rgba(191,233,223,${0.25 + z * 0.7})`);
        }
      });

      routes.forEach((points, n) => {
        const projected = points.map(project);

        ctx.strokeStyle = "rgba(255,190,170,.75)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();

        let drawing = false;

        projected.forEach(([px, py, z]) => {
          if (z > 0) {
            if (!drawing) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
            drawing = true;
          } else {
            drawing = false;
          }
        });

        ctx.stroke();

        const first = projected[0];

        if (first[2] > 0) {
          dot(first[0], first[1], 6, "#fff");
        }

        const index = Math.floor(((t * 0.25 + n / 6) % 1) * 60);
        const traveller = projected[index];

        if (!reducedMotion.matches && traveller[2] > 0) {
          dot(traveller[0], traveller[1], 13, "rgba(238,108,91,.35)");
          dot(traveller[0], traveller[1], 6, "#ff8a75");
        }
      });

      const [ix, iy, iz] = project(india);

      if (iz > 0) {
        const pulse = (t * 0.6) % 1;

        dot(ix, iy, 16 + pulse * 40,
          `rgba(238,108,91,${0.45 * (1-pulse)})`);

        dot(ix, iy, 17, "#fff");
        dot(ix, iy, 11, "#ee6c5b");

        ctx.font = "700 30px 'DM Sans', sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "#fff";
        ctx.fillText("India", ix, iy + 58);
      }

      ctx.restore();

      if (!reducedMotion.matches) {
        animation = requestAnimationFrame(draw);
      }
    }

    function start() {
      cancelAnimationFrame(animation);
      startTime = null;
      animation = requestAnimationFrame(draw);
    }

    start();

    reducedMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(animation);
      reducedMotion.removeEventListener("change", start);
    };
  }, []);

  return (
    <div className="globe-visual">

      <div className="globe-sphere">
        <canvas
          ref={canvasRef}
          width="800"
          height="800"
          className="healthcare-globe-canvas"
          role="img"
          aria-label="Animated globe showing international travel routes to India"
        />
      </div>

      <div className="globe-card visa-card">
        <div className="card-icon yellow">
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="4" y="3" width="16" height="18" rx="3"/>
            <path d="M8 8H16M8 12H16M8 16H13"/>
          </svg>
        </div>
        <div className="globe-card-text">
          <strong>e-Visa guidance</strong>
          <span>Documents explained</span>
        </div>
      </div>

      <div className="globe-card pickup-card">
        <div className="card-icon mint">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M3 13L21 13L18 18H6L3 13Z"/>
            <path d="M7 13L10 6H14L17 13"/>
            <circle cx="8" cy="19" r="1"/>
            <circle cx="16" cy="19" r="1"/>
          </svg>
        </div>
        <div className="globe-card-text">
          <strong>Airport pickup</strong>
          <span>Planned around your flight</span>
        </div>
      </div>

      <div className="globe-card appointment-card">
        <div className="card-icon pink">
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="16" rx="3"/>
            <path d="M8 3V7M16 3V7M3 10H21M8 14H11M8 17H14"/>
          </svg>
        </div>
        <div className="globe-card-text">
          <strong>Appointments</strong>
          <span>Coordinated before travel</span>
        </div>
      </div>

    </div>
  );
}
