import { useMemo } from 'react';

interface CurrencyFormatterOptions extends Intl.NumberFormatOptions {
    locale?: string;
    currency: string;
}

export const useCurrencyFormatter = (options: CurrencyFormatterOptions) => {
    const { locale = 'en-US', currency, ...numberFormatOptions } = options;

    const formatter = useMemo(() => {
        return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency,
            ...numberFormatOptions,
        });
    }, [locale, currency, numberFormatOptions]);

    const formatCurrency = (value: number) => {
        return formatter.format(value);
    };

    return formatCurrency;
};