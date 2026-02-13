const express = require('express');
const multer = require('multer');
const axios = require('axios');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB limit
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|webp/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);

        if (mimetype && extname) {
            return cb(null, true);
        } else {
            console.log('Blocked file upload:', file.originalname, file.mimetype);
            const error = new Error('Only image files (JPEG, PNG, WebP) are allowed!');
            error.statusCode = 400;
            cb(error);
        }
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'ClearCut API is running' });
});

// Background removal endpoint
app.post('/api/remove-bg', upload.single('image'), async (req, res) => {
    try {
        // Validate file upload
        if (!req.file) {
            return res.status(400).json({
                error: 'No image file provided',
                message: 'Please upload an image file'
            });
        }

        // Validate API key
        if (!process.env.REMOVE_BG_API_KEY) {
            return res.status(500).json({
                error: 'API key not configured',
                message: 'Remove.bg API key is missing. Please configure it in .env file'
            });
        }

        const imagePath = req.file.path;

        // Call remove.bg API
        console.log('Processing image:', imagePath);

        const response = await axios({
            method: 'post',
            url: 'https://api.remove.bg/v1.0/removebg',
            data: {
                image_file_b64: fs.readFileSync(imagePath).toString('base64'),
                size: 'auto'
            },
            headers: {
                'X-Api-Key': process.env.REMOVE_BG_API_KEY,
                'Content-Type': 'application/json'
            },
            responseType: 'arraybuffer',
            timeout: 30000 // 30 seconds timeout
        });

        console.log('Remove.bg API success');

        // Clean up uploaded file
        fs.unlinkSync(imagePath);

        // Send processed image as binary response
        res.set('Content-Type', 'image/png');
        res.set('Content-Disposition', 'attachment; filename="removed-bg.png"');
        res.send(Buffer.from(response.data));

    } catch (error) {
        // Clean up uploaded file if it exists
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }

        console.error('Error removing background:', error.message);
        if (error.response) {
            console.error('API Error Response:', error.response.status, error.response.data.toString());
        }

        // Handle specific error cases
        if (error.response) {
            const statusCode = error.response.status;

            if (statusCode === 403) {
                return res.status(403).json({
                    error: 'Invalid API key',
                    message: 'The remove.bg API key is invalid or has expired'
                });
            } else if (statusCode === 402) {
                return res.status(402).json({
                    error: 'Insufficient credits',
                    message: 'Your remove.bg account has insufficient credits'
                });
            } else if (statusCode === 400) {
                return res.status(400).json({
                    error: 'Invalid image',
                    message: 'The uploaded image could not be processed'
                });
            }
        }

        if (error.code === 'ECONNABORTED') {
            return res.status(504).json({
                error: 'Request timeout',
                message: 'The background removal request took too long. Please try again.'
            });
        }

        // Generic error response
        res.status(500).json({
            error: 'Processing failed',
            message: error.message || 'An error occurred while removing the background'
        });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                error: 'File too large',
                message: 'Image size must be less than 10MB'
            });
        }
    }

    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        error: statusCode === 500 ? 'Server error' : 'Validation error',
        message: err.message
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 ClearCut backend server running on port ${PORT}`);
    console.log(`📍 API endpoint: http://localhost:${PORT}/api/remove-bg`);
});
