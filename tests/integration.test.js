const request = require("supertest");
const { io: Client } = require("socket.io-client");
const app = require("../app");
const { server, io } = require("../server");

describe("API & Socket.IO Integration Tests", () => {
  let port;

  beforeAll((done) => {
    server.listen(0, () => {
      port = server.address().port;
      done();
    });
  });

  afterAll((done) => {
    io.close();
    server.close(done);
  });

  test("GET / Эх хуудас 200 буцаана", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("University API is running");
  });

  test("GET /courses Token-гүй үед 401 буцаана", async () => {
    const res = await request(app).get("/courses");
    expect(res.statusCode).toBe(401);
  });

  test("POST /ai/ask Хоосон асуултад 400 буцаана", async () => {
    const res = await request(app).post("/ai/ask").send({ question: "" });
    expect(res.statusCode).toBe(400);
  });

  test("Socket.IO: joinCourse өрөөнд зөвхөн тухайн хичээлийн мэдэгдэл очно", (done) => {
    const client1 = new Client(`http://localhost:${port}`);
    const client2 = new Client(`http://localhost:${port}`);
    let receivedByWrongRoom = false;

    client2.on("courseUpdated", () => {
      receivedByWrongRoom = true;
    });

    client1.on("connect", () => {
      client1.emit("joinCourse", "1");
      client2.emit("joinCourse", "2");

      setTimeout(() => {
        io.to("course-1").emit("courseUpdated", { courseId: 1, title: "Web Systems" });
      }, 100);
    });

    client1.on("courseUpdated", (data) => {
      expect(data.courseId).toBe(1);
      setTimeout(() => {
        expect(receivedByWrongRoom).toBe(false);
        client1.disconnect();
        client2.disconnect();
        done();
      }, 100);
    });
  });
});