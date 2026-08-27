import express from "express";

const app = express();

const PORT = process.env.PORT || 4000;

app.get("/", (req, res) => {
  res.send("Hello, World! shg dhs");
});


app.get("/hello", (req, res) => {
  res.send("Hello, World!");
});

app.listen(PORT, () => {
  console.log(`running on port ${PORT}`);
});

// import express from "express";
// import csrf from "csurf";
// import cookieParser from "cookie-parser";

// const app = express();
// const PORT = process.env.PORT || 4000;

// // Middleware
// app.use(express.json()); // Parses JSON body
// app.use(cookieParser()); // Parses cookies

// // CSRF Protection Middleware
// const csrfProtection = csrf({ cookie: true });
// app.use(csrfProtection);

// // Serve CSRF Token to Frontend
// app.get("/csrf-token", (req, res) => {
//   res.json({ csrfToken: req.csrfToken() });
// });

// // GET request for testing
// app.get("/", (req, res) => {
//   res.send("Hello, World!");
// });

// // Protected POST request
// app.get("/hello", (req, res) => {
//   res.send("Hello, World! CSRF protected.");
// });

// // Error handling for CSRF failures
// app.use((err, req, res, next) => {
//   if (err.code === "EBADCSRFTOKEN") {
//     return res.status(403).json({ error: "Invalid CSRF token" });
//   }
//   next(err);
// });

// app.listen(PORT, () => {
//   console.log(`Running on port ${PORT}`);
// });
