'use client';

import { useState } from 'react';
import { 
  Box, 
  Typography, 
  Container, 
  Paper, 
  Alert,
  CircularProgress,
  Grid,
  Card,
  CardContent,
  Fade,
  Grow
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import SchoolIcon from '@mui/icons-material/School';
import ChatIcon from '@mui/icons-material/Chat';
import DownloadIcon from '@mui/icons-material/Download';
import HistoryIcon from '@mui/icons-material/History';
import FileUpload from '@/components/FileUpload';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleUploadComplete = (id: string) => {
    router.push(`/summary/${id}`);
  };

  const handleUploadError = (errorMessage: string) => {
    setError(errorMessage);
    setUploading(false);
  };

  const features = [
    { icon: <CloudUploadIcon fontSize="large" />, title: 'Easy Upload', desc: 'Drag & drop PPT or PDF files' },
    { icon: <AutoAwesomeIcon fontSize="large" />, title: 'AI-Powered', desc: 'Gemini AI generates smart summaries' },
    { icon: <SchoolIcon fontSize="large" />, title: 'Role Modes', desc: 'Student & Instructor optimized' },
    { icon: <ChatIcon fontSize="large" />, title: 'Interactive', desc: 'Ask questions about content' },
    { icon: <DownloadIcon fontSize="large" />, title: 'Export', desc: 'Download as PDF or DOCX' },
    { icon: <HistoryIcon fontSize="large" />, title: 'History', desc: 'Access previous summaries' },
  ];

  return (
    <Box sx={{ minHeight: '80vh' }}>
      <Container maxWidth="lg">
        <Fade in timeout={800}>
          <Box sx={{ py: 6, textAlign: 'center' }}>
            <Typography 
              variant="h2" 
              component="h1" 
              gutterBottom 
              fontWeight="bold"
              sx={{ 
                color: 'white',
                textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                mb: 2
              }}
            >
              📚 Welcome to Slide2Notes
            </Typography>
            <Typography 
              variant="h5" 
              sx={{ 
                color: 'rgba(255,255,255,0.95)',
                textShadow: '1px 1px 2px rgba(0,0,0,0.2)',
                mb: 6,
                fontWeight: 300
              }}
            >
              Transform your lecture slides into concise, AI-powered summaries
            </Typography>

            {error && (
              <Alert 
                severity="error" 
                sx={{ mb: 3, maxWidth: 600, mx: 'auto' }} 
                onClose={() => setError(null)}
              >
                {error}
              </Alert>
            )}

            <Grow in timeout={1000}>
              <Paper 
                elevation={8} 
                sx={{ 
                  p: 4, 
                  background: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: 4,
                  maxWidth: 700,
                  mx: 'auto'
                }}
              >
                <FileUpload 
                  onUploadStart={() => setUploading(true)}
                  onUploadComplete={handleUploadComplete}
                  onUploadError={handleUploadError}
                />
              </Paper>
            </Grow>

            {uploading && (
              <Fade in>
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  alignItems: 'center',
                  mt: 4,
                  p: 3,
                  background: 'rgba(255,255,255,0.9)',
                  borderRadius: 3,
                  maxWidth: 400,
                  mx: 'auto'
                }}>
                  <CircularProgress size={30} />
                  <Typography sx={{ ml: 2, fontWeight: 500 }}>
                    Processing your document...
                  </Typography>
                </Box>
              </Fade>
            )}
          </Box>
        </Fade>

        {/* Features Grid */}
        <Box sx={{ mt: 6, mb: 8 }}>
          <Typography 
            variant="h4" 
            align="center" 
            gutterBottom 
            sx={{ 
              color: 'white',
              fontWeight: 'bold',
              mb: 4,
              textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
            }}
          >
            ✨ Features
          </Typography>
          <Grid container spacing={3}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Grow in timeout={1000 + index * 100}>
                  <Card 
                    elevation={6}
                    sx={{ 
                      height: '100%',
                      background: 'rgba(255,255,255,0.95)',
                      transition: 'transform 0.3s, box-shadow 0.3s',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 12px 24px rgba(0,0,0,0.2)'
                      }
                    }}
                  >
                    <CardContent sx={{ textAlign: 'center', p: 3 }}>
                      <Box sx={{ 
                        color: 'primary.main', 
                        mb: 2,
                        '& svg': { fontSize: 50 }
                      }}>
                        {feature.icon}
                      </Box>
                      <Typography variant="h6" gutterBottom fontWeight="bold">
                        {feature.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {feature.desc}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grow>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}

