import express, { Request, Response } from "express";

const app = express();

const PORT = process.env.PORT || 3000;

// Trust the hosting platform's single reverse-proxy hop .
app.set("trust proxy", 3);

app.get("/", (_req: Request, res: Response) => {
  res.send("My IP Detection Service is running!");
});

app.get("/api/ip", (req: Request, res: Response) => {
  let ip = req.ip || req.socket.remoteAddress || "";

  if (ip.startsWith("::ffff:")) {
    ip = ip.substring(7);
  }

  res.json({
    ip,
    source: "my-own-ip-service",
    protocol: req.protocol,
  });
});

app.listen(Number(PORT), "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});