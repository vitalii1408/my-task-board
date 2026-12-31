export const MONTHS = [
    `Січень`,
    `Лютий`,
    `Березень`,
    `Квітень`,
    `Травень`,
    `Червень`,
    `Липень`,
    `Серпень`,
    `Вересень`,
    `Жовтень`,
    `Листопад`,
    `Грудень`,
];

const pad = (n) => String(n).padStart(2, '0')

//Дата у форматі YYYY-MM-DD з об'єкта Data
export function toKey(date) {
    return `${date.getFullYear()}-${pad(date.getMonth() +1)}-${pad(date.getDate())}`
}
//'2027-01-04' -> '04.01'
export function formatShort(key) {
    const [, month, day] = key.split('-')
    return `${day}.${month}`
}

//Текст ярлика для завдання: '04.01 – 08.01', або '04.01', або ''
export function labelText(task) {
    if (!task.from) return ''
    if (!task.to || task.to === task.from) return formatShort(task.from)
    return `${formatShort(task.from)} - ${formatShort(task.to)}`
}