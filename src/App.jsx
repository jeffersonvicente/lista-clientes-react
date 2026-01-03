import { useState } from "react";
import ClientList from "./components/ClientList";
import ClientForm from "./components/ClientForm";
import ClientFilter from "./components/ClientFilter";
import "./App.css";

function App() {
  const [clients, setClients] = useState([
    { id: 1, name: "Hospital São Lucas" },
    { id: 2, name: "Clínica Vida" },
    { id: 3, name: "Laboratório Central" },
  ]);

  const [filter, setFilter] = useState("");

  function addClient(name) {
    setClients([...clients, { id: Date.now(), name }]);
  }

  const filteredClients = clients.filter((client) =>
    client.name.toLowerCase().includes(filter.toLowerCase())
  );

  function removeClient(id) {
  setClients(clients.filter((client) => client.id !== id));
  }

  return (
    <div className="app">
      <h1>Lista de Clientes</h1>

      <ClientForm onAddClient={addClient} />
      <ClientFilter filter={filter} onFilterChange={setFilter} />
      <ClientList 
        clients={filteredClients}
        onRemoveClient={removeClient}
      />
    </div>
  );
}

export default App;
