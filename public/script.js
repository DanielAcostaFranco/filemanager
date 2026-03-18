const fileInput = document.getElementById("fileInput");
const uploadBtn = document.getElementById("uploadBtn");
const fileList = document.getElementById("fileList");

async function loadFiles() {
  const res = await fetch("/api/files");
  const files = await res.json();

  fileList.innerHTML = "";

  files.forEach((name) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "/api/download/" + encodeURIComponent(name);
    a.textContent = "Download " + name;
    li.appendChild(a);
    fileList.appendChild(li);
  });
}

uploadBtn.addEventListener("click", async () => {
  const file = fileInput.files[0];

  if (!file) {
    alert("Choose a file first");
    return;
  }

  const data = new FormData();
  data.append("file", file);

  const res = await fetch("/api/upload", {
    method: "POST",
    body: data,
  });

  if (!res.ok) {
    alert("Upload failed");
    return;
  }

  fileInput.value = "";
  await loadFiles();
});

loadFiles();
