
import { useState } from "react";

function StudentForm({ onAjouterEtudiant }) {
  const [nom, setNom] = useState("");
  const [filiere, setFiliere] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [annee, setAnnee] = useState("");
  const [groupe, setGroupe] = useState("");
  const [ville, setVille] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const etudiant = {
      nom,
      filiere,
      email,
      telephone,
      annee,
      groupe,
      ville,
    };

    onAjouterEtudiant(etudiant);

    setNom("");
    setFiliere("");
    setEmail("");
    setTelephone("");
    setAnnee("");
    setGroupe("");
    setVille("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="nom">Nom et prénom :</label>
        <input
          type="text"
          id="nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="email">Email :</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="telephone">Téléphone :</label>
        <input
          type="tel"
          id="telephone"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="filiere">Filière :</label>
        <select
          id="filiere"
          value={filiere}
          onChange={(e) => setFiliere(e.target.value)}
          required
        >
          <option value="">Choisir une filière</option>
          <option value="GLSI">GLSI</option>
          <option value="LCS">LCS</option>
          <option value="LBC">LBC</option>
        </select>
      </div>

      <div>
        <label htmlFor="annee">Année :</label>
        <input
          type="text"
          id="annee"
          value={annee}
          onChange={(e) => setAnnee(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="groupe">Groupe :</label>
        <input
          type="text"
          id="groupe"
          value={groupe}
          onChange={(e) => setGroupe(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="ville">Ville :</label>
        <input
          type="text"
          id="ville"
          value={ville}
          onChange={(e) => setVille(e.target.value)}
          required
        />
      </div>

      <button type="submit">Envoyer</button>
    </form>
  );
}

export default StudentForm;