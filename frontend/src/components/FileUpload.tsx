'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import {
  Box,
  Button,
  Typography,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Paper,
  Alert,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { uploadFile } from '@/lib/api';

interface FileUploadProps {
  onUploadStart?: () => void;
  onUploadComplete?: (id: string) => void;
  onUploadError?: (error: string) => void;
}

export default function FileUpload({ 
  onUploadStart, 
  onUploadComplete, 
  onUploadError 
}: FileUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [role, setRole] = useState<'student' | 'instructor'>('student');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setSelectedFile(acceptedFiles[0]);
      setError(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.ms-powerpoint': ['.ppt'],
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
    },
    maxFiles: 1,
    maxSize: 20 * 1024 * 1024, // 20MB
  });

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Please select a file first');
      return;
    }

    setUploading(true);
    setError(null);
    
    if (onUploadStart) {
      onUploadStart();
    }

    try {
      const response = await uploadFile(selectedFile, role);
      
      if (response.success && onUploadComplete) {
        onUploadComplete(response.id);
      }
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || err.message || 'Failed to upload file';
      setError(errorMessage);
      
      if (onUploadError) {
        onUploadError(errorMessage);
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Upload Your Slides
      </Typography>

      {/* Role Selection */}
      <FormControl component="fieldset" sx={{ mb: 3 }}>
        <FormLabel component="legend">Select Your Role</FormLabel>
        <RadioGroup
          row
          value={role}
          onChange={(e) => setRole(e.target.value as 'student' | 'instructor')}
        >
          <FormControlLabel 
            value="student" 
            control={<Radio />} 
            label="👨‍🎓 Student (Concise notes)" 
          />
          <FormControlLabel 
            value="instructor" 
            control={<Radio />} 
            label="👨‍🏫 Instructor (Detailed analysis)" 
          />
        </RadioGroup>
      </FormControl>

      {/* Dropzone */}
      <Paper
        {...getRootProps()}
        elevation={isDragActive ? 8 : 2}
        sx={{
          p: 5,
          border: '3px dashed',
          borderColor: isDragActive ? 'primary.main' : 'grey.300',
          bgcolor: isDragActive ? 'rgba(102, 126, 234, 0.05)' : 'background.paper',
          cursor: 'pointer',
          textAlign: 'center',
          transition: 'all 0.3s ease',
          borderRadius: 3,
          '&:hover': {
            borderColor: 'primary.main',
            bgcolor: 'rgba(102, 126, 234, 0.05)',
            transform: 'scale(1.02)',
            boxShadow: '0 8px 24px rgba(102, 126, 234, 0.15)',
          },
        }}
      >
        <input {...getInputProps()} />
        <CloudUploadIcon 
          sx={{ 
            fontSize: 80, 
            color: 'primary.main', 
            mb: 2,
            animation: isDragActive ? 'bounce 0.5s infinite' : 'none',
            '@keyframes bounce': {
              '0%, 100%': { transform: 'translateY(0)' },
              '50%': { transform: 'translateY(-10px)' },
            }
          }} 
        />
        {isDragActive ? (
          <Typography variant="h6" color="primary.main" fontWeight="bold">
            Drop the file here! 🎯
          </Typography>
        ) : (
          <>
            <Typography variant="h5" gutterBottom fontWeight="600" color="primary.main">
              Drag & drop your file here
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ my: 1 }}>
              or click to browse your computer
            </Typography>
            <Typography 
              variant="caption" 
              display="block" 
              sx={{ 
                mt: 2,
                p: 1,
                bgcolor: 'rgba(102, 126, 234, 0.08)',
                borderRadius: 1,
                fontWeight: 500
              }}
            >
              📄 Supported: PDF, PPT, PPTX | 📦 Max size: 20MB
            </Typography>
          </>
        )}
      </Paper>

      {/* Selected File */}
      {selectedFile && (
        <Alert severity="info" sx={{ mt: 2 }}>
          Selected: <strong>{selectedFile.name}</strong> ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
        </Alert>
      )}

      {/* Error Message */}
      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      {/* Upload Button */}
      <Button
        variant="contained"
        size="large"
        fullWidth
        onClick={handleUpload}
        disabled={!selectedFile || uploading}
        sx={{ mt: 3 }}
      >
        {uploading ? 'Processing...' : 'Generate Summary'}
      </Button>
    </Box>
  );
}

