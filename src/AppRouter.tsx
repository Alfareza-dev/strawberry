import React, { useState } from "react";
import App from "./App";
import Admin from "./admin";

type AppMode = "select" | "user" | "admin";

const AppRouter: React.FC = () => {
  const [mode, setMode] = useState<AppMode>("select");

  if (mode === "user") {
    return (
      <div>
        <button
          onClick={() => setMode("select")}
          style={{
            position: "fixed",
            top: "10px",
            right: "10px",
            padding: "10px 20px",
            backgroundColor: "#0066cc",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            zIndex: 1000,
          }}
        >
          ← Kembali ke Pemilihan
        </button>
        <App />
      </div>
    );
  }

  if (mode === "admin") {
    return (
      <div>
        <button
          onClick={() => setMode("select")}
          style={{
            position: "fixed",
            top: "10px",
            right: "10px",
            padding: "10px 20px",
            backgroundColor: "#cc0000",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            zIndex: 1000,
          }}
        >
          ← Kembali ke Pemilihan
        </button>
        <Admin />
      </div>
    );
  }

  // Select mode
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">
          Sistem Pembayaran Listrik
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Pilih tipe akun untuk melanjutkan
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* User / Pelanggan Card */}
          <div
            onClick={() => setMode("user")}
            className="cursor-pointer bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition transform hover:scale-105"
          >
            <div className="text-center">
              <div className="text-5xl mb-4">👤</div>
              <h2 className="text-2xl font-bold text-blue-600 mb-4">
                Pelanggan
              </h2>
              <p className="text-gray-600 mb-6">
                Login sebagai pelanggan untuk melihat data pribadi dan tagihan
                listrik Anda.
              </p>
              <p className="text-sm text-gray-500 mb-4">
                <strong>Username:</strong> mustakim, lestari, susiani, dewi,
                samsul
                <br />
                <strong>Password:</strong> pass123
              </p>
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
                Login Pelanggan
              </button>
            </div>
          </div>

          {/* Admin Card */}
          <div
            onClick={() => setMode("admin")}
            className="cursor-pointer bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition transform hover:scale-105"
          >
            <div className="text-center">
              <div className="text-5xl mb-4">🔐</div>
              <h2 className="text-2xl font-bold text-red-600 mb-4">Admin</h2>
              <p className="text-gray-600 mb-6">
                Login sebagai admin untuk mengelola semua pelanggan dan tagihan
                dalam sistem.
              </p>
              <p className="text-sm text-gray-500 mb-4">
                <strong>Username:</strong> admin
                <br />
                <strong>Password:</strong> admin123
              </p>
              <button className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition font-semibold">
                Login Admin
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>Aplikasi Pembayaran Listrik Pasca Bayar via PPOB</p>
        </div>
      </div>
    </div>
  );
};

export default AppRouter;
