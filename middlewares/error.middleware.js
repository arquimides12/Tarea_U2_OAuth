const logger = require("../config/logger");

function errorHandler(err, req, res, next) {
    logger.error(`Error capturado: ${err.message}`);

    const status = err.status || 500;

    res.status(status).send(`
        <h1>Error del sistema</h1>
        <p>${err.message || "Ocurrió un error inesperado."}</p>
        <a href="/login">Volver al login</a>
    `);
}

module.exports = errorHandler;