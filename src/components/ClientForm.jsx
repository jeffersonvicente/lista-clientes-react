import { useState } from "react";

function ClientForm({ onAddClient }) {
  const [name, setName] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (name.trim() === "") return;

    onAddClient(name);
    setName("");
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Nome do cliente"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button type="submit" style={{ marginLeft: "10px" }}>
        Adicionar
      </button>
    </form>
  );
}

export default ClientForm;
