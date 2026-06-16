async function handleCredentialResponse(response) {
    const mensaje = document.getElementById("mensaje");

    try {
        mensaje.textContent = "Validando credenciales con el servidor...";

        const resultado = await fetch("/auth/google", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                credential: response.credential
            })
        });

        const data = await resultado.json();

        if (!resultado.ok) {
            throw new Error(data.message || "No se pudo iniciar sesión.");
        }

        mensaje.textContent = "Login correcto. Redirigiendo...";
        window.location.href = "/dashboard";
    } catch (error) {
        mensaje.textContent = "Error: " + error.message;
        console.error("Error en login:", error);
    }
}