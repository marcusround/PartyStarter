export default class Server {
  constructor(room) {
    this.room = room;
    this.strokes = [];
  }

  onConnect(connection) {
    connection.send(
      JSON.stringify({
        type: "init",
        strokes: this.strokes
      })
    );
  }

  onMessage(message, sender) {
    if (typeof message !== "string") return;

    let data;

    try {
      data = JSON.parse(message);
    } catch {
      return;
    }

    if (data.type !== "draw") return;

    this.strokes.push(data.stroke);

    if (this.strokes.length > 5000) {
      this.strokes.shift();
    }

    this.room.broadcast(message, [sender.id]);
  }
}
