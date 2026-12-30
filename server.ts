// import express, { Request, Response } from "express";

// const app = express();
// const PORT = 3000;

// app.get("/api/ip", (req: Request, res: Response) => {
//     let ip = req.socket.remoteAddress || "";
//     // Convert IPv4-mapped IPv6 to IPv4
//     // if (ip.startsWith("::ffff:")) {
//     //     ip = ip.replace("::ffff:", "");
//     // }
//     res.json({
//         ip,
//         source: "my-own-ip-service",
//     });
// });

// app.get("/", (_req: Request, res: Response) => {
//     res.send("My IP Detection Service is running!");
// });

// app.listen(PORT, "0.0.0.0", () => {
//     console.log(`Server running on port ${PORT}`);
// });


import express, { Request, Response } from "express";

const app = express();

const PORT = process.env.PORT || 3000;

// Trust the hosting platform's single reverse-proxy hop.
// Verify this matches your hosting setup before production use.
app.set("trust proxy", 1);

app.get("/", (_req: Request, res: Response) => {
  res.send("My IP Detection Service is running!");
});

app.get("/api/ip", (req: Request, res: Response) => {
  let ip = req.ip || req.socket.remoteAddress || "";

  // Normalize IPv4-mapped IPv6 addresses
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