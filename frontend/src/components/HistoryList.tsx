'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Grid,
  Chip,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';
import DescriptionIcon from '@mui/icons-material/Description';
import { useRouter } from 'next/navigation';
import { HistoryRecord, deleteHistoryRecord } from '@/lib/api';

interface HistoryListProps {
  records: HistoryRecord[];
  onDelete?: (id: string) => void;
}

export default function HistoryList({ records, onDelete }: HistoryListProps) {
  const router = useRouter();
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; recordId: string | null }>({
    open: false,
    recordId: null,
  });
  const [deleting, setDeleting] = useState(false);

  const handleView = (id: string) => {
    router.push(`/summary/${id}`);
  };

  const handleDeleteClick = (id: string) => {
    setDeleteDialog({ open: true, recordId: id });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteDialog.recordId) return;

    setDeleting(true);
    try {
      await deleteHistoryRecord(deleteDialog.recordId);
      
      if (onDelete) {
        onDelete(deleteDialog.recordId);
      }
      
      setDeleteDialog({ open: false, recordId: null });
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete record');
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialog({ open: false, recordId: null });
  };

  return (
    <>
      <Grid container spacing={3}>
        {records.map((record) => (
          <Grid item xs={12} sm={6} md={4} key={record.id}>
            <Card
              elevation={4}
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                background: 'rgba(255,255,255,0.95)',
                borderRadius: 3,
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                border: '1px solid rgba(102, 126, 234, 0.1)',
                '&:hover': {
                  transform: 'translateY(-8px) scale(1.02)',
                  boxShadow: '0 12px 32px rgba(102, 126, 234, 0.3)',
                  border: '1px solid rgba(102, 126, 234, 0.3)',
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <DescriptionIcon color="primary" sx={{ mr: 1 }} />
                  <Typography variant="h6" component="div" noWrap>
                    {record.fileName}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                  <Chip
                    size="small"
                    label={record.fileType.toUpperCase()}
                    color="primary"
                    variant="outlined"
                  />
                  <Chip
                    size="small"
                    label={record.role === 'student' ? '👨‍🎓 Student' : '👨‍🏫 Instructor'}
                    variant="outlined"
                  />
                </Box>

                <Typography variant="body2" color="text.secondary" gutterBottom>
                  📅 {new Date(record.uploadDate).toLocaleDateString()}
                </Typography>

                {record.pages && (
                  <Typography variant="body2" color="text.secondary">
                    📄 {record.pages} pages
                  </Typography>
                )}

                {record.wordCount && (
                  <Typography variant="body2" color="text.secondary">
                    📝 {record.wordCount} words
                  </Typography>
                )}
              </CardContent>

              <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2, pt: 0 }}>
                <Button
                  size="medium"
                  variant="contained"
                  startIcon={<VisibilityIcon />}
                  onClick={() => handleView(record.id)}
                  sx={{
                    borderRadius: 2,
                    textTransform: 'none',
                    fontWeight: 600,
                    px: 2.5,
                    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                    '&:hover': {
                      background: 'linear-gradient(90deg, #5568d3 0%, #63408a 100%)',
                      transform: 'scale(1.05)',
                    }
                  }}
                >
                  View
                </Button>
                <Button
                  size="medium"
                  color="error"
                  variant="outlined"
                  startIcon={<DeleteIcon />}
                  onClick={() => handleDeleteClick(record.id)}
                  sx={{
                    borderRadius: 2,
                    textTransform: 'none',
                    fontWeight: 600,
                    '&:hover': {
                      transform: 'scale(1.05)',
                      bgcolor: 'error.main',
                      color: 'white',
                    }
                  }}
                >
                  Delete
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialog.open} onClose={handleDeleteCancel}>
        <DialogTitle>Delete Record?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this record? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel} disabled={deleting}>
            Cancel
          </Button>
          <Button onClick={handleDeleteConfirm} color="error" disabled={deleting} autoFocus>
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

