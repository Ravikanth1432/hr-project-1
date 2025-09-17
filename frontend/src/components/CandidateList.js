import React, { useEffect, useState } from "react";
import axios from "axios";
import CandidateForm from "./CandidateForm";

const CandidateList = () => {
  const [candidates, setCandidates] = useState([]);
  const [editingCandidate, setEditingCandidate] = useState(null);

  const fetchCandidates = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/candidates");
      setCandidates(res.data);
    } catch (err) {
      console.error(err);
      alert("Error fetching candidates");
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const deleteCandidate = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/candidates/${id}`);
      fetchCandidates();
    } catch (err) {
      console.error(err);
      alert("Failed to delete candidate");
    }
  };

  return (
    <div>
      <h1>Candidate List</h1>
      <CandidateForm
        fetchCandidates={fetchCandidates}
        editingCandidate={editingCandidate}
        setEditingCandidate={setEditingCandidate}
      />
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Resume</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone_number}</td>
              <td>{c.current_status}</td>
              <td><a href={c.resume_link} target="_blank" rel="noreferrer">View</a></td>
              <td>
                <button onClick={() => setEditingCandidate(c)}>Edit</button>
                <button onClick={() => deleteCandidate(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CandidateList;
