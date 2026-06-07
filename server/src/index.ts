import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5001;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// Fallback setup
const DATA_DIR = path.join(__dirname, '..', 'data');
const JSON_DB_PATH = path.join(DATA_DIR, 'bookings.json');

let useLocalFallback = false;

// Ensure local storage directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ithub';
console.log('Connecting to MongoDB at:', MONGODB_URI);

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('Successfully connected to MongoDB.');
  })
  .catch((err) => {
    console.error('MongoDB connection error, falling back to local JSON database.', err.message);
    useLocalFallback = true;
  });

// Schema Definition (for Mongoose/MongoDB)
const BookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  deviceType: { type: String, required: true },
  issueDescription: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const BookingModel = mongoose.model('Booking', BookingSchema);

// Endpoint: Health Check
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: 'IT HUB Agartala Backend Server running.',
    database: useLocalFallback ? 'Local JSON file' : 'MongoDB'
  });
});

// Endpoint: Book a Service
app.post('/api/bookings', async (req, res) => {
  const { name, phone, email, deviceType, issueDescription } = req.body;

  // Simple validation
  if (!name || !phone || !email || !deviceType || !issueDescription) {
    res.status(400).json({ error: 'All fields are required.' });
    return;
  }

  const bookingData = {
    name,
    phone,
    email,
    deviceType,
    issueDescription,
    createdAt: new Date(),
  };

  if (useLocalFallback || mongoose.connection.readyState !== 1) {
    // Write to local JSON file
    try {
      let bookings = [];
      if (fs.existsSync(JSON_DB_PATH)) {
        const fileContent = fs.readFileSync(JSON_DB_PATH, 'utf-8');
        bookings = JSON.parse(fileContent || '[]');
      }
      
      const newBooking = {
        _id: new mongoose.Types.ObjectId().toString(),
        ...bookingData
      };
      
      bookings.push(newBooking);
      fs.writeFileSync(JSON_DB_PATH, JSON.stringify(bookings, null, 2));
      
      console.log('Saved booking to local JSON database:', newBooking._id);
      res.status(201).json({ success: true, message: 'Booking created (Local File Store)', data: newBooking });
    } catch (fsError: any) {
      console.error('Failed to write to local JSON file:', fsError);
      res.status(500).json({ error: 'Failed to write booking. Please contact support.' });
    }
  } else {
    // Write to MongoDB
    try {
      const newBooking = new BookingModel(bookingData);
      const savedBooking = await newBooking.save();
      console.log('Saved booking to MongoDB:', savedBooking._id);
      res.status(201).json({ success: true, message: 'Booking created successfully in MongoDB', data: savedBooking });
    } catch (dbError: any) {
      console.error('Failed to save to MongoDB, trying local file fallback...', dbError);
      
      // Attempt file fallback immediately
      try {
        let bookings = [];
        if (fs.existsSync(JSON_DB_PATH)) {
          const fileContent = fs.readFileSync(JSON_DB_PATH, 'utf-8');
          bookings = JSON.parse(fileContent || '[]');
        }
        const newBookingFile = {
          _id: new mongoose.Types.ObjectId().toString(),
          ...bookingData
        };
        bookings.push(newBookingFile);
        fs.writeFileSync(JSON_DB_PATH, JSON.stringify(bookings, null, 2));
        res.status(201).json({ success: true, message: 'Booking created (Local File Store Fallback)', data: newBookingFile });
      } catch (fallbackError) {
        res.status(500).json({ error: 'Database and filesystem write failure.' });
      }
    }
  }
});

// Endpoint: Retrieve Bookings
app.get('/api/bookings', async (req, res) => {
  if (useLocalFallback || mongoose.connection.readyState !== 1) {
    try {
      if (fs.existsSync(JSON_DB_PATH)) {
        const fileContent = fs.readFileSync(JSON_DB_PATH, 'utf-8');
        res.json(JSON.parse(fileContent || '[]'));
      } else {
        res.json([]);
      }
    } catch (err) {
      res.status(500).json({ error: 'Failed to read local bookings database.' });
    }
  } else {
    try {
      const bookings = await BookingModel.find().sort({ createdAt: -1 });
      res.json(bookings);
    } catch (err) {
      res.status(500).json({ error: 'Failed to query bookings.' });
    }
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`[IT HUB Server] Listening on http://localhost:${PORT}`);
});
