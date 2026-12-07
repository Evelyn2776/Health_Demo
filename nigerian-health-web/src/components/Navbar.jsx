import { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton, Drawer, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import GitHubIcon from '@mui/icons-material/GitHub';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Meal Planner', href: '#planner' },
  { label: 'Dishes', href: '#dishes' },
  { label: 'How It Works', href: '#how' },
  { label: 'Tech Stack', href: '#tech' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <AppBar position="sticky" elevation={0} sx={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #e8f5e9', color: '#1b5e20' }}>
        <Toolbar sx={{ maxWidth: 1200, width: '100%', mx: 'auto', px: { xs: 2, md: 3 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexGrow: 1 }}>
            <Box sx={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg,#4CAF50,#2e7d32)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
              <RestaurantMenuIcon />
            </Box>
            <Typography variant="h6" fontWeight={800} sx={{ letterSpacing: '-0.5px' }}>
              Chop<span style={{ color: '#9C27B0' }}>Well</span>
            </Typography>
            <Typography variant="caption" sx={{ ml: 1, display: { xs: 'none', sm: 'block' }, color: '#666', fontWeight: 600, letterSpacing: 1 }}>
              PORTFOLIO
            </Typography>
          </Box>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, alignItems: 'center' }}>
            {LINKS.map((l) => (
              <Button key={l.href} href={l.href} sx={{ color: '#2e7d32', textTransform: 'none', fontWeight: 600, fontSize: '0.9rem' }}>{l.label}</Button>
            ))}
            <Button href="https://github.com/Evelyn2776/Health_Demo" target="_blank" rel="noreferrer" variant="contained" startIcon={<GitHubIcon />} sx={{ ml: 1, background: '#1b5e20', '&:hover': { background: '#2e7d32' }, borderRadius: '24px', textTransform: 'none', fontWeight: 700, px: 2.5 }}>
              GitHub
            </Button>
          </Box>
          <IconButton sx={{ display: { md: 'none' }, color: '#1b5e20' }} onClick={() => setOpen(true)} aria-label="Open menu">
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 260, p: 2 }}>
          <Typography variant="h6" fontWeight={800} sx={{ mb: 2, color: '#1b5e20' }}>Chop<span style={{ color: '#9C27B0' }}>Well</span></Typography>
          <List>
            {LINKS.map((l) => (
              <ListItem key={l.href} disablePadding>
                <ListItemButton href={l.href} onClick={() => setOpen(false)}><ListItemText primary={l.label} /></ListItemButton>
              </ListItem>
            ))}
            <ListItem disablePadding>
              <ListItemButton href="https://github.com/Evelyn2776/Health_Demo" target="_blank" rel="noreferrer"><ListItemText primary="View on GitHub" /></ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
}
