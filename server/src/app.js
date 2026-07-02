const express = require("express");
const cors = require("cors");

const testRoute = require("./routes/testRoute");
const authRoute = require("./routes/authRoute");
const pelangganRoute = require("./routes/pelangganRoute");
const produkRoute = require("./routes/produkRoute");
const paketRoute = require("./routes/paketRoute");
const tagihanRoute = require("./routes/tagihanRoute");
const pembayaranRoute = require("./routes/pembayaranRoute");
const dashboardRoute = require("./routes/dashboardRoute");
const konsumenRoute = require("./routes/konsumenRoute");
const userRoute = require("./routes/userRoute");

const app = express();


// middleware
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoute);
app.use("/api/pelanggan", pelangganRoute);
app.use("/api/produk", produkRoute);
app.use("/api/paket", paketRoute);
app.use("/api/tagihan", tagihanRoute);
app.use("/api/pembayaran", pembayaranRoute);
app.use("/api/dashboard", dashboardRoute);
app.use("/api/konsumen", konsumenRoute);
app.use("/api/user", userRoute);

app.use("/api", testRoute);

app.use("/api", testRoute);

// root
app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "Backend Databayar berjalan",
  });
});

module.exports = app;