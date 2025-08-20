document.addEventListener('DOMContentLoaded', () => {

    const emailLoginForm = document.getElementById('email-login-form');
    emailLoginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Aquí envías los datos al backend para el login tradicional
        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            if (response.ok) {
                const data = await response.json();
                console.log('Inicio de sesión con email exitoso:', data);
                alert('¡Login exitoso!');
            } else {
                const error = await response.json();
                console.error('Error al iniciar sesión:', error);
                alert('Credenciales incorrectas. Intenta de nuevo.');
            }
        } catch (error) {
            console.error('Error de red:', error);
            alert('No se pudo conectar al servidor. Intenta más tarde.');
        }
    });


    // Inicializa y renderiza el botón de Google
    window.onload = function () {
        google.accounts.id.initialize({
            client_id: 'TU_ID_DE_CLIENTE_DE_GOOGLE',
            callback: handleGoogleLogin
        });
        
        google.accounts.id.renderButton(
            document.getElementById("google-signin-btn"),
            { type: "standard", theme: "outline", size: "large", text: "continue_with" }
        );
    };

    async function handleGoogleLogin(response) {
        const idToken = response.credential;

        // Aquí envías el token de Google al backend para su validación
        try {
            const backendResponse = await fetch('/api/google-login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ idToken })
            });

            if (backendResponse.ok) {
                const data = await backendResponse.json();
                console.log('Inicio de sesión con Google exitoso:', data);
                alert('¡Login con Google exitoso!');
            } else {
                const error = await backendResponse.json();
                console.error('Error al iniciar sesión con Google:', error);
                alert('No se pudo procesar tu login con Google. Intenta de nuevo.');
            }
        } catch (error) {
            console.error('Error de red:', error);
            alert('Error de conexión. Intenta más tarde.');
        }
    }
});