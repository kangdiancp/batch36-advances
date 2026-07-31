// Database simulasi (Array)
let employeeDB = [
  { id: 1, nama: "Budi", jabatan: "Developer" },
  { id: 2, nama: "Siti", jabatan: "Designer" }
];

// Helper untuk simulasi delay database
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));


// FUNGSI-FUNGSI CRUD (ASYNC)


// 1. READ / FIND (Find Employee by ID)
const findEmployee = async (id) => {
  await delay(500); // Simulasi waktu query DB

  const employee = employeeDB.find((emp) => emp.id === id);

  if (!employee) {
    throw new Error(`Employee dengan ID ${id} tidak ditemukan!`);
  }

  return employee;
};

// 2. CREATE (Tambah Employee)
const createEmployee = async (newEmployee) => {
  await delay(500);
  
  const created = { id: employeeDB.length + 1, ...newEmployee };
  employeeDB.push(created);
  
  return created;
};

// 3. UPDATE (Ubah Data Employee)
const updateEmployee = async (id, updatedData) => {
  await delay(500);
  
  const emp = await findEmployee(id); // Cari dulu pengawai yang mau diubah
  Object.assign(emp, updatedData);
  
  return emp;
};

// 4. DELETE (Hapus Employee)
const deleteEmployee = async (id) => {
  await delay(500);
  
  await findEmployee(id); // Memastikan ID ada sebelum dihapus
  employeeDB = employeeDB.filter((emp) => emp.id !== id);
  
  return `Employee ID ${id} berhasil dihapus!`;
};

const main = async () => {
  try {
    console.log("1. Mencari Employee ID 1...");
    const emp1 = await findEmployee(1);
    console.log("Hasil:", emp1);

    console.log("\n2. Menambah Employee Baru...");
    const newEmp = await createEmployee({ nama: "Andi", jabatan: "Manager" });
    console.log("Dibuat:", newEmp);

    console.log("\n3. Mengubah Jabatan Budi (ID 1)...");
    const updated = await updateEmployee(1, { jabatan: "Lead Developer" });
    console.log("Hasil Update:", updated);

    console.log("\n4. Menghapus Siti (ID 2)...");
    const deleteMsg = await deleteEmployee(2);
    console.log(deleteMsg);

    console.log("\n5. Tes Error: Mencari ID yang tidak ada...");
    await findEmployee(99); // trigger catch(error)

  } catch (error) {
    console.log(" Error:", error.message);
  }
};

main();