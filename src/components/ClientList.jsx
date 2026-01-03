function ClientList({ clients, onRemoveClient }) {
  return (
    <ul>
      {clients.map((client) => (
        <li
          key={client.id}
          style={{ display: "flex", justifyContent: "space-between" }}
        >
          <span>{client.name}</span>
          <button onClick={() => onRemoveClient(client.id)}>
            Remover
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ClientList;
