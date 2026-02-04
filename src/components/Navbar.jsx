import { useState } from 'react';
import {
  AppBar, 
  Toolbar, 
  IconButton, Button, Drawer, Box, List, ListItem
} from '@mui/material';

import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ArrowOutwardIcon from '@mui/icons-material/NorthEast';
import HomeIcon from '@mui/icons-material/Home';
import PersonIcon from '@mui/icons-material/Person';
import WorkIcon from '@mui/icons-material/Work';
import CallIcon from '@mui/icons-material/Call';
import { motion } from 'framer-motion';

const sections = [
  { name: 'Home', id: 'home', icon: <HomeIcon fontSize="small" sx={{ ml: 1 }} /> },
  { name: 'About Me', id: 'about', icon: <PersonIcon fontSize="small" sx={{ ml: 1 }} /> },
  { name: 'My Projects', id: 'projects', icon: <WorkIcon fontSize="small" sx={{ ml: 1 }} /> },
  { name: 'Contact Me', id: 'contact', icon: <CallIcon fontSize="small" sx={{ ml: 1 }} /> }
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home'); 

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const drawer = (
    <Box sx={{ width: 250, padding: 2, gap:4 }}>
      <IconButton onClick={handleDrawerToggle} sx={{ mb: 2 }}>
        <CloseIcon />
      </IconButton>
      <List>
        {sections.map((sec) => (
          <ListItem button key={sec.id} onClick={() => scrollToSection(sec.id)}>
            {sec.name} {activeSection === sec.id && sec.icon}
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{}}>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: 'white',
          color: 'black',
          //padding: '10px 0',
          boxShadow: 'gray',
          padding: '10px 0',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0, transition: { duration: 0.5 } }}
          >
            <Box component="img"
              src="/jyo.png"
              alt="Logo"
              sx={{ height: 25, cursor: 'pointer' }}
            />
          </motion.div>

          <Box sx={{
            display: { xs: 'none', md: 'flex' },
            justifyContent: 'center',
            flex: 1,
            gap: 3
          }}>
            {sections.map((sec) => (
              <motion.div
                whileHover={{ scale: 1.1 }}
                key={sec.id}
              >
                <Button
                  color="inherit"
                  onClick={() => scrollToSection(sec.id)}
                  sx={{
                    fontWeight: 'bold',
                    textTransform: 'none',
                    color: activeSection === sec.id ? '#1976d2' : 'black',
                    backgroundColor: activeSection === sec.id ? '#f0f8ff' : '#fff',
                    borderRadius: '30px',
                    boxShadow: '0px 8px 24px rgba(0,0,0,0.08)',
                    padding: '8px 16px',
                    minWidth: '120px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 1,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: '#f5f5f5',
                    }
                  }}

                >
                  {sec.name}
                  {activeSection === sec.id && sec.icon}
                </Button>
              </motion.div>
            ))}
          </Box>

      
           <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={() => scrollToSection('contact')}
                variant="outlined"
                sx={{
                  borderColor: 'black',
                  color: 'black',
                  textTransform: 'none',
                  fontWeight: 'bold',
                  px: 2,
                  py: 1,
                  borderRadius: '25px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 1
                }}
              >
                Hire Me
                <ArrowOutwardIcon sx={{ fontSize: 18, mt: '3px' }} />
              </Button>
            </motion.div>
          </Box> 

    
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>


      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none', cursor:'pointer', gap:4 },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
        }}
      >
        {drawer}
      </Drawer>
    </Box>
  );
};

export default Navbar;
