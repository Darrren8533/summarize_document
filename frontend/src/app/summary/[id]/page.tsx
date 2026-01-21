'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import {
  Box,
  Typography,
  Paper,
  CircularProgress,
  Alert,
  Chip,
  Divider,
  Grid,
} from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import PersonIcon from '@mui/icons-material/Person';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import SummaryDisplay from '@/components/SummaryDisplay';
import ChatDialog from '@/components/ChatDialog';
import ExportButton from '@/components/ExportButton';
import { getSummary, SummaryResponse } from '@/lib/api';

export default function SummaryPage() {
  const params = useParams();
  const id = params.id as string;
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [summaryData, setSummaryData] = useState<SummaryResponse | null>(null);

  useEffect(() => {
    if (id) {
      loadSummary();
    }
  }, [id]);

  const loadSummary = async () => {
    try {
      setLoading(true);
      const data = await getSummary(id);
      setSummaryData(data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load summary');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error || !summaryData) {
    return (
      <Alert severity="error">
        {error || 'Summary not found'}
      </Alert>
    );
  }

  return (
    <Box sx={{ py: 3 }}>
      {/* Header */}
      <Paper 
        elevation={6} 
        sx={{ 
          p: 4, 
          mb: 4,
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(10px)',
          borderRadius: 3,
          border: '1px solid rgba(102, 126, 234, 0.2)'
        }}
      >
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={8}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <DescriptionIcon sx={{ mr: 2, fontSize: 40, color: 'primary.main' }} />
              <Typography variant="h4" fontWeight="bold" color="primary.main">
                {summaryData.fileName}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mt: 2 }}>
              <Chip
                icon={<PersonIcon />}
                label={`${summaryData.role === 'student' ? '👨‍🎓 Student' : '👨‍🏫 Instructor'} Mode`}
                sx={{
                  background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  fontWeight: 600,
                  px: 1
                }}
              />
              <Chip
                icon={<CalendarTodayIcon />}
                label={new Date(summaryData.uploadDate).toLocaleDateString()}
                variant="outlined"
                color="primary"
                sx={{ fontWeight: 500 }}
              />
              {summaryData.documentInfo?.pages && (
                <Chip
                  label={`📄 ${summaryData.documentInfo.pages} pages`}
                  variant="outlined"
                  color="primary"
                  sx={{ fontWeight: 500 }}
                />
              )}
              {summaryData.documentInfo?.wordCount && (
                <Chip
                  label={`📝 ${summaryData.documentInfo.wordCount} words`}
                  variant="outlined"
                  color="primary"
                  sx={{ fontWeight: 500 }}
                />
              )}
            </Box>
          </Grid>
          <Grid item xs={12} md={4} sx={{ textAlign: { md: 'right' } }}>
            <ExportButton summaryId={id} fileName={summaryData.fileName} />
          </Grid>
        </Grid>
      </Paper>

      {/* Summary Content */}
      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <SummaryDisplay summary={summaryData.summary} />
        </Grid>
        
        <Grid item xs={12} lg={4}>
          <ChatDialog summaryId={id} initialHistory={summaryData.chatHistory} />
        </Grid>
      </Grid>
    </Box>
  );
}

