'use client';

import { useState } from 'react';
import {
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  CircularProgress,
  Snackbar,
  Alert,
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';
import { exportSummary } from '@/lib/api';

interface ExportButtonProps {
  summaryId: string;
  fileName: string;
}

export default function ExportButton({ summaryId, fileName }: ExportButtonProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [exporting, setExporting] = useState(false);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleExport = async (format: 'pdf' | 'docx') => {
    handleClose();
    setExporting(true);

    try {
      const blob = await exportSummary(summaryId, format);
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      // Set filename
      const baseFileName = fileName.replace(/\.[^/.]+$/, '');
      link.download = `${baseFileName}_summary.${format}`;
      
      // Trigger download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up
      window.URL.revokeObjectURL(url);
      
      setSnackbar({
        open: true,
        message: `Successfully exported as ${format.toUpperCase()}`,
        severity: 'success',
      });
    } catch (error: any) {
      setSnackbar({
        open: true,
        message: error.response?.data?.error || 'Failed to export',
        severity: 'error',
      });
    } finally {
      setExporting(false);
    }
  };

  return (
    <>
      <Button
        variant="contained"
        size="large"
        startIcon={exporting ? <CircularProgress size={20} color="inherit" /> : <DownloadIcon />}
        onClick={handleClick}
        disabled={exporting}
        sx={{
          background: 'linear-gradient(90deg, #56ab2f 0%, #a8e063 100%)',
          color: 'white',
          fontWeight: 'bold',
          px: 4,
          py: 1.5,
          borderRadius: 2,
          textTransform: 'none',
          fontSize: '1rem',
          boxShadow: '0 4px 12px rgba(86, 171, 47, 0.3)',
          '&:hover': {
            background: 'linear-gradient(90deg, #4a9628 0%, #91c957 100%)',
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 16px rgba(86, 171, 47, 0.4)',
          },
          '&:disabled': {
            background: 'linear-gradient(90deg, #888 0%, #aaa 100%)',
          }
        }}
      >
        {exporting ? 'Exporting...' : 'Export Summary'}
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        <MenuItem onClick={() => handleExport('pdf')}>
          <ListItemIcon>
            <PictureAsPdfIcon fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Export as PDF</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleExport('docx')}>
          <ListItemIcon>
            <DescriptionIcon fontSize="small" color="primary" />
          </ListItemIcon>
          <ListItemText>Export as DOCX</ListItemText>
        </MenuItem>
      </Menu>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}

