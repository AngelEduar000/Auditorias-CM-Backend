const AUDIT_STATUSES = ['open', 'in_progress', 'closed'];
const USER_ROLES = ['admin', 'auditor', 'user'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
export function isValidAuditStatus(value) {
    return AUDIT_STATUSES.includes(value);
}
export function isValidUserRole(value) {
    return USER_ROLES.includes(value);
}
export function isValidEmail(value) {
    return EMAIL_REGEX.test(value);
}
export function isValidDateString(value) {
    if (!DATE_REGEX.test(value)) {
        return false;
    }
    const date = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}
export function isNonEmptyString(value) {
    return typeof value === 'string' && value.trim().length > 0;
}
export function isNullableString(value) {
    return value === null || typeof value === 'string';
}
