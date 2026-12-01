/* =========================================
   SMART PLANNER - script.js
   ========================================= */

/* ---------- 1. DOM Selection: mengambil elemen HTML ---------- */
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const totalTasksElement = document.getElementById("total-tasks");
const completedTasksElement = document.getElementById("completed-tasks");
const pendingTasksElement = document.getElementById("pending-tasks");

/* ---------- 2. Struktur Data ---------- */
// Array untuk menyimpan semua tugas. Setiap tugas adalah object:
// { id: 1, title: "Belajar JavaScript", completed: false }
let tasks = [];

// Penghitung untuk membuat id unik pada setiap tugas baru
let nextId = 1;

/* ---------- 3. Function utama ---------- */

/**
 * addTask()
 * Menambahkan tugas baru ke array tasks.
 * Parameter: title (string) = nama tugas dari input.
 */
function addTask(title) {
  // Hapus spasi di awal dan akhir teks
  const cleanTitle = title.trim();

  // Input kosong atau hanya spasi tidak boleh ditambahkan
  if (cleanTitle === "") {
    return;
  }

  // Buat object tugas baru (status awal: belum selesai)
  const newTask = {
    id: nextId,
    title: cleanTitle,
    completed: false,
  };

  nextId++;          // siapkan id untuk tugas berikutnya
  tasks.push(newTask); // masukkan tugas ke array

  renderTasks();     // tampilkan ulang daftar tugas
}

/**
 * deleteTask()
 * Menghapus tugas berdasarkan id.
 * Parameter: id (number) = id tugas yang akan dihapus.
 */
function deleteTask(id) {
  // filter() membuat array baru yang hanya berisi tugas dengan id berbeda
  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });

  renderTasks();
}

/**
 * toggleTask()
 * Mengubah status tugas (selesai <-> belum selesai).
 * Parameter: id (number) = id tugas yang diubah.
 */
function toggleTask(id) {
  // Cari tugas yang cocok, lalu balik nilai completed-nya
  tasks.forEach(function (task) {
    if (task.id === id) {
      task.completed = !task.completed;
    }
  });

  renderTasks();
}

/**
 * renderTasks()
 * Menampilkan seluruh isi array tasks ke halaman.
 * Dipanggil setiap kali data tasks berubah.
 */
function renderTasks() {
  // Kosongkan daftar lama supaya tidak terjadi duplikat
  taskList.textContent = "";

  // Buat satu elemen <li> untuk setiap tugas
  tasks.forEach(function (task) {
    // <li> pembungkus
    const listItem = document.createElement("li");
    listItem.className = "task-item";
    if (task.completed) {
      listItem.classList.add("completed");
    }

    // Checkbox penanda selesai
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", function () {
      toggleTask(task.id);
    });

    // Teks nama tugas (textContent aman dari injeksi HTML)
    const taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = task.title;

    // Tombol hapus
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Hapus";
    deleteButton.addEventListener("click", function () {
      deleteTask(task.id);
    });

    // Rangkai elemen ke dalam <li>, lalu masukkan ke <ul>
    listItem.appendChild(checkbox);
    listItem.appendChild(taskText);
    listItem.appendChild(deleteButton);
    taskList.appendChild(listItem);
  });

  // Setelah daftar tampil, perbarui statistik dan pesan kosong
  updateStats();
  showEmptyState();
}

/**
 * updateStats()
 * Menghitung dan menampilkan total, selesai, dan belum selesai.
 */
function updateStats() {
  const total = tasks.length;

  // Hitung tugas yang completed-nya true
  const completed = tasks.filter(function (task) {
    return task.completed;
  }).length;

  const pending = total - completed;

  totalTasksElement.textContent = total;
  completedTasksElement.textContent = completed;
  pendingTasksElement.textContent = pending;
}

/**
 * showEmptyState()
 * Menampilkan pesan "daftar kosong" jika tidak ada tugas,
 * dan menyembunyikannya jika ada tugas.
 */
function showEmptyState() {
  if (tasks.length === 0) {
    emptyMessage.classList.remove("hidden");
  } else {
    emptyMessage.classList.add("hidden");
  }
}

/* ---------- 4. Event Handling ---------- */

// Event submit pada form: dijalankan saat tombol diklik atau Enter ditekan
taskForm.addEventListener("submit", function (event) {
  event.preventDefault(); // cegah halaman reload

  addTask(taskInput.value);

  taskInput.value = ""; // kosongkan input
  taskInput.focus();    // kursor kembali ke input
});

/* ---------- 5. Tampilan awal ---------- */
// Jalankan sekali saat halaman dibuka agar statistik dan pesan kosong tampil benar
renderTasks();
