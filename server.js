require("dotenv").config();

const express = require("express");
const session = require("express-session");
const path = require("path");

const logger = require("./config/logger");
const authRoutes = require("./routes/auth.routes");
const viewRoutes = require("./routes/view.routes");
const errorHandler = require("./middlewares/error.middleware");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: false
        }
    })
);

app.use("/public", express.static(path.join(__dirname, "public")));

app.use("/", viewRoutes);
app.use("/auth", authRoutes);

app.use((req, res, next) => {
    const error = new Error("Ruta no encontrada.");
    error.status = 404;
    next(error);
});

app.use(errorHandler);

app.listen(PORT, () => {
    logger.info(`Servidor ejecutándose en http://localhost:${PORT}`);
});