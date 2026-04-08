import React, { useContext, useEffect, useState } from "react";
import { Select, MenuItem, InputLabel } from "@mui/material";
import { TextField, Button, Box, Typography } from "@mui/material";
import { ourcontext } from "./App";
import Login from "./Login";

import {
  addDoc,
  collection,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  limit,
} from "firebase/firestore";

import { db } from "./Firebase";
import { useNavigate } from "react-router-dom";

function Addpass() {
  const { user } = useContext(ourcontext);
  const navigate = useNavigate();

  const [fetcheddta, setfetcheddta] = useState([]);

  // 🔥 Fetch existing users
  useEffect(() => {
    const q = query(
      collection(db, "studentpass"),
      orderBy("createdAt", "desc"),
      limit(50)
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const fetchedMessages = [];

      querySnapshot.forEach((doc) => {
        fetchedMessages.push({ ...doc.data(), id: doc.id });
      });

      // ✅ FIX: Firestore timestamp sorting
      const sortedMessages = fetchedMessages.sort(
        (a, b) =>
          (a.createdAt?.seconds || 0) - (b.createdAt?.seconds || 0)
      );

      console.log(sortedMessages,"i soeted messgaesd")
      setfetcheddta(sortedMessages);
    });

    return () => unsubscribe(); // ✅ cleanup
  }, []);

  // 📅 Date setup
  let today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  // 🧾 Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    dob: "",
    department: "",
    admissiondate: "",
    dategenerated: `${year}-${month}-${day}`,
  });

  // 🔄 Handle input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🚀 Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Submitting form...");

    // ❌ Empty check
    const isEmpty = Object.values(formData).some(
      (value) => value.trim() === ""
    );

    if (isEmpty) {
      alert("All fields are required!");
      return;
    }

    // ❌ Email validation
    if (!formData.email.includes("mbits.ac.in")) {
      alert("Please enter your college email!");
      return;
    }

    // ❌ Duplicate email check
    let useralreadyexist = fetcheddta.some(
      (e) => e.email === formData.email
    );

    if (useralreadyexist) {
      alert("Email already exists!");
      return;
    }

    // ✅ Add to Firestore
    try {
      await addDoc(collection(db, "studentpass"), {
        ...formData,
        createdAt: serverTimestamp(),
      });

      console.log("Data added successfully");

      // ✅ FIXED NAVIGATION
      navigate("/showconsession");

    } catch (error) {
      console.error("Error adding document:", error);
      alert("Something went wrong!");
    }
  };

  // 🔐 If not logged in
  if (!user) {
    return <Login />;
  }

  return (
    <Box
      sx={{
        maxWidth: 400,
        mx: "auto",
        mt: 5,
        p: 3,
        boxShadow: 3,
        borderRadius: 2,
      }}
    >
      <Typography variant="h5" gutterBottom>
        Add Student Pass
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          fullWidth
          margin="normal"
        />

        <TextField
          label="Age"
          name="age"
          type="number"
          value={formData.age}
          onChange={handleChange}
          fullWidth
          margin="normal"
        />

        <TextField
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          fullWidth
          margin="normal"
        />

        <TextField
          label="Date of Birth"
          name="dob"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={formData.dob}
          onChange={handleChange}
          fullWidth
          margin="normal"
        />

        <InputLabel>Department</InputLabel>
        <Select
          fullWidth
          name="department"
          value={formData.department}
          onChange={handleChange}
        >
          <MenuItem value="CSE">CSE</MenuItem>
          <MenuItem value="ECE">ECE</MenuItem>
          <MenuItem value="EEE">EEE</MenuItem>
          <MenuItem value="CE">CE</MenuItem>
          <MenuItem value="MECH">MECH</MenuItem>
        </Select>

        <TextField
          label="Admission Date"
          name="admissiondate"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={formData.admissiondate}
          onChange={handleChange}
          fullWidth
          margin="normal"
        />

        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 2 }}
        >
          Submit
        </Button>
      </form>
    </Box>
  );
}

export default Addpass;