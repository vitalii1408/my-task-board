export default function FilterBar({ filter, onChange }) {
    const filters = [
        { value: 'all', label: 'Всі' },
        { value: 'active', label: 'Активні' },
        { value: 'done', label: 'Виконані' },
    ]

    return (
        <div className="filters">
            {filters.map((f) => (
                <button
                    key={f.value}
                    type="button"
                    className={filter === f.value ? 'active' : ''}
                    onClick={() => onChange(f.value)}
                >
                    {f.label}
                </button>
            ))}
        </div>
    )
}