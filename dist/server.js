"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const app = (0, express_1.default)();
const port = 3000;
const uploadsDir = path_1.default.join(process.cwd(), "uploads");
if (!fs_1.default.existsSync(uploadsDir)) {
    fs_1.default.mkdirSync(uploadsDir, { recursive: true });
}
const storage = multer_1.default.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadsDir),
    filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = (0, multer_1.default)({ storage });
app.use(express_1.default.static(path_1.default.join(process.cwd(), "public")));
app.post("/api/upload", upload.single("file"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
    }
    return res.json({ message: "Upload successful", fileName: req.file.filename });
});
app.get("/api/files", (_req, res) => {
    const files = fs_1.default.readdirSync(uploadsDir);
    return res.json(files);
});
app.get("/api/download/:fileName", (req, res) => {
    const requestedName = String(req.params.fileName || "");
    const filePath = path_1.default.join(uploadsDir, requestedName);
    if (!fs_1.default.existsSync(filePath)) {
        return res.status(404).json({ message: "File not found" });
    }
    return res.download(filePath);
});
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
//# sourceMappingURL=server.js.map