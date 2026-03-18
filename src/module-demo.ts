// Module demo for TypeScript assignment requirements.

// 1) Variables with data types
const appName: string = "TypeScript Module Demo";
const maxFilesAllowed: number = 5;
const uploadsEnabled: boolean = true;

// 2) Functions with data types
function formatUser(username: string, fileCount: number): string {
  return `${username} uploaded ${fileCount} files.`;
}

function totalBytes(sizes: number[]): number {
  return sizes.reduce((sum, value) => sum + value, 0);
}

// 3) Class
class FileRecord {
  constructor(
    public fileName: string,
    public sizeInBytes: number,
    public owner: string
  ) {}

  getSummary(): string {
    return `${this.fileName} (${this.sizeInBytes} bytes) by ${this.owner}`;
  }
}

// 4) Array
const fileSizes: number[] = [1200, 560, 3400, 800];
const owners: string[] = ["Danie", "Ana", "Luis"];

// 5) Tuple
const latestUpload: [string, number] = ["homework.pdf", 2048];

// Stretch challenge: Throwing and handling exceptions
function validateUploadLimit(currentFiles: number, limit: number): void {
  if (currentFiles > limit) {
    throw new Error(
      `Upload limit exceeded: current=${currentFiles}, allowed=${limit}`
    );
  }
}

function runDemo(): void {
  console.log("===", appName, "===");
  console.log("Uploads enabled:", uploadsEnabled);
  console.log("Owners:", owners.join(", "));
  console.log("Latest upload tuple:", latestUpload);
  console.log(formatUser("Danie", 3));
  console.log("Total bytes:", totalBytes(fileSizes));

  const file = new FileRecord("report.docx", 4096, "Danie");
  console.log("Class output:", file.getSummary());

  try {
    validateUploadLimit(7, maxFilesAllowed);
    console.log("Upload count is valid.");
  } catch (error) {
    if (error instanceof Error) {
      console.error("Handled exception:", error.message);
    } else {
      console.error("Handled unknown exception.");
    }
  }
}

runDemo();
