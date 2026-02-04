import { Box, Typography, IconButton, Stack, Tooltip, Button } from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import DownloadIcon from '@mui/icons-material/Download';

// Home section

const HomePageHeader = () => {
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };


  return (
    <Box
      id="home"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pt: { xs: '100px', md: '80px' },
        pb: { xs: '60px', md: '40px' }, 
    minHeight: '100vh',
        width: '100%',
        overflowX: 'hidden',
        textAlign: 'center',
        px: { xs:2, md:4},
        backgroundColor:'#e3f2fd',
      }}
    >

                 {/* Profile Picture */}
      <motion.img
        src="/profile.jpg"
        alt="Profile Pic"
        style={{
          borderRadius: '60%',
          width: 230,
          height: 230,
          objectFit: 'cover',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
          cursor: 'pointer',
        }}
        initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        viewport={{ once: false, amount: 0.3 }}
        whileHover={{
          scale: 1.1,
          rotate: 2,
          boxShadow: '0 12px 30px rgba(0, 0, 0, 0.35)',
        }}
        whileTap={{ scale: 0.95 }}
      />

                  {/* Intro */}
      <motion.div initial="hidden" animate="visible" variants={textVariants} >
        <Typography variant="h4" sx={{ mt: 3, fontWeight: 'bold' }}>
          R.Makarajyothi
        </Typography>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={textVariants}
        transition={{ delay: 0.3 }}
      >
        <Typography
          variant="subtitle1"
          sx={{ mt: 1.5, color: 'gray', maxWidth: 440, mx: 'auto' }}
        >
           Web Developer | Code. Design. Deploy | Ready to contribute & grow
          experiences.
        </Typography>
      </motion.div>

                      {/* Icons */}
      <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
       
        <Tooltip title="GitHub">
          <IconButton
            component="a"
            href="https://github.com/Makarajyothi-15"
            target="_blank"
            rel="noopener"
            sx={{
              color: '#666',
              backgroundColor: '#fff',
              border: '1px solid #ccc',
              width: 50,
              height: 50,
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: '#000',
                color: '#fff',
                boxShadow: '0 6px 15px rgba(0,0,0,0.3)',
                transform: 'scale(1.1)'
              }
            }}
          >
            <GitHubIcon />
          </IconButton>
        </Tooltip>

      
        <Tooltip title="Email">
          <IconButton
            component="a"
            href="mailto:makarajyothi2004@gmail.com"
            sx={{
              color: '#666',
              backgroundColor: '#fff',
              border: '1px solid #ccc',
              width: 50,
              height: 50,
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: '#d32f2f',
                color: '#fff',
                boxShadow: '0 6px 15px rgba(211,47,47,0.3)',
                transform: 'scale(1.1)'
              }
            }}
          >
            <EmailIcon />
          </IconButton>
        </Tooltip>

       
        <Tooltip title="LinkedIn">
          <IconButton
            component="a"
            href="https://www.linkedin.com/in/makarajyothi-r/"
            target="_blank"
            rel="noopener"
            sx={{
              color: '#666',
              backgroundColor: '#fff',
              border: '1px solid #ccc',
              width: 50,
              height: 50,
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: '#0a66c2',
                color: '#fff',
                boxShadow: '0 6px 15px rgba(10,102,194,0.3)',
                transform: 'scale(1.1)'
              }
            }}
          >
            <LinkedInIcon />
          </IconButton>
        </Tooltip>
      </Stack>

            {/* Resume */}
      <Button
        variant="contained"
        startIcon={<DownloadIcon />}
        sx={{
           mt: { xs: 4, md: 2 },
         
          backgroundColor: 'white',
          color: 'black',
          px: 3,
          py: 1.3,
          borderRadius: 10,
          boxShadow: '0px 4px 10px rgba(5, 5, 5, 0.5)',
          textTransform: 'none',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: 'black',
            color: 'white',
          },
        }}
        href="/Makarajyothi-Resume.pdf"
        download
      >
        Download CV
      </Button>
    </Box>
  );
};

export default HomePageHeader;