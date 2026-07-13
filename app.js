require("dotenv").config();
const express = require("express");
const app = express();
const helmet = require("helmet");
const cors = require("cors");
const contactRoute = require("./Routes/route");
const globalErrorHandler = require("./Middleware/errorHandling");
const createAppError = require("./utils/appError");
app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/v1/api", contactRoute);
app.all(/(.*)/, (req, res, next) => {
  next(createAppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

app.use(globalErrorHandler);

app.listen(process.env.PORT, (error) => {
    console.log("Server is running on port " + process.env.PORT);
})