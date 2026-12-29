// Solo revisa el formato; no consulta SUNAT
export const rucPattern = '(10|15|17|20)[0-9]{9}';
export const rucHelp = 'El RUC tiene 11 dígitos y empieza con 10, 15, 17 o 20.';
export const isValidRuc = (value: string) => new RegExp(`^${rucPattern}$`).test(value);
