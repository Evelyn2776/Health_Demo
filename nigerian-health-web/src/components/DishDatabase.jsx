import { useMemo, useState } from 'react';
import { Box, Container, Typography, Chip, Grid, Card, CardContent, TextField, InputAdornment, ToggleButton, ToggleButtonGroup } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { NIGERIAN_DISHES } from '../data/nigerianDishes';

const CATEGORIES = ['All', 'Main', 'Soup', 'Swallow', 'Snack'];

function scoreColor(score) {
  if (score >= 8.5) return '#2e7d32';
  if (score >= 7) return '#4CAF50';
  if (score >= 6) return '#FF9800';
  return '#e53935';
}

export default function DishDatabase() {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');

  const filtered = useMemo(() => {
    return NIGERIAN_DISHES.filter((d) => {
      const matchesCat = cat === 'All' || d.category === cat;
      const q = query.trim().toLowerCase();
      const matchesQ = !q || d.name.toLowerCase().includes(q) || d.tags.join(' ').includes(q) || d.region.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [query, cat]);

  return (
    <Box id="dishes" sx={{ py: { xs: 6, md: 9 }, background: '#fff' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Chip label="NIGERIAN DISH DATABASE" sx={{ background: '#e8f5e9', color: '#2e7d32', fontWeight: 800, mb: 2 }} />
          <Typography variant="h4" fontWeight={900} sx={{ color: '#1b5e20' }}>20+ Nigerian dishes, fully analysed</Typography>
          <Typography variant="body1" sx={{ color: '#666', mt: 1.5, maxWidth: 620, mx: 'auto' }}>
            Search the database behind ChopWell — every dish with calories, macros, vitamins, and a health score.
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center', alignItems: 'center', mb: 4 }}>
          <TextField
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search jollof, egusi, swallow…"
            size="small"
            sx={{ minWidth: 280, background: '#fff', borderRadius: '12px', '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
            InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: '#888' }} /></InputAdornment> }}
          />
          <ToggleButtonGroup
            exclusive
            value={cat}
            onChange={(_, v) => { if (v) setCat(v); }}
            size="small"
            sx={{ background: '#fafafa', borderRadius: '12px', p: 0.5, '& .MuiToggleButton-root': { border: 0, borderRadius: '10px', px: 2, textTransform: 'none', fontWeight: 700, color: '#666' }, '& .Mui-selected': { background: '#1b5e20', color: '#fff' } }}
          >
            {CATEGORIES.map((c) => <ToggleButton key={c} value={c}>{c}</ToggleButton>)}
          </ToggleButtonGroup>
          <Chip label={`${filtered.length} dishes`} sx={{ fontWeight: 800, background: '#f3e5f5', color: '#7b1fa2' }} />
        </Box>

        {filtered.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 6 }}>
            <Typography variant="h6" sx={{ color: '#888' }}>No dishes found for “{query}”</Typography>
            <Typography variant="body2" sx={{ color: '#aaa', mt: 1 }}>Try “rice”, “soup”, “swallow”, or clear the search.</Typography>
          </Box>
        ) : (
          <Grid container spacing={2.5}>
            {filtered.map((d) => (
              <Grid item xs={12} sm={6} md={4} key={d.id}>
                <Card sx={{ height: '100%', borderRadius: '18px', border: '1px solid #eee', transition: 'all .25s', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 12px 32px rgba(0,0,0,0.10)' } }}>
                  <CardContent sx={{ p: 2.5 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                      <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                        <Box sx={{ fontSize: '2rem' }}>{d.emoji}</Box>
                        <Box>
                          <Typography variant="h6" fontWeight={800} sx={{ color: '#1b5e20', lineHeight: 1.2 }}>{d.name}</Typography>
                          <Typography variant="caption" sx={{ color: '#888' }}>{d.region} · {d.serving}</Typography>
                        </Box>
                      </Box>
                      <Box sx={{ textAlign: 'center', background: '#fafafa', borderRadius: '10px', px: 1.2, py: 0.8, minWidth: 52 }}>
                        <Typography variant="h6" fontWeight={900} sx={{ color: scoreColor(d.healthScore), lineHeight: 1 }}>{d.healthScore}</Typography>
                        <Typography variant="caption" sx={{ color: '#999', fontSize: '0.6rem', fontWeight: 700 }}>HEALTH</Typography>
                      </Box>
                    </Box>
                    <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.6, minHeight: 60 }}>{d.description}</Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', my: 1.5 }}>
                      <Chip label={d.category} size="small" sx={{ background: '#e8f5e9', color: '#2e7d32', fontWeight: 700 }} />
                      {d.vitamins.slice(0, 2).map((v) => <Chip key={v} label={v} size="small" variant="outlined" sx={{ fontWeight: 600 }} />)}
                    </Box>
                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 1, background: '#fafafa', borderRadius: '12px', p: 1.5, textAlign: 'center' }}>
                      {[
                        { l: 'Kcal', v: d.calories },
                        { l: 'Protein', v: `${d.protein}g` },
                        { l: 'Carbs', v: `${d.carbs}g` },
                        { l: 'Fat', v: `${d.fat}g` },
                        { l: 'Fibre', v: `${d.fiber}g` },
                      ].map((n) => (
                        <Box key={n.l}>
                          <Typography variant="body2" fontWeight={800} sx={{ color: '#1b5e20' }}>{n.v}</Typography>
                          <Typography variant="caption" sx={{ color: '#999', fontSize: '0.62rem', fontWeight: 700 }}>{n.l.toUpperCase()}</Typography>
                        </Box>
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
}
