import type { NewCartDataForm } from "./NewCartForm";

type ValidationResult = { issues: { message: string; path: (keyof NewCartDataForm)[] }[] };

export function NewCartFormValidations(newCart: Partial<NewCartDataForm>): ValidationResult {
    let issues: ValidationResult['issues'] = [];
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // if (!newCart.email) {
    //     issues = [...issues, { message: 'correo requerido', path: ['email'] }];
    // }else if(!emailRegex.test(newCart.email)) {
    //     issues = [...issues, { message: 'correo invalido', path: ['email'] }];
    // }

    // if (!newCart.password) {
    //     issues = [...issues, { message: 'contraseña requerido', path: ['password'] }];
    // }

    return { issues };
}