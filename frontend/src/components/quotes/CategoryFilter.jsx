const CategoryFilter = ({ setCategory }) => {
  return (
    <select
      className="category-select"
      onChange={e => setCategory(e.target.value)}
    >
      <option value="">All</option>
      <option value="sad">Sad</option>
      <option value="romantic">Romantic</option>
      <option value="comedy">Comedy</option>
      <option value="health">Health</option>
    </select>
  );
};

export default CategoryFilter;
