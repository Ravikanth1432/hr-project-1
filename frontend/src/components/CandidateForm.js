import React, { useState, useEffect } from "react";
import axios from "axios";

const CandidateForm = ({ fetchCandidates, editingCandidate, setEditingCandidate }) => {
  const [candidate, setCandidate] = useState({
    name: "",
    email: "",
    phone_number: "",
    current_status: "",
    resume_link: "",
  });

  useEffect(() => {
    if (editingCandidate) {
      setCandidate({
        name: editingCandidate.name || "",
        email: editingCandidate.email || "",
        phone_number: editingCandidate.phone_number || "",
        current_status: editingCandidate.current_status || "",
        resume_link: editingCandidate.resume_link || "",
      });
    }
  }, [editingCandidate]);

  const handleChange = (e) => {
    setCandidate({ ...candidate, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const candidateData = { ...candidate };
    delete candidateData.id; // remove id to avoid validation error

    if (editingCandidate) {
      await axios.put(`http://127.0.0.1:8000/api/candidates/${editingCandidate.id}`, candidateData);
      setEditingCandidate(null);
    } else {
      await axios.post("http://127.0.0.1:8000/api/candidates", candidateData);
    }

    setCandidate({ name: "", email: "", phone_number: "", current_status: "", resume_link: "" });
    fetchCandidates();
  } catch (err) {
    console.error(err);
    alert("Error saving candidate. Check console for details.");
  }
};

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={candidate.name} onChange={handleChange} required />
      <input name="email" placeholder="Email" value={candidate.email} onChange={handleChange} required />
      <input name="phone_number" placeholder="Phone" value={candidate.phone_number} onChange={handleChange} />
      <input name="current_status" placeholder="Status" value={candidate.current_status} onChange={handleChange} />
      <input name="resume_link" placeholder="Resume URL" value={candidate.resume_link} onChange={handleChange} />
      <button type="submit">{editingCandidate ? "Update" : "Add"}</button>
    </form>
  );
};

export default CandidateForm;
