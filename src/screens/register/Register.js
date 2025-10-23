import React, { useState } from 'react';
import { FormControl, InputLabel, Input, Button, FormHelperText } from '@mui/material';
import './register.css';

const Register = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [contactNumber, setContactNumber] = useState('');

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!firstName) newErrors.firstName = 'Please fill out this field';
    if (!lastName) newErrors.lastName = 'Please fill out this field';
    if (!email) {
      newErrors.email = 'Please fill out this field';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Enter valid Email';
    }
    if (!password) newErrors.password = 'Please fill out this field';
    if (!contactNumber) {
      newErrors.contactNumber = 'Please fill out this field';
    } else if (!/^\d{10}$/.test(contactNumber)) {
      newErrors.contactNumber = 'Enter valid mobile number';
    }
    return newErrors;
  };

  const handleRegister = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    fetch('/users/register', {
      method: 'POST',
      body: JSON.stringify({ firstName, lastName, email, password, contactNumber }),
      headers: {
        'Content-Type': 'application/json',
      },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          alert('Registration Successful');
          // Redirect or log in the user here if needed
        } else {
          alert('Registration Error: ' + data.message);
        }
      })
      .catch((error) => {
        alert('Registration Error: ' + error.message);
      });
  };

  const handleChange = (setter, field) => (event) => {
    setter(event.target.value);
    setErrors((prevErrors) => ({ ...prevErrors, [field]: '' }));
  };

  return (
    <div className="register-form-container">
      <FormControl fullWidth margin="normal" error={!!errors.firstName}>
        <InputLabel>First Name</InputLabel>
        <Input value={firstName} onChange={handleChange(setFirstName, 'firstName')} />
        <FormHelperText>{errors.firstName}</FormHelperText>
      </FormControl>

      <FormControl fullWidth margin="normal" error={!!errors.lastName}>
        <InputLabel>Last Name</InputLabel>
        <Input value={lastName} onChange={handleChange(setLastName, 'lastName')} />
        <FormHelperText>{errors.lastName}</FormHelperText>
      </FormControl>

      <FormControl fullWidth margin="normal" error={!!errors.email}>
        <InputLabel>Email</InputLabel>
        <Input value={email} onChange={handleChange(setEmail, 'email')} />
        <FormHelperText>{errors.email}</FormHelperText>
      </FormControl>

      <FormControl fullWidth margin="normal" error={!!errors.password}>
        <InputLabel>Password</InputLabel>
        <Input type="password" value={password} onChange={handleChange(setPassword, 'password')} />
        <FormHelperText>{errors.password}</FormHelperText>
      </FormControl>

      <FormControl fullWidth margin="normal" error={!!errors.contactNumber}>
        <InputLabel>Contact Number</InputLabel>
        <Input value={contactNumber} onChange={handleChange(setContactNumber, 'contactNumber')} />
        <FormHelperText>{errors.contactNumber}</FormHelperText>
      </FormControl>

      <Button
        variant="contained"
        color="primary"
        fullWidth
        onClick={handleRegister}
        style={{ marginTop: '20px' }}
      >
        REGISTER
      </Button>
    </div>
  );
};

export default Register;