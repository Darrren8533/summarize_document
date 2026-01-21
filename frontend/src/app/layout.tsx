'use client';

import { Inter } from 'next/font/google';
import './globals.css';
import { AppBar, Toolbar, Typography, Container, Box, Button } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import HistoryIcon from '@mui/icons-material/History';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>Slide2Notes - AI-Powered Slide Summarizer</title>
        <meta name="description" content="Transform your PowerPoint and PDF slides into concise, summarized notes" />
      </head>
      <body className={inter.className}>
        <AppBar 
          position="static" 
          elevation={0}
          sx={{ 
            background: 'linear-gradient(90deg, rgba(102,126,234,0.95) 0%, rgba(118,75,162,0.95) 100%)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <Toolbar>
            <Typography 
              variant="h5" 
              component="div" 
              sx={{ 
                flexGrow: 1, 
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}
            >
              <Link href="/" style={{ textDecoration: 'none', color: 'white', display: 'flex', alignItems: 'center', gap: 8 }}>
                📚 Slide2Notes
              </Link>
            </Typography>
            <Button 
              color="inherit" 
              component={Link} 
              href="/"
              startIcon={<HomeIcon />}
              sx={{ 
                mx: 1,
                '&:hover': { 
                  background: 'rgba(255,255,255,0.15)',
                  transform: 'translateY(-2px)'
                }
              }}
            >
              Upload
            </Button>
            <Button 
              color="inherit" 
              component={Link} 
              href="/history"
              startIcon={<HistoryIcon />}
              sx={{ 
                mx: 1,
                '&:hover': { 
                  background: 'rgba(255,255,255,0.15)',
                  transform: 'translateY(-2px)'
                }
              }}
            >
              History
            </Button>
          </Toolbar>
        </AppBar>
        
        <Box sx={{ minHeight: 'calc(100vh - 180px)' }}>
          {children}
        </Box>
        
        <Box
          component="footer"
          sx={{
            py: 3,
            px: 2,
            mt: 'auto',
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            textAlign: 'center',
            borderTop: '1px solid rgba(255,255,255,0.2)'
          }}
        >
          <Typography variant="body2" sx={{ color: 'white', fontWeight: 500 }}>
            Slide2Notes © 2026 - AI-Powered Learning Assistant ✨
          </Typography>
        </Box>
      </body>
    </html>
  );
}

