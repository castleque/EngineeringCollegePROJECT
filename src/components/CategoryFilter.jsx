function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="filter">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={category === active ? 'active' : ''}
          aria-pressed={category === active}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter
