import { Box, Container, Typography, Grid, Card, CardContent, Chip, Button, Avatar } from '@mui/material';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import PieChartIcon from '@mui/icons-material/PieChart';
import LocalDiningIcon from '@mui/icons-material/LocalDining';
import FavoriteIcon from '@mui/icons-material/Favorite';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import WebIcon from '@mui/icons-material/Web';
import StorageIcon from '@mui/icons-material/Storage';
import PsychologyIcon from '@mui/icons-material/Psychology';

export function About() {
  return (
    <Box id="about" sx={{ py: { xs: 6, md: 9 }, background: '#fff' }}>
      <Container maxWidth="lg">
        <Grid container spacing={5} alignItems="center">
          <Grid item xs={12} md={6}>
            <Chip label="THE PROBLEM" sx={{ background: '#f3e5f5', color: '#7b1fa2', fontWeight: 800, mb: 2 }} />
            <Typography variant="h4" fontWeight={900} sx={{ color: '#1b5e20', letterSpacing: '-0.5px' }}>Nigerians deserve healthy eating that still tastes like home.</Typography>
            <Typography variant="body1" sx={{ color: '#555', mt: 2, lineHeight: 1.8 }}>
              Most meal-planning apps are built around foreign foods — salads, quinoa, and dishes Nigerians rarely eat. That makes healthy eating feel foreign, expensive, and unsustainable.
            </Typography>
            <Typography variant="body1" sx={{ color: '#555', mt: 1.5, lineHeight: 1.8 }}>
              <strong>ChopWell</strong> flips that: every meal, every plan, every nutrition fact is built around the dishes we grew up with — from pounded yam and egusi to moi moi, ofada rice, and suya. Healthy food that is proudly Nigerian.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Grid container spacing={2}>
              {[
                { title: 'The Challenge', text: 'Foreign-focused apps ignore local cuisine, portion sizes, and Nigerian food culture.' },
                { title: 'The Solution', text: 'A meal planner with a Nigerian dish database and accurate local nutrition data.' },
                { title: 'The Impact', text: 'Healthier choices without giving up the foods Nigerians love — sustainable for life.' },
              ].map((c, i) => (
                <Grid item xs={12} key={c.title}>
                  <Card sx={{ borderRadius: '16px', border: i === 1 ? '2px solid #4CAF50' : '1px solid #e0e0e0', background: i === 1 ? '#e8f5e9' : '#fafafa' }}>
                    <CardContent sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                      <Avatar sx={{ background: i === 1 ? '#4CAF50' : '#9C27B0', fontWeight: 900 }}>{i + 1}</Avatar>
                      <Box>
                        <Typography variant="h6" fontWeight={800} sx={{ color: '#1b5e20' }}>{c.title}</Typography>
                        <Typography variant="body2" sx={{ color: '#555', mt: 0.5, lineHeight: 1.6 }}>{c.text}</Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

const FEATURES = [
  { icon: <RestaurantMenuIcon />, title: 'Nigerian Meal Plans', text: 'Auto-generated 7-day plans using only Nigerian dishes, matched to your health goal.' },
  { icon: <PieChartIcon />, title: 'Full Nutrition Tracking', text: 'Calories, protein, carbs, fat and fibre for every dish — no guesswork.' },
  { icon: <LocalDiningIcon />, title: '20+ Local Dishes', text: 'Jollof, egusi, pounded yam, moi moi, suya, ofada rice and more, with regional info.' },
  { icon: <FavoriteIcon />, title: 'Health Goals', text: 'Weight loss, maintenance, and muscle gain plans with tailored calorie targets.' },
  { icon: <WaterDropIcon />, title: 'Water & Wellness', text: 'Hydration goals adjusted for Nigerian climate, plus activity and weight tracking.' },
  { icon: <FitnessCenterIcon />, title: 'Portion Guidance', text: 'Nigerian portion sizes — wraps, cups, and plates — so you eat right, not less.' },
];

export function Features() {
  return (
    <Box id="features" sx={{ py: { xs: 6, md: 9 }, background: 'linear-gradient(180deg,#f1f8e9 0%,#ffffff 100%)' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <Chip label="KEY FEATURES" sx={{ background: '#e8f5e9', color: '#2e7d32', fontWeight: 800, mb: 2 }} />
          <Typography variant="h4" fontWeight={900} sx={{ color: '#1b5e20' }}>Everything you need to eat well</Typography>
          <Typography variant="body1" sx={{ color: '#666', mt: 1.5, maxWidth: 620, mx: 'auto' }}>ChopWell combines a Nigerian food database, smart planning, and wellness tracking in one simple app.</Typography>
        </Box>
        <Grid container spacing={3}>
          {FEATURES.map((f) => (
            <Grid item xs={12} sm={6} md={4} key={f.title}>
              <Card sx={{ height: '100%', borderRadius: '18px', border: '1px solid #e8f5e9', transition: 'all .25s', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 12px 32px rgba(0,0,0,0.10)' } }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ width: 52, height: 52, borderRadius: '14px', background: 'linear-gradient(135deg,#4CAF50,#2e7d32)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>{f.icon}</Box>
                  <Typography variant="h6" fontWeight={800} sx={{ color: '#1b5e20' }}>{f.title}</Typography>
                  <Typography variant="body2" sx={{ color: '#666', mt: 1, lineHeight: 1.7 }}>{f.text}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export function HowItWorks() {
  const steps = [
    { n: '01', title: 'Pick your goal', text: 'Lose weight, maintain, or gain muscle — ChopWell sets your daily calorie target.' },
    { n: '02', title: 'Get your 7-day plan', text: 'Instantly receive a full week of Nigerian meals with nutrition totals for every day.' },
    { n: '03', title: 'Eat, track & thrive', text: 'Follow the plan, log your meals, and watch your nutrition stay balanced.' },
  ];
  return (
    <Box id="how" sx={{ py: { xs: 6, md: 9 }, background: '#1b5e20', color: '#fff' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <Chip label="HOW IT WORKS" sx={{ background: 'rgba(255,255,255,0.15)', color: '#fff', fontWeight: 800, mb: 2 }} />
          <Typography variant="h4" fontWeight={900}>Healthy Nigerian eating in 3 steps</Typography>
        </Box>
        <Grid container spacing={3}>
          {steps.map((s) => (
            <Grid item xs={12} md={4} key={s.n}>
              <Box sx={{ background: 'rgba(255,255,255,0.08)', borderRadius: '18px', p: 3.5, border: '1px solid rgba(255,255,255,0.15)', height: '100%' }}>
                <Typography variant="h2" fontWeight={900} sx={{ color: '#a5d6a7', lineHeight: 1 }}>{s.n}</Typography>
                <Typography variant="h6" fontWeight={800} sx={{ mt: 1.5 }}>{s.title}</Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mt: 1, lineHeight: 1.7 }}>{s.text}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Button href="#planner" variant="contained" size="large" sx={{ background: '#fff', color: '#1b5e20', borderRadius: '28px', px: 4, py: 1.4, fontWeight: 800, textTransform: 'none', '&:hover': { background: '#e8f5e9' } }}>Generate My Plan →</Button>
        </Box>
      </Container>
    </Box>
  );
}

const TECH = [
  { icon: <WebIcon />, name: 'React + Vite', role: 'Web portfolio & demo', desc: 'Fast, modern frontend for the ChopWell web experience.' },
  { icon: <SmartphoneIcon />, name: 'React Native + Expo', role: 'Mobile app', desc: 'Cross-platform iOS & Android app with offline support.' },
  { icon: <StorageIcon />, name: 'Redux Toolkit', role: 'State management', desc: 'Predictable state for food logs, health metrics, and plans.' },
  { icon: <PsychologyIcon />, name: 'Nutrition Engine', role: 'Meal planning logic', desc: 'Goal-based calorie & macro calculations for Nigerian dishes.' },
];

export function TechStack() {
  return (
    <Box id="tech" sx={{ py: { xs: 6, md: 9 }, background: '#fff' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <Chip label="TECH STACK" sx={{ background: '#f3e5f5', color: '#7b1fa2', fontWeight: 800, mb: 2 }} />
          <Typography variant="h4" fontWeight={900} sx={{ color: '#1b5e20' }}>Built with modern tools</Typography>
          <Typography variant="body1" sx={{ color: '#666', mt: 1.5, maxWidth: 600, mx: 'auto' }}>ChopWell ships as both a web demo and a mobile app from one codebase philosophy.</Typography>
        </Box>
        <Grid container spacing={3}>
          {TECH.map((t) => (
            <Grid item xs={12} sm={6} md={3} key={t.name}>
              <Card sx={{ height: '100%', borderRadius: '18px', border: '1px solid #eee', textAlign: 'center' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ width: 56, height: 56, borderRadius: '50%', background: '#f3e5f5', color: '#9C27B0', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 2 }}>{t.icon}</Box>
                  <Typography variant="h6" fontWeight={800} sx={{ color: '#1b5e20' }}>{t.name}</Typography>
                  <Chip label={t.role} size="small" sx={{ mt: 1, background: '#e8f5e9', color: '#2e7d32', fontWeight: 700 }} />
                  <Typography variant="body2" sx={{ color: '#666', mt: 1.5, lineHeight: 1.6 }}>{t.desc}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Box sx={{ mt: 4, background: '#fafafa', borderRadius: '16px', p: 3, border: '1px solid #eee' }}>
          <Typography variant="subtitle1" fontWeight={800} sx={{ color: '#1b5e20', mb: 1.5 }}>Also in the stack</Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {['Material UI', 'React Router', 'AsyncStorage', 'Expo Camera', 'Barcode Scanner', 'Firebase-ready', 'GitHub Pages'].map((x) => (
              <Chip key={x} label={x} variant="outlined" sx={{ fontWeight: 600 }} />
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export function Author() {
  return (
    <Box id="author" sx={{ py: { xs: 6, md: 9 }, background: 'linear-gradient(135deg,#e8f5e9 0%,#f3e5f5 100%)' }}>
      <Container maxWidth="md">
        <Card sx={{ borderRadius: '24px', overflow: 'hidden', boxShadow: '0 16px 48px rgba(0,0,0,0.10)' }}>
          <Box sx={{ background: 'linear-gradient(135deg,#4CAF50,#2e7d32)', p: 4, color: '#fff', textAlign: 'center' }}>
            <Avatar sx={{ width: 88, height: 88, mx: 'auto', background: '#fff', color: '#1b5e20', fontSize: '2.2rem', fontWeight: 900, border: '4px solid rgba(255,255,255,0.5)' }}>E</Avatar>
            <Typography variant="h5" fontWeight={900} sx={{ mt: 2 }}>Evelyn</Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>@Evelyn2776 · Developer & Health Tech Builder</Typography>
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', mt: 2, flexWrap: 'wrap' }}>
              <Chip label="🇳🇬 Nigeria" sx={{ background: 'rgba(255,255,255,0.2)', color: '#fff', fontWeight: 700 }} />
              <Chip label="ChopWell Creator" sx={{ background: 'rgba(255,255,255,0.2)', color: '#fff', fontWeight: 700 }} />
            </Box>
          </Box>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="body1" sx={{ color: '#444', lineHeight: 1.8, textAlign: 'center' }}>
              I built ChopWell because I believe healthy eating should celebrate Nigerian food — not replace it. This portfolio showcases the project, its nutrition engine, and a live meal-planning demo you can try right now.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', mt: 3, flexWrap: 'wrap' }}>
              <Button href="https://github.com/Evelyn2776" target="_blank" rel="noreferrer" variant="contained" startIcon={<GitHubIcon />} sx={{ background: '#1b5e20', '&:hover': { background: '#2e7d32' }, borderRadius: '24px', textTransform: 'none', fontWeight: 800, px: 3 }}>
                github.com/Evelyn2776
              </Button>
              <Button href="https://github.com/Evelyn2776/Health_Demo" target="_blank" rel="noreferrer" variant="outlined" endIcon={<OpenInNewIcon />} sx={{ borderColor: '#9C27B0', color: '#9C27B0', borderRadius: '24px', textTransform: 'none', fontWeight: 800, px: 3 }}>
                Health_Demo Repo
              </Button>
            </Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center', mt: 3 }}>
              {['React', 'React Native', 'JavaScript', 'UI Design', 'Health Tech', 'Nigerian Cuisine'].map((s) => (
                <Chip key={s} label={s} size="small" sx={{ background: '#f3e5f5', color: '#7b1fa2', fontWeight: 700 }} />
              ))}
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

export function Footer() {
  return (
    <Box sx={{ background: '#1b5e20', color: '#fff', py: 5 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={5}>
            <Typography variant="h6" fontWeight={900}>Chop<span style={{ color: '#ce93d8' }}>Well</span> — Portfolio</Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)', mt: 1, lineHeight: 1.7 }}>Healthy Nigerian meal planning, built with love in Nigeria. Eat Nigerian. Eat Smart. Live Well.</Typography>
            <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
              <Button href="https://github.com/Evelyn2776/Health_Demo" target="_blank" rel="noreferrer" size="small" startIcon={<GitHubIcon />} sx={{ color: '#fff', border: '1px solid rgba(255,255,255,0.4)', borderRadius: '20px', textTransform: 'none', fontWeight: 700 }}>GitHub Repo</Button>
              <Button href="https://github.com/Evelyn2776" target="_blank" rel="noreferrer" size="small" sx={{ color: '#fff', border: '1px solid rgba(255,255,255,0.4)', borderRadius: '20px', textTransform: 'none', fontWeight: 700 }}>Profile</Button>
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 1.5, letterSpacing: 1 }}>EXPLORE</Typography>
            {['#about', '#features', '#planner', '#dishes', '#tech'].map((h) => (
              <Box key={h}><Button href={h} sx={{ color: 'rgba(255,255,255,0.8)', textTransform: 'none', fontWeight: 500, p: 0, minHeight: 0, mb: 0.5 }}>{h.replace('#', '').replace('-', ' ').toUpperCase()}</Button></Box>
            ))}
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 1.5, letterSpacing: 1 }}>NOTE</Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>Nutrition values are estimates per standard serving for demo purposes. Consult a registered dietitian for personalised medical advice.</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 2 }}>
              <CheckCircleIcon sx={{ fontSize: 16, color: '#a5d6a7' }} />
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>Built by Evelyn · Hosted on GitHub Pages</Typography>
            </Box>
          </Grid>
        </Grid>
        <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.15)', mt: 4, pt: 3, textAlign: 'center' }}>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>© {new Date().getFullYear()} ChopWell Portfolio · github.com/Evelyn2776/Health_Demo</Typography>
        </Box>
      </Container>
    </Box>
  );
}
