const express = require("express");
const path = require("path");
const router = express.Router();

const { requireLogin } = require("../middlewares/auth.middleware");
const logger = require("../config/logger");

router.get("/", (req, res) => {
    res.redirect("/login");
});

router.get("/login", (req, res) => {
    if (req.session.user) {
        return res.redirect("/dashboard");
    }

    res.sendFile(path.join(__dirname, "../views/login.html"));
});

router.get("/dashboard", requireLogin, (req, res) => {
    logger.info(`Acceso a dashboard: ${req.session.user.email}`);
    res.sendFile(path.join(__dirname, "../views/dashboard.html"));
});

router.get("/api/session", requireLogin, (req, res) => {
    res.json({
        success: true,
        user: req.session.user
    });
});

module.exports = router;