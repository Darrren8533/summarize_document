'use client';

import { Paper, Typography, Box } from '@mui/material';
import ReactMarkdown from 'react-markdown';

interface SummaryDisplayProps {
  summary: string;
}

export default function SummaryDisplay({ summary }: SummaryDisplayProps) {
  return (
    <Paper 
      elevation={6} 
      sx={{ 
        p: 4,
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(10px)',
        borderRadius: 3,
        border: '1px solid rgba(102, 126, 234, 0.2)'
      }}
    >
      <Typography 
        variant="h5" 
        gutterBottom 
        fontWeight="bold"
        sx={{
          color: 'primary.main',
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          mb: 3
        }}
      >
        ✨ Summary
      </Typography>
      
      <Box
        sx={{
          mt: 2,
          '& p': { mb: 2, lineHeight: 1.8, fontSize: '1.05rem' },
          '& ul, & ol': { pl: 3, mb: 2 },
          '& li': { mb: 1, lineHeight: 1.7 },
          '& h1, & h2, & h3': { 
            mt: 3, 
            mb: 2, 
            fontWeight: 'bold',
            color: 'primary.main'
          },
          '& code': {
            bgcolor: 'rgba(102, 126, 234, 0.1)',
            p: 0.5,
            borderRadius: 1,
            fontSize: '0.9em',
            color: 'primary.dark',
            fontFamily: 'monospace'
          },
          '& pre': {
            bgcolor: 'rgba(102, 126, 234, 0.05)',
            p: 2,
            borderRadius: 2,
            overflow: 'auto',
            border: '1px solid rgba(102, 126, 234, 0.2)'
          },
        }}
      >
        <ReactMarkdown>{summary}</ReactMarkdown>
      </Box>
    </Paper>
  );
}

