
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import * as path from 'path';
import * as fs from 'fs-extra';
import archiver from 'archiver';
import extract from 'extract-zip';
import { runConversionPipeline } from './pipeline';
import { getProjectStructure } from './utils/fileUtils';

const app = express();
const PORT = process.env.PORT || 3001;

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- File Upload Setup ---
const UPLOAD_DIR = path.join(__dirname, '..", "uploads');
const OUTPUT_DIR_BASE = path.join(__dirname, '..", "outputs');
fs.ensureDirSync(UPLOAD_DIR);
fs.ensureDirSync(OUTPUT_DIR_BASE);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

// --- API Endpoints ---

/**
 * @route POST /api/convert
 * @description Handles the project conversion.
 * Expects a multipart/form-data request with a single 'project.zip' file.
 */
app.post('/api/convert', upload.single('project'), async (req, res) => {
  if (!req.file) {
    return res.status(400).send({ message: 'No file uploaded.' });
  }

  const zipPath = req.file.path;
  const sourceDir = path.join(UPLOAD_DIR, `source-${Date.now()}`);
  const outputDir = path.join(OUTPUT_DIR_BASE, `output-${Date.now()}`);

  try {
    // 1. Extract the uploaded zip file
    await extract(zipPath, { dir: sourceDir });
    console.log(`Extracted project to ${sourceDir}`);

    // 2. Assume index.html is the main entry point
    const htmlFilePath = path.join(sourceDir, 'index.html');
    if (!fs.existsSync(htmlFilePath)) {
      throw new Error('index.html not found in the uploaded project.');
    }

    // 3. Run the conversion pipeline
    await runConversionPipeline({ htmlFilePath, outputDir });

    // 4. Get the project structure as JSON
    const projectStructure = await getProjectStructure(outputDir);

    // 5. Send the project structure to the client
    res.status(200).json({
      message: 'Conversion successful!',
      projectStructure,
      downloadId: path.basename(outputDir),
    });

    // Clean up the uploaded zip and extracted source files
    fs.remove(zipPath);
    fs.remove(sourceDir);

    // Schedule cleanup for the output directory after a delay (e.g., 1 hour)
    setTimeout(() => {
      console.log(`Cleaning up output directory: ${outputDir}`);
      fs.remove(outputDir);
    }, 3600000);

  } catch (error) {
    console.error('Conversion failed:', error);
    res.status(500).send({ message: 'An error occurred during conversion.', error });
    // Cleanup on error
    fs.remove(zipPath);
    fs.remove(sourceDir);
    fs.remove(outputDir);
  }
});

/**
 * @route GET /api/download/:id
 * @description Zips and sends the converted project directory.
 */
app.get('/api/download/:id', async (req, res) => {
  const { id } = req.params;
  const outputDir = path.join(OUTPUT_DIR_BASE, id);

  if (!fs.existsSync(outputDir)) {
    return res.status(404).send({ message: 'Project not found or has expired.' });
  }

  const outputZipPath = `${outputDir}.zip`;

  try {
    const output = fs.createWriteStream(outputZipPath);
    const archive = archiver('zip', { zlib: { level: 9 } });

    archive.pipe(output);
    archive.directory(outputDir, false);
    await archive.finalize();

    res.download(outputZipPath, 'nextify-converted-project.zip', (err) => {
      if (err) {
        console.error('Error sending the file:', err);
      }
      // Clean up the zip file after download
      fs.remove(outputZipPath);
    });

  } catch (error) {
    console.error('Error creating zip file:', error);
    res.status(500).send({ message: 'Error creating zip file.' });
  }
});


// --- Server Start ---
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
