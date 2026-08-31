const form = document.getElementById('registrationForm');
const inputs = form.querySelectorAll('input');
const btnSubmit = document.getElementById('submitBtn');

const expressions = {
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&]{8,}$/,
    celular: /^3\d{9}$/,
    telefono: /^\d{10,}$/
};

const validateField = (input) => {
    let isValid = true;
    let message = "";
    const value = input.value;

    switch (input.name) {
        case "nombre":
            if (value.length < 3) {
                isValid = false;
                message = "Mínimo 3 caracteres.";
            }
            break;
        case "email":
            if (!input.validity.valid) {
                isValid = false;
                message = "Ingrese un correo válido.";
            }
            break;
        case "password":
            if (!expressions.password.test(value)) {
                isValid = false;
                message = "Debe tener 8 caracteres, una mayúscula, un número y un carácter especial.";
            }
            break;
        case "confirmPassword":
            const pass = document.getElementById('password').value;
            if (value !== pass) {
                isValid = false;
                message = "Las contraseñas no coinciden.";
            }
            break;
        case "fechaNacimiento":
            const hoy = new Date();
            const cumple = new Date(value);
            let edad = hoy.getFullYear() - cumple.getFullYear();
            if (edad < 18) {
                isValid = false;
                message = "Debes tener al menos 18 años.";
            }
            break;
        case "celular":
            if (!expressions.celular.test(value)) {
                isValid = false;
                message = "Formato de celular colombiano inválido.";
            }
            break;
        case "telefono":
            if (value && !expressions.telefono.test(value)) {
                isValid = false;
                message = "Debe tener al menos 10 dígitos numéricos.";
            }
            break;
        case "terminos":
            if (!input.checked) {
                isValid = false;
                message = "Debes aceptar los términos.";
            }
            break;
    }

    toggleVisuals(input, isValid, message);
    checkFormValidity();
};

const toggleVisuals = (input, isValid, message) => {
    const errorSpan = document.getElementById(`error-${input.id}`);
    if (isValid) {
        input.classList.remove('invalid');
        input.classList.add('valid');
        errorSpan.textContent = "";
    } else {
        input.classList.remove('valid');
        input.classList.add('invalid');
        errorSpan.textContent = message;
    }
};

const checkFormValidity = () => {
    const isFormValid = form.checkValidity() && 
                        document.querySelectorAll('.invalid').length === 0;
    btnSubmit.disabled = !isFormValid;
};

inputs.forEach(input => {
    input.addEventListener('keyup', () => validateField(input));
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('change', () => validateField(input));
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('successMessage').classList.remove('hidden');
    form.reset();
});
