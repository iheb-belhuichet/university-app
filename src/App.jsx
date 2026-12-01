import img1 from "./assets/iheb.jpg";
import img2 from "./assets/cho9.jpeg";
import img3 from "./assets/morta.jpeg";
import image4 from "./assets/rzouga.jpeg";

import { useState } from "react";
import Header from "./components/header.jsx";
import Navbar from "./components/navbar.jsx";
import StudentCard from "./components/StudentCard.jsx";
import Footer from "./components/footer.jsx";
import StudentForm from "./components/StudentForm.jsx";
import "./App.css";

function App() {
  // Original three students
  const [students, setStudents] = useState([
    {
      id: 1,
      nom: "ihebbelhuichet",
      email: "ihebbelhuichet@gmail.com",
      tel: "+216 56610766",
      filiere: "Génie Logiciel et Systèmes d'Information",
      annee: "2026/2027",
      groupe: "GLSI 2",
      ville: "Munich",
      image: img1,
    },
    {
      id: 2,
      nom: "ch9chmen",
      email: "cho9chmen@gmail.com",
      tel: "+216 22 345 678",
      filiere: "Génie Logiciel et Systèmes d'Information",
      annee: "2026/2027",
      groupe: "GLSI 1",
      ville: "ee zarda gabes ",
      image: img2,
    },
    {
      id: 3,
      nom: "Mortabouzid",
      email: "mortadhabouzid@gmail.com",
      tel: "+216 27 567 890",
      filiere: "Génie Logiciel et Systèmes d'Information",
      annee: "2026/2027",
      groupe: "GLSI 2",
      ville: "9orba",
      image: img3,
    },
  ]);

  const [filtre, setFiltre] = useState("");
  const [image, setImage] = useState("");

  // Original add button and example student
  function ajouterEtudiant() {
    const nouvelEtudiant = {
      id: Date.now(),
      nom: "rzouga",
      email: "rzouga@gmail.com",
      tel: "+216 44 444 444",
      filiere: "Génie logiciel et systèmes d'information",
      annee: "2026/2027",
      groupe: "GLSI1",
      ville: "lamtaa",
      image: image4,
    };

    setStudents((anciensEtudiants) => [
      ...anciensEtudiants,
      nouvelEtudiant,
    ]);
  }

  // Add a student through StudentForm with photo number 4
  function recevoirEtudiant(nouvelEtudiant) {
    const etudiant = {
      ...nouvelEtudiant,
      id: Date.now(),
      tel: nouvelEtudiant.telephone,
      image: image4,
    };

    setStudents((anciensEtudiants) => [
      ...anciensEtudiants,
      etudiant,
    ]);
  }

  // Delete a student
  function supprimerEtudiant(id) {
    setStudents((anciensEtudiants) =>
      anciensEtudiants.filter((student) => student.id !== id)
    );
  }

  // Modify student name
  function modifierNom(id, nouveauNom) {
    setStudents((anciensEtudiants) =>
      anciensEtudiants.map((student) =>
        student.id === id
          ? { ...student, nom: nouveauNom }
          : student
      )
    );
  }

  // Filter students by filiere
  const studentsFiltres = students.filter((student) =>
    student.filiere.toLowerCase().includes(filtre.toLowerCase())
  );

  return (
    <div className="app">
      <Header />
      <Navbar />

      <StudentForm onAjouterEtudiant={recevoirEtudiant} />

      <main className="container" id="etudiants">
        <h2 className="section-title">Liste des étudiants</h2>

        <p className="section-description">
          Année universitaire 2026/2027 — GLSI 2
        </p>

        <div className="actions">
          <button onClick={ajouterEtudiant}>
            + Ajouter un étudiant
          </button>

          <input
            type="text"
            placeholder="Filtrer par filière..."
            value={filtre}
            onChange={(e) => setFiltre(e.target.value)}
          />
        </div>

        <section className="students-list">
          {studentsFiltres.length === 0 ? (
            <p>Aucun étudiant trouvé.</p>
          ) : (
            studentsFiltres.map((student) => (
              <StudentCard
                key={student.id}
                id={student.id}
                nom={student.nom}
                email={student.email}
                tel={student.tel}
                filiere={student.filiere}
                annee={student.annee}
                groupe={student.groupe}
                ville={student.ville}
                image={student.image}
                onSupprimer={supprimerEtudiant}
                onModifier={modifierNom}
              />
            ))
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;