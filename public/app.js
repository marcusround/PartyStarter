import PartySocket from "partysocket";

const colorInput = document.getElementById("color-picker");
const sizeInput = document.getElementById("brush-size");
const status = document.getElementById("status");
const canvasRoot = document.getElementById("canvas-root");

const strokes = [];

const socket = new PartySocket({
  host: window.location.host,
  room: "shared-canvas",
  party: "main"
});

socket.addEventListener("open", () => {
  status.textContent = "Connected";
});

socket.addEventListener("close", () => {
  status.textContent = "Disconnected";
});

socket.addEventListener("message", (event) => {
  let data;

  try {
    data = JSON.parse(event.data);
  } catch {
    return;
  }

  if (data.type === "init") {
    strokes.length = 0;
    strokes.push(...data.strokes);
    return;
  }

  if (data.type === "draw") {
    strokes.push(data.stroke);
  }
});

function sendStroke(stroke) {
  strokes.push(stroke);

  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({ type: "draw", stroke }));
  }
}

new p5((p) => {
  function canvasSize() {
    return Math.min(window.innerWidth - 80, 900);
  }

  p.setup = () => {
    const canvas = p.createCanvas(canvasSize(), 540);
    canvas.parent(canvasRoot);
  };

  p.draw = () => {
    p.background(255);

    for (const stroke of strokes) {
      p.stroke(stroke.color);
      p.strokeWeight(stroke.size);
      p.line(stroke.x1, stroke.y1, stroke.x2, stroke.y2);
    }
  };

  p.mouseDragged = () => {
    if (!p.mouseIsPressed) return;
    if (p.mouseX < 0 || p.mouseX > p.width) return;
    if (p.mouseY < 0 || p.mouseY > p.height) return;
    if (p.pmouseX < 0 || p.pmouseX > p.width) return;
    if (p.pmouseY < 0 || p.pmouseY > p.height) return;

    sendStroke({
      x1: p.pmouseX,
      y1: p.pmouseY,
      x2: p.mouseX,
      y2: p.mouseY,
      color: colorInput.value,
      size: Number(sizeInput.value)
    });
  };

  p.windowResized = () => {
    p.resizeCanvas(canvasSize(), 540);
  };
});
