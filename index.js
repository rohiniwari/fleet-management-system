
const express = require("express");
require("dotenv").config();
const app = express();

app.use(express.json());
app.use(require("./middlewares/logger"));

app.use("/users", require("./routes/user.routes"));
app.use("/vehicles", require("./routes/vehicle.routes"));
app.use("/trips", require("./routes/trip.routes"));
app.use("/analytics", require("./routes/analytics.routes"));

app.use(require("./middlewares/notFound"));

app.listen(process.env.PORT || 3001, '0.0.0.0', () => console.log(`Server running on port ${process.env.PORT || 3001}`));
