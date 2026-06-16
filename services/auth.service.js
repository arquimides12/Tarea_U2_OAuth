const { OAuth2Client } = require("google-auth-library");

class AuthService {
    constructor() {
        this.client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    }

    async verifyGoogleToken(token) {
        if (!token) {
            const error = new Error("No se recibió el token de Google.");
            error.status = 400;
            throw error;
        }

        const ticket = await this.client.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID
        });

        const payload = ticket.getPayload();

        if (!payload) {
            const error = new Error("No se pudo obtener información del usuario.");
            error.status = 401;
            throw error;
        }

        return {
            googleId: payload.sub,
            name: payload.name,
            email: payload.email,
            picture: payload.picture
        };
    }
}

module.exports = new AuthService();