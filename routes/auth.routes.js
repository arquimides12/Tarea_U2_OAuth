const express = require("express");
const router = express.Router();

const authService = require("../services/auth.service");
const logger = require("../config/logger");

router.post("/google", async (req, res, next) => {
    try {
        const { credential } = req.body;

        logger.info("Intento de inicio de sesión con Google.");

        const user = await authService.verifyGoogleToken(credential);

        req.session.user = user;

        logger.info(`Login exitoso: ${user.email}`);

        res.json({
            success: true,
            message: "Login correcto.",
            user
        });
    } catch (error) {
        logger.warn(`Error durante login con Google: ${error.message}`);
        next(error);
    }
});

router.post("/logout", (req, res) => {
    const email = req.session.user
        ? req.session.user.email
        : "usuario no identificado";

    req.session.destroy(() => {
        logger.info(`Cierre de sesión: ${email}`);
        res.json({
            success: true,
            message: "Sesión cerrada correctamente."
        });
    });
});

module.exports = router;