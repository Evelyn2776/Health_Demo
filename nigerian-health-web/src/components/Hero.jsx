import { Box, Container, Typography, Button, Grid, Chip, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import GitHubIcon from '@mui/icons-material/GitHub';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const STATS = [
  { value: '20+', label: 'Nigerian dishes' },
  { value: '7-day', label: 'Meal plans' },
  { value: '5', label: 'Nutrients tracked' },
  { value: '100%', label: 'Nigerian cuisine' },
];

const BULLETS = ['Purely Nigerian dishes — no foreign menus', 'Full nutrition: calories, protein, carbs, fat & fibre', 'Plans for weight loss, maintenance & muscle gain'];

export default function Hero() {
  return (
    <Box sx={{ background: 'linear-gradient(135deg,#e8f5e9 0%,#f3e5f5 55%,#ffffff 100%)', position: 'relative', overflow: 'hidden' }}>
      <Box sx={{ position: 'absolute', top: -80, right: -80, width: 320, height: 320, borderRadius: '50%', background: 'rgba(156,39,176,0.10)' }} />
      <Box sx={{ position: 'absolute', bottom: -100, left: -60, width: 280, height: 280, borderRadius: '50%', background: 'rgba(76,175,80,0.12)' }} />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 }, position: 'relative', zIndex: 1 }}>
        <Grid container spacing={5} alignItems="center">
          <Grid item xs={12} md={7}>
            <Chip label="🇳🇬  A Nigerian Health Project by Evelyn" sx={{ background: '#fff', border: '1px solid #c8e6c9', color: '#2e7d32', fontWeight: 700, mb: 2.5 }} />
            <Typography variant="h2" fontWeight={900} sx={{ lineHeight: 1.05, letterSpacing: '-1.5px', color: '#1b5e20', fontSize: { xs: '2.4rem', md: '3.6rem' } }}>
              Chop<span style={{ color: '#9C27B0' }}>Well</span>
            </Typography>
            <Typography variant="h5" fontWeight={700} sx={{ color: '#333', mt: 1.5, fontSize: { xs: '1.2rem', md: '1.5rem' } }}>
              Eat Nigerian. Eat Smart. Live Well.
            </Typography>
            <Typography variant="body1" sx={{ color: '#555', mt: 2, maxWidth: 560, fontSize: '1.05rem', lineHeight: 1.7 }}>
              A healthy meal-planning app built <strong>purely around Nigerian dishes</strong>. ChopWell generates balanced daily and weekly meal plans with complete nutrition — so you can enjoy jollof, egusi, moi moi and more while hitting your health goals.
            </Typography>
            <Stack spacing={1} sx={{ mt: 3 }}>
              {BULLETS.map((b) => (
                <Box key={b} sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                  <CheckCircleIcon sx={{ color: '#4CAF50', fontSize: 20 }} />
                  <Typography variant="body2" sx={{ color: '#444', fontWeight: 500 }}>{b}</Typography>
                </Box>
              ))}
            </Stack>
            <Box sx={{ display: 'flex', gap: 1.5, mt: 4, flexWrap: 'wrap' }}>
              <Button href="#planner" variant="contained" size="large" endIcon={<ArrowForwardIcon />} sx={{ background: '#4CAF50', '&:hover': { background: '#388E3C' }, borderRadius: '28px', px: 3.5, py: 1.4, fontWeight: 800, textTransform: 'none', fontSize: '1rem', boxShadow: '0 6px 20px rgba(76,175,80,0.35)' }}>
                Try the Meal Planner
              </Button>
              <Button href="https://github.com/Evelyn2776/Health_Demo" target="_blank" rel="noreferrer" variant="outlined" size="large" startIcon={<GitHubIcon />} sx={{ borderColor: '#1b5e20', color: '#1b5e20', borderRadius: '28px', px: 3, py: 1.4, fontWeight: 800, textTransform: 'none', fontSize: '1rem', '&:hover': { borderColor: '#2e7d32', background: '#e8f5e9' } }}>
                View on GitHub
              </Button>
            </Box>
            <Grid container spacing={2} sx={{ mt: 4 }}>
              {STATS.map((s) => (
                <Grid item xs={6} sm={3} key={s.label}>
                  <Box sx={{ background: 'rgba(255,255,255,0.85)', borderRadius: '14px', p: 2, textAlign: 'center', border: '1px solid #e8f5e9' }}>
                    <Typography variant="h5" fontWeight={900} sx={{ color: '#9C27B0' }}>{s.value}</Typography>
                    <Typography variant="caption" sx={{ color: '#666', fontWeight: 600 }}>{s.label}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
          <Grid item xs={12} md={5}>
            <Box sx={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
              <Box sx={{ width: { xs: 280, md: 360 }, height: { xs: 280, md: 360 }, borderRadius: '50%', overflow: 'hidden', border: '6px solid #fff', boxShadow: '0 20px 60px rgba(0,0,0,0.18)', background: '#e8f5e9' }}>
                <Box component="img" src="./uploads/hero-bowl.jpg" alt="Nigerian food bowl — jollof rice, grilled chicken, plantain and vegetables" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => { e.currentTarget.style.display = 'none'; }} />
              </Box>
              <Box sx={{ position: 'absolute', bottom: 12, left: '50%', transform: 'translateX(-50%)', background: '#fff', borderRadius: '14px', px: 2.5, py: 1.5, boxShadow: '0 8px 30px rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', gap: 1.5, whiteSpace: 'nowrap' }}>
                <Box sx={{ width: 40, height: 40, borderRadius: '50%', background: '#4CAF50', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                  <PlayArrowIcon />
                </Box>
                <Box>
                  <Typography variant="body2" fontWeight={800} sx={{ color: '#1b5e20', lineHeight: 1.2 }}>Live Demo Below</Typography>
                  <Typography variant="caption" sx={{ color: '#888' }}>Generate your 7-day plan</Typography>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
