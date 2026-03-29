import { useState } from "react"

function Home() {
  const [show, setShow] = useState(false)

  return (
    <div className="min-h-screen bg-blue-50 flex justify-center py-10">

      <div className="w-full max-w-3xl bg-white p-6 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-6">
          PROFILE
        </h1>

        {/* BIO */}
        <section className="mb-5">
          <h2 className="text-xl font-semibold">Bio</h2>
          <p>Nama: M. Kurniawan Bakri</p>
          <p>NIM: 12450111611</p>
          <p>Kelas: 4D</p>
        </section>

        {/* FOTO */}
        <section className="mb-5 text-center">
          <h2 className="text-xl font-semibold">Foto Profil</h2>
          <img
            src="/WWNGTGPKU.jpeg"
            className="w-40 h-40 object-cover rounded-lg mx-auto mt-3"
          />
        </section>

        {/* PENDIDIKAN */}
        <section className="mb-5">
          <h2 className="text-xl font-semibold">Pendidikan</h2>
          <ul className="list-disc ml-5 mt-2">
            <li>SDIT Al-Fityah</li>
            <li>SMPIT Al-Fityah</li>
            <li>MAN 3 Pekanbaru</li>
            <li>UIN SUSKA Riau</li>
          </ul>
        </section>

        {/* ORGANISASI */}
        <section className="mb-5">
          <h2 className="text-xl font-semibold">
            Organisasi / Kepengurusan
          </h2>

          <table className="w-full mt-3 border border-gray-300">
            <tbody>
              <tr className="border">
                <td className="p-2">OSIS MAN 3</td>
                <td className="p-2">Wakil Ketua</td>
              </tr>
              <tr className="border">
                <td className="p-2">Kongres 18</td>
                <td className="p-2">Perlengkapan</td>
              </tr>
              <tr className="border">
                <td className="p-2">Kurmatif 9</td>
                <td className="p-2">Perlengkapan</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* BUTTON */}
        <div className="text-center">
          <button
            onClick={() => setShow(!show)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
          >
            Bukti Foto
          </button>
        </div>

        {/* FOTO BUKTI */}
        {show && (
          <img
            src="/Bukti.jpeg"
            className="mt-5 w-full max-w-2xl mx-auto rounded-lg"
          />
        )}

      </div>

    </div>
  )
}

export default Home