import { Button, CircularProgress, TextField, Typography } from '@mui/material';
import { styled } from '@mui/system';
import { useState } from 'react';
import { useFormik } from 'formik';
import * as yup from 'yup';

const StyledTextField = styled(TextField)(({ theme }) => ({
  width: '100%',
  marginBottom: theme.spacing(2)
}));

const validationSchema = yup.object({
  fullName: yup
    .string('Enter your full name.')
    .min(5, 'Full name should be at least 5 characters.')
    .required('Full name is required.'),
  email: yup
    .string('Enter your email.')
    .email('Enter a valid email.')
    .required('Email is required.'),
  message: yup
    .string('Enter your message.')
    .min(5, 'Message should be at least 5 characters.')
    .required('Message is required.')
});

const ContactForm = () => {
  const [error, setError] = useState(false);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      fullName: '',
      email: '',
      message: '',
      // Honeypot field: hidden from humans, tempting for bots.
      website: ''
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      submitForm(values);
    }
  });

  const submitForm = (values) => {
    setLoading(true);

    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values)
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Request failed');
        }
        formik.resetForm();
        setError(false);
        setSent(true);
      })
      .catch(() => {
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  let message;

  if (error)
    message = (
      <Typography color="#f44336" mt={1}>
        Something went wrong!
      </Typography>
    );

  if (sent)
    message = (
      <Typography color="text.secondary" mt={1}>
        Message sent successfully.
      </Typography>
    );

  return (
    <form onSubmit={formik.handleSubmit}>
      <input
        name="website"
        value={formik.values.website}
        onChange={formik.handleChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px' }}
      />
      <StyledTextField
        id="fullName"
        name="fullName"
        label="Full name"
        variant="outlined"
        value={formik.values.fullName}
        onChange={formik.handleChange}
        error={formik.touched.fullName && Boolean(formik.errors.fullName)}
        helperText={formik.touched.fullName && formik.errors.fullName}
      />
      <StyledTextField
        id="email"
        name="email"
        label="Email"
        variant="outlined"
        value={formik.values.email}
        onChange={formik.handleChange}
        error={formik.touched.email && Boolean(formik.errors.email)}
        helperText={formik.touched.email && formik.errors.email}
      />
      <StyledTextField
        id="message"
        name="message"
        label="Message"
        multiline
        rows={10}
        autoComplete="off"
        value={formik.values.message}
        onChange={formik.handleChange}
        error={formik.touched.message && Boolean(formik.errors.message)}
        helperText={formik.touched.message && formik.errors.message}
      />
      <Button
        disabled={sent || loading}
        type="submit"
        variant="contained"
        startIcon={
          loading ? <CircularProgress size={20} color="inherit" /> : null
        }
      >
        {loading ? 'Sending…' : 'Send'}
      </Button>
      {message}
    </form>
  );
};

export default ContactForm;
