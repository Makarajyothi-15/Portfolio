import React, { useRef, useState } from 'react';
import {
  Box, Typography, TextField, Button, Grid, Paper, Snackbar, Alert
} from '@mui/material';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';



const MotionBox = motion(Box);

const Contact = () => {
  const formRef = useRef();
  const messageFieldRef = useRef();
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs.sendForm(
      'service_14012004',
      'template_3nrskz9',
      formRef.current,
      'wj7h_CnocLdmqBG3z'
    ).then(() => {
      setLoading(false);
      setOpen(true);
      formRef.current.reset();
    }).catch((error) => {
      console.error("EmailJS Error:", error);
      setLoading(false);
    });
  };

  return (
    <Box id="contact" sx={{ px: 2, py: 8, width: '100%', backgroundColor: '#fff', alignItems: 'center', textAlign: 'center' }}>
      <MotionBox
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Typography variant="h4" align="center" fontWeight="bold" gutterBottom>
          Connect with me
        </Typography>
        <Typography variant="h6" align="center" color="text.secondary" mb={2}>
          Get in touch
        </Typography>
        <Typography variant="body1" align="center" sx={{ maxWidth: 600, mx: 'auto', mb: 1 }}>
          I love connecting with new people and exploring fresh ideas!
        </Typography>
        <Typography variant="body1" align="center" sx={{ maxWidth: 600, mx: 'auto', mb: 5 }}>
          Let’s spark a conversation and collaborate!
        </Typography>

        <Box sx={{ maxWidth: 800, mx: 'auto', px: 2 }}>
          <Paper elevation={3} sx={{ p: { xs: 2, sm: 4 }, borderRadius: 3, position: 'relative' }}>
            <form ref={formRef} onSubmit={sendEmail}>
              <Grid container spacing={3} justifyContent='center'>
                <Grid item xs={12} sm={6} sx={{ maxWidth: 600, mx: 'auto', width: '100%' }}>
                  <TextField
                    name="name"
                    label="Enter your name"
                    required
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12} sm={6} sx={{ maxWidth: 600, mx: 'auto', width: '100%' }}>
                  <TextField
                    name="email"
                    type="email"
                    label="Enter your email"
                    required
                    fullWidth
                  />
                </Grid>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="message"
                  label="Enter your message"
                  multiline
                  rows={5}
                  required
                  fullWidth
                  inputRef={messageFieldRef}

                  sx={{
                    mt: 2,
                    width: '100%',
                    mx: 'auto',
                    maxWidth:600,
                    display: 'block'
                  }}
                />
              </Grid>
              <Grid item xs={12} textAlign="center" >
                <Box textAlign="center" mt={4}>
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{
                      backgroundColor: '#2f2f2f',
                      px: 5,
                      py: 1.5,
                      borderRadius: '999px',
                      '&:hover': {
                        backgroundColor: '#000'
                      }
                    }}
                  >
                    {loading ? 'Sending...' : 'Submit now'}
                  </Button>
                </Box>
              </Grid>
            </form>

        
            <Snackbar
              open={open}
              autoHideDuration={4000}
              onClose={() => setOpen(false)}
              anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
              sx={{
                position: 'absolute',
                top:
                  messageFieldRef.current?.offsetTop +
                  messageFieldRef.current?.offsetHeight +
                  20 || 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '100%',
                maxWidth: 400,
              }}
            >
              <Alert severity="success" variant="filled" sx={{ width: '100%' }}>
                Message sent successfully!
              </Alert>
            </Snackbar>
          </Paper>
        </Box>
      </MotionBox>
    </Box>
  );
};

export default Contact;
