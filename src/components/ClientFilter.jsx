function ClientFilter({ filter, onFilterChange }) {
  return (
    <input
      type="text"
      placeholder="Buscar cliente..."
      value={filter}
      onChange={(e) => onFilterChange(e.target.value)}
      style={{ marginBottom: "15px", width: "100%", padding: "8px" }}
    />
  );
}

export default ClientFilter;
