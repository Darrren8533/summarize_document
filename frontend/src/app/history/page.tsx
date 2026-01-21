'use client';

import { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Container,
  CircularProgress,
  Alert,
  TextField,
  InputAdornment,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import HistoryList from '@/components/HistoryList';
import { getHistory, HistoryRecord } from '@/lib/api';

export default function HistoryPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [records, setRecords] = useState<HistoryRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredRecords, setFilteredRecords] = useState<HistoryRecord[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = records.filter(record =>
        record.fileName.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredRecords(filtered);
    } else {
      setFilteredRecords(records);
    }
  }, [searchQuery, records]);

  const loadHistory = async () => {
    try {
      setLoading(true);
      const data = await getHistory();
      setRecords(data.records);
      setFilteredRecords(data.records);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id: string) => {
    setRecords(prev => prev.filter(record => record.id !== id));
    setFilteredRecords(prev => prev.filter(record => record.id !== id));
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '80vh', py: 4 }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 5 }}>
          <Typography 
            variant="h3" 
            component="h1" 
            gutterBottom 
            fontWeight="bold"
            sx={{ 
              color: 'white',
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
              mb: 2
            }}
          >
            📚 Upload History
          </Typography>
          <Typography 
            variant="h6" 
            sx={{ 
              color: 'rgba(255,255,255,0.9)',
              textShadow: '1px 1px 2px rgba(0,0,0,0.2)',
              mb: 4
            }}
          >
            View and manage your previously uploaded documents
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 3, bgcolor: 'rgba(255,255,255,0.95)' }}>
              {error}
            </Alert>
          )}

          {/* Search Box */}
          <TextField
            fullWidth
            variant="outlined"
            placeholder="🔍 Search by file name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{ 
              mb: 4,
              bgcolor: 'rgba(255,255,255,0.95)',
              borderRadius: 2,
              '& .MuiOutlinedInput-root': {
                '&:hover fieldset': {
                  borderColor: 'primary.main',
                },
              }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="primary" />
                </InputAdornment>
              ),
            }}
          />

          {/* History List */}
          {filteredRecords.length === 0 ? (
            <Alert 
              severity="info"
              sx={{ 
                bgcolor: 'rgba(255,255,255,0.95)',
                fontSize: '1.1rem',
                py: 3
              }}
            >
              {searchQuery 
                ? '🔍 No records found matching your search.' 
                : '📭 No upload history yet. Upload your first document to get started!'}
            </Alert>
          ) : (
            <HistoryList records={filteredRecords} onDelete={handleDelete} />
          )}
        </Box>
      </Container>
    </Box>
  );
}

