function Experience() {
  return (
    <div className="min-h-screen bg-red-50 flex justify-center py-10">

      <div className="w-full max-w-3xl bg-white p-6 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold mb-6 text-center">
          Pengalaman
        </h1>

        <section className="mb-5">
          <h3 className="text-xl font-semibold">Web Development Project</h3>
          <ul className="list-disc ml-5 mt-2">
            <li>Membuat website profil</li>
            <li>UI sederhana dan responsif</li>
            <li>Menggunakan VS Code & Live Server</li>
            <li>Struktur folder & navigasi multi halaman</li>
          </ul>
        </section>

        <section className="mb-5">
          <h3 className="text-xl font-semibold">Sistem Informasi Akademik</h3>
          <ul className="list-disc ml-5 mt-2">
            <li>KRS berbasis web</li>
            <li>MySQL database</li>
            <li>ERD & struktur database</li>
            <li>Login & input mahasiswa</li>
          </ul>
        </section>

        <section className="mb-5">
          <h3 className="text-xl font-semibold">Internship Pertamina</h3>
          <ul className="list-disc ml-5 mt-2">
            <li>Website multi halaman</li>
            <li>Struktur data (Tree, Graph, Hash)</li>
            <li>Testing performa</li>
            <li>SQL & database relasi</li>
          </ul>
        </section>

        <section className="mt-6 border-t pt-4">
          <h2 className="text-lg font-semibold">Kontak</h2>
          <p>Email: 12450111611@students.uin-suska.ac.id</p>
          <p>HP: 081363766523</p>
        </section>

      </div>

    </div>
  )
}

export default Experience