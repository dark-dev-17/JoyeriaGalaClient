import type { LoginDataForm } from "./LoginForm";

type ValidationResult = { issues: { message: string; path: (keyof LoginDataForm)[] }[] };

export function LoginFormValidations(login: Partial<LoginDataForm>): ValidationResult {
    let issues: ValidationResult['issues'] = [];
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!login.email) {
        issues = [...issues, { message: 'correo requerido', path: ['email'] }];
    }else if(!emailRegex.test(login.email)) {
        issues = [...issues, { message: 'correo invalido', path: ['email'] }];
    }

    if (!login.password) {
        issues = [...issues, { message: 'contraseña requerido', path: ['password'] }];
    }

    return { issues };
}