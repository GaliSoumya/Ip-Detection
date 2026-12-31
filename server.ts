import express, { Request, Response } from "express";

const app = express();

const PORT = process.env.PORT || 3000;

// Trust the hosting platform's single reverse-proxy hop .
app.set("trust proxy", 1);

app.get("/", (_req: Request, res: Response) => {
  res.send("My IP Detection Service is running!");
});

app.get("/api/debug-ip", (req: Request, res: Response) => {
  res.json({
    expressIp: req.ip,
    socketIp: req.socket.remoteAddress,
    forwardedFor: req.headers["x-forwarded-for"],
    realIp: req.headers["x-real-ip"],
    forwardedHost: req.headers["x-forwarded-host"],
    protocol: req.protocol,
    hostname: req.hostname
  });
});

app.listen(Number(PORT), "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});