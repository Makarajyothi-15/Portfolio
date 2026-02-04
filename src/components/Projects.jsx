import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  CardMedia,
  Grid
} from '@mui/material';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Todo Task Manager',
    description: 'CRUD-enabled Todo App with time-based task filtering.',
    image: '/Todo-task.png',
    github: 'https://github.com/Makarajyothi-15/Todo-task.git',

  },

  {
    title: 'Weather Application',
    description: 'Search by city name to get current weather conditions.',
    image: '/weather-App.png',
    github: 'https://github.com/Makarajyothi-15/Weather-app.git'
  },

{
    title: 'Github User Finder',
    description:'Find any GitHub user by username and view their profile.',
    image: '/github-user.png',
    github: 'https://github.com/Makarajyothi-15/Github_User_Finder.git',
  },

  {
    title: 'Chat-Application',
    description: 'Simple Messaging App with User Login and Photo Sharing.',
    image: '/chat-bot.png',
    github: 'https://github.com/Makarajyothi-15/Chat-app.git',
  },

  {
    title: 'Pet Adoption Platform',
    description: 'Simple platform for finding pets to adopt.',
    image: '/Pet-adopt-site.png',
    github: 'https://github.com/Makarajyothi-15/AdoptNest.git',
  },

  

];

const Projects = () => {
  return (
    <Box id="projects" sx={{
      px: { xs: 2, sm: 4 },
      py: 12,
      alignItems: 'center',
      textAlign: 'center',
      backgroundColor: '#e3f2fd'
    }}>


      <Typography variant="h4" align="center" fontWeight="bold" mb={4}>
        My Projects
      </Typography>

      <Box sx={{ maxWidth: '1400px', mx: 'auto' }}>
        <Grid container spacing={6} justifyContent="center">
          {projects.map((project, index) => (
            <Grid item key={index} xs={12} sm={6} md={4} lg={4}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4, delay: index * 0.2 }}
                viewport={{ once: true, amount: 0.3 }}
              >

                <Box
                  component="a"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    textDecoration: 'none',
                    color: 'inherit',
                    display: 'block',
                  }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      boxShadow: 6,
                      width: '100%',
                      '&:hover': {
                        boxShadow: 10,
                        cursor: 'pointer',
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={project.image}
                      alt={project.title}
                      sx={{
                        height: 200,
                        objectFit: 'contain',
                        backgroundColor: '#f5f5f5',
                      }}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" fontWeight="bold">
                        {project.title}
                      </Typography>
                      <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
                        {project.description}
                      </Typography>
                    </CardContent>
                    <CardActions>


                    </CardActions>
                  </Card>
                </Box>
              </motion.div>
            </Grid>

          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default Projects;
