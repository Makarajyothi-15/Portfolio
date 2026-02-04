import React from 'react';
import { Box, Typography, Paper, Link, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import SchoolIcon from '@mui/icons-material/School';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';

import {
  SiHtml5,
  SiCss3,
  SiSass,
  SiJavascript,
  SiReact,
  SiExpress,
  SiNodedotjs,
  SiMongodb,
  SiGithub,
  SiMysql,
  SiFigma,
  SiTailwindcss,
  SiBootstrap,
  SiFirebase
} from 'react-icons/si';

import { FaJava } from 'react-icons/fa';

const fadeSlideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};


// Skills 
const techSkills = [
  { icon: <FaJava color="#f89820" size={30} />, label: 'Core Java' },
  { icon: <SiHtml5 color="#e34c26" size={30} />, label: 'HTML5' },
  { icon: <SiCss3 color="#264de4" size={30} />, label: 'CSS3' },
  { icon: <SiSass color="#cc6699" size={30} />, label: 'SASS' },
  { icon: <SiJavascript color="#f0db4f" size={30} />, label: 'JavaScript' },
  { icon: <SiReact color="#61dafb" size={30} />, label: 'React' },
  { icon: <SiExpress color="#000000" size={30} />, label: 'Express.js' },
  { icon: <SiNodedotjs color="#68a063" size={30} />, label: 'Node.js' },
  { icon: <SiMongodb color="#4db33d" size={30} />, label: 'MongoDB' },
  { icon: <SiGithub color="#000" size={30} />, label: 'GitHub' },
  { icon: <SiMysql color="#00758f" size={30} />, label: 'MySQL' },
  { icon: <SiFigma color="#f24e1e" size={30} />, label: 'Figma' },
  { icon: <SiTailwindcss color="#38bdf8" size={30} />, label: 'TailwindCSS' },
  { icon: <SiBootstrap color="#7952b3" size={30} />, label: 'Bootstrap' },
  { icon: <SiFirebase color="#ffcb2b" size={30} />, label: 'Firebase' },
];


// About Section


const AboutMe = () => {
  return (
    <Box
      id="about"
      sx={{
        p: { xs: 2, md: 12 },
        textAlign: 'center',
        maxWidth: '100vw',
        width: '100%',
        mx: 'auto',
        boxSizing: 'border-box',
        px: 2,
        backgroundColor: 'white',
        alignItems: 'center',

      }}
    >

      <motion.div
        variants={fadeSlideUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.8 }}
      >
        <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ mb: 4 }}>
          About Me
        </Typography>
      </motion.div>


      <motion.div
        variants={fadeSlideUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.8 }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 4,
            alignItems: 'center',
            justifyContent: 'center',
            mb: 6,
          }}
        >
          <Box sx={{
            width: { xs: '100%', md: '65%' },
            textAlign: 'justify', alignItems: 'center'
          }}>
            <Typography variant="body1" color="text.secondary" paragraph>
              I'm Makarajyothi, a recent MCA graduate and a Full Stack Web Developer specializing in the MERN stack. I enjoy building interactive web applications and love tackling new challenges. I'm always eager to learn and grow in the tech world. In my spare time, I work on personal projects and explore new tech trends. I'm ready to make an impact and excited to start my career while collaborating on innovative projects.
            </Typography>

            <Typography sx={{ mt: 2, textAlign: 'center' }}>
              Feel free to check out my portfolio and reach out if you’d like to connect!
            </Typography>


            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 1,
                mt: 2,

              }}
            >

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  alignItems: 'center',
                  gap: 1,
                  textAlign: { xs: 'center', md: 'left' },
                }}
              >
                <Typography >You can contact me at Email:</Typography>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    flexWrap: 'wrap',
                    justifyContent: { xs: 'center', md: 'flex-start' },
                  }}
                >
                  <EmailIcon color="primary" />
                  <Link href="mailto:makarajyothi2004@gmail.com" underline="hover" sx={{ mt: { xs: 1, md: 0 } }}>
                    makarajyothi2004@gmail.com
                  </Link>
                </Box>
              </Box>

              <Typography>(or)</Typography>


              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  alignItems: 'center',
                  gap: 1,
                  textAlign: { xs: 'center', md: 'left' },
                }}
              >
                <Typography>Connect with me on :</Typography>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    flexWrap: 'wrap',
                    justifyContent: { xs: 'center', md: 'flex-start' },
                  }}
                >
                  <LinkedInIcon color="primary" />
                  <Link
                    href="https://www.linkedin.com/in/makarajyothi-r/"
                    target="_blank"
                    underline="hover"
                    sx={{ mt: { xs: 1, md: 0 } }}
                  >
                    linkedin.com/in/makarajyothi-r
                  </Link>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </motion.div>


      <motion.div
        variants={fadeSlideUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.8 }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 4,
            mb: 6,
            justifyContent: 'center',
          }}
        >
          <Paper
            elevation={3}
            sx={{
              width: { xs: '100%', md: '30%' },
              p: 3,
              minHeight: 150,
              cursor: 'pointer',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              '&:hover': {
                transform: 'scale(1.05)',
                boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
              },
            }}
          >
            <Typography variant="h6" display="flex" alignItems="center" gutterBottom>
              <WorkspacePremiumIcon sx={{ mr: 1, color: '#ff9800' }} /> Certifications
            </Typography>
            <Typography variant="body2" sx={{ textAlign: 'left', lineHeight: 1.7 }}>
              <strong>Java Internship - VCodez </strong>(Jan 2025 - April 2025)<br />
              Gained hands-on experience in Java programming, developing core applications and implementing OOP concepts.<br /><br />
              <strong>Web Development - Internshala</strong> (Sep 2024 - Oct 2024)<br />
              Specialized in MERN stack development, creating responsive web applications and implementing REST APIs.

            </Typography>

          </Paper>

          <Paper
            elevation={3}
            sx={{
              width: { xs: '100%', md: '30%' },
              p: 3,
              minHeight: 150,
              cursor: 'pointer',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              '&:hover': {
                transform: 'scale(1.05)',
                boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
              },
            }}
          >
            <Typography variant="h6" display="flex" alignItems="center" gutterBottom>
              <SchoolIcon sx={{ mr: 1, color: '#3f51b5' }} /> Education
            </Typography>
            <Typography variant="body2"
              sx={{
                textAlign: 'center',
                px: 2,
                lineHeight: 1.7

              }}>
              BSc Computer Science at Sri Bharathi Arts and Science College Of Women (2020 - 2023). <br /><br />
              Master of Computer Applications at JJ College of Arts and Science (2023 - 2025).
            </Typography>
          </Paper>
        </Box>
      </motion.div>


      <motion.div
        variants={fadeSlideUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <Typography variant="h6" gutterBottom>
          Technical Skills
        </Typography>
        <Grid
          container
          spacing={3}
          justifyContent="center"

          sx={{ mt: 4, px: { xs: 2, sm: 4 }, width: { xs: '100%', md: '80%' }, mx: 'auto', }}

        >

          {techSkills.map((skill, index) => (
            <Grid item xs={6} sm={4} md={3} key={index}>
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: {
                    opacity: 1,
                    scale: 1,
                    transition: { delay: index * 0.1, duration: 0.4 },
                  },
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  width: 80,
                }}
              >
                <Paper
                  elevation={2}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 70,
                    height: 70,
                    p: 2,
                    userSelect: 'none',
                    boxSizing: 'border-box',
                    cursor: 'pointer',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.05)',
                      boxShadow: '0 10px 20px rgba(0,0,0,0.15)',
                    },
                  }}
                >
                  {skill.icon}
                </Paper>


                <Typography variant="caption" sx={{ mt: 1 }}>
                  {skill.label}
                </Typography>
              </motion.div>
            </Grid>
          ))}
        </Grid>

      </motion.div>
    </Box>
  );
};

export default AboutMe;
