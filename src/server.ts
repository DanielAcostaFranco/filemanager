import express, { Request, Response } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";

const app = express();
const port = 3000;

const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadsDir),
    filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});

const upload = multer({ storage });

app.use(express.static(path.join(process.cwd(), "public")));

app.post("/api/upload", upload.single("file"), (req: Request, res: Response) => {
    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
    }

    return res.json({ message: "Upload successful", fileName: req.file.filename });
});

app.get("/api/files", (_req: Request, res: Response) => {
    const files = fs.readdirSync(uploadsDir);
    return res.json(files);
});

app.get("/api/download/:fileName", (req: Request, res: Response) => {
    const requestedName = String(req.params.fileName || "");
    const filePath = path.join(uploadsDir, requestedName);

    if (!fs.existsSync(filePath)) {
        return res.status(404).json({ message: "File not found" });
    }

    return res.download(filePath);
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
