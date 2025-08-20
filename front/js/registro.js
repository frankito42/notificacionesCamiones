document.addEventListener('DOMContentLoaded', () => {
    const step1Panel = document.getElementById('step-1');
    const step2Panel = document.getElementById('step-2');
    const manualRegisterForm = document.getElementById('manual-register-form');
    const additionalInfoForm = document.getElementById('additional-info-form');

    // Inicializa el registro con Google
    window.onload = function () {
        google.accounts.id.initialize({
            client_id: 'TU_ID_DE_CLIENTE_DE_GOOGLE',
            callback: handleGoogleRegister
        });
        
        google.accounts.id.renderButton(
            document.getElementById("google-signin-btn"),
            { type: "standard", theme: "outline", size: "large", text: "continue_with" }
        );
    };

    // Maneja el registro manual
    manualRegisterForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const dni = document.getElementById('dni').value;
        const phone = document.getElementById('phone').value;

        try {
            // Envía todos los datos al backend para el registro completo
            const response = await fetch('/api/manual-register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, dni, phone })
            });

            if (response.ok) {
                console.log('Registro manual exitoso.');
                alert('¡Registro exitoso! Ya puedes iniciar sesión.');
                // Redirigir al usuario al login
                // window.location.href = '/login';
            } else {
                const error = await response.json();
                console.error('Error en el registro manual:', error);
                alert('Hubo un error al registrarte. Intenta de nuevo.');
            }
        } catch (error) {
            console.error('Error de red:', error);
            alert('Error de conexión. Intenta más tarde.');
        }
    });

    // Maneja el registro con Google (Paso 1)
    async function handleGoogleRegister(response) {
        const idToken = response.credential;

        try {
            // Envía el token de Google al backend para verificar
            const backendResponse = await fetch('/api/google-register-step1', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ idToken })
            });

            if (backendResponse.ok) {
                const data = await backendResponse.json();
                console.log('Autenticación con Google exitosa.');
                
                // Si el backend confirma, pasamos al segundo paso para pedir DNI y teléfono
                if (data.success) {
                    showStep2();
                }
            } else {
                const error = await backendResponse.json();
                console.error('Error en el registro con Google:', error);
                alert('No se pudo procesar tu registro. Intenta de nuevo.');
            }
        } catch (error) {
            console.error('Error de red:', error);
            alert('Error de conexión. Intenta más tarde.');
        }
    }

    // Maneja el envío del formulario adicional (Paso 2)
    additionalInfoForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const dni = document.getElementById('google-dni').value;
        const phone = document.getElementById('google-phone').value;

        try {
            // Envía los datos adicionales al backend para completar el registro
            const backendResponse = await fetch('/api/complete-google-registration', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ dni, phone })
            });

            if (backendResponse.ok) {
                console.log('Registro con Google completado exitosamente.');
                alert('¡Registro exitoso! Ya puedes iniciar sesión.');
                // Redirigir al usuario a su perfil
                // window.location.href = '/profile';
            } else {
                const error = await backendResponse.json();
                console.error('Error al completar el registro:', error);
                alert('Hubo un error al guardar tus datos. Intenta de nuevo.');
            }
        } catch (error) {
            console.error('Error de red:', error);
            alert('Error de conexión. Intenta más tarde.');
        }
    });

    // Función para mostrar el paso 2
    function showStep2() {
        step1Panel.classList.remove('active');
        step2Panel.classList.add('active');
    }
});