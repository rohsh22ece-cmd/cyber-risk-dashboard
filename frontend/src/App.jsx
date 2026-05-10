import { useEffect, useState } from "react";
import API from "./services/api";
import "./App.css";

function App() {

  const [risks, setRisks] = useState([]);

  const [formData, setFormData] = useState({
    assetName: "",
    riskLevel: "",
    description: "",
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchRisks();
  }, []);

  const fetchRisks = async () => {
    const response = await API.get("/risks");
    setRisks(response.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/risks", formData);

    setFormData({
      assetName: "",
      riskLevel: "",
      description: "",
    });

    fetchRisks();

    alert("Risk Added Successfully!");
  };

  const deleteRisk = async (id) => {
    await API.delete(`/risks/${id}`);
    fetchRisks();

    alert("Risk Deleted!");
  };

  const filteredRisks = risks.filter((risk) =>
    risk.assetName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      <h1>Cyber Risk Dashboard</h1>

      <p className="subtitle">
        Monitor and manage cyber security risks
      </p>

      <div className="top-bar">

        <div className="counter">
          Total Risks: {filteredRisks.length}
        </div>

        <input
          type="text"
          placeholder="Search Asset..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <form onSubmit={handleSubmit} className="risk-form">

        <input
          type="text"
          placeholder="Asset Name"
          value={formData.assetName}
          onChange={(e) =>
            setFormData({
              ...formData,
              assetName: e.target.value,
            })
          }
          required
        />

        <input
          type="text"
          placeholder="Risk Level"
          value={formData.riskLevel}
          onChange={(e) =>
            setFormData({
              ...formData,
              riskLevel: e.target.value,
            })
          }
          required
        />

        <input
          type="text"
          placeholder="Description"
          value={formData.description}
          onChange={(e) =>
            setFormData({
              ...formData,
              description: e.target.value,
            })
          }
          required
        />

        <button type="submit">
          Add Risk
        </button>

      </form>

      <div className="risk-container">

        {filteredRisks.length === 0 ? (

          <p>No Risks Found</p>

        ) : (

          filteredRisks.map((risk) => (

            <div
              className={`card ${
                risk.riskLevel.toLowerCase() === "high"
                  ? "high"
                  : risk.riskLevel.toLowerCase() === "medium"
                  ? "medium"
                  : "low"
              }`}
              key={risk.id}
            >

              <h2>{risk.assetName}</h2>

              <p>
                <strong>Risk:</strong> {risk.riskLevel}
              </p>

              <p>{risk.description}</p>

              <button
                className="delete-btn"
                onClick={() => deleteRisk(risk.id)}
              >
                Delete
              </button>

            </div>

          ))

        )}

      </div>

      <footer>
        Developed using React + Spring Boot + PostgreSQL
      </footer>

    </div>
  );
}

export default App;