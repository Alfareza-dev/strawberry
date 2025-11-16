import React, { useEffect, useState, useMemo } from "react";
import { View, SubView, AdminSubView, User, Customer, Bill, BillDetail } from './types';
import { INITIAL_USERS, INITIAL_CUSTOMERS, INITIAL_BILLS, INITIAL_BILL_DETAILS } from './data';
import Modal from './components/Modal';
import EditIcon from './components/icons/EditIcon';
import TrashIcon from './components/icons/TrashIcon';
import PlusIcon from './components/icons/PlusIcon';

// Helper component for form rows
const FormRow: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
    <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2">{label}</label>
        {children}
    </div>
);

const App: React.FC = () => {
    // --- STATE MANAGEMENT ---
    // App Navigation & Auth
    const [currentView, setCurrentView] = useState<View>("login");
    const [subView, setSubView] = useState<SubView>("dashboard");
    const [adminSubView, setAdminSubView] = useState<AdminSubView>("customers");
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);

    // Form Inputs
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");

    // Data State
    const [users, setUsers] = useState<User[]>(INITIAL_USERS);
    const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
    const [bills, setBills] = useState<Bill[]>(INITIAL_BILLS);
    const [billDetails, setBillDetails] = useState<BillDetail[]>(INITIAL_BILL_DETAILS);

    // Admin State
    const [searchQuery, setSearchQuery] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState<'bill' | 'bill_detail' | null>(null);
    const [editingData, setEditingData] = useState<Bill | BillDetail | null>(null);
    const [formData, setFormData] = useState<Partial<Bill & BillDetail>>({});

    // --- DERIVED STATE ---
    const currentCustomer = useMemo(() => {
        if (currentUser) {
            return customers.find(c => c.id_pelanggan === currentUser.id_pelanggan);
        }
        return null;
    }, [currentUser, customers]);

    const currentUserBillDetails = useMemo(() => {
        if (currentCustomer) {
            return billDetails.filter(bd => bd.id_pelanggan === currentCustomer.id_pelanggan);
        }
        return [];
    }, [currentCustomer, billDetails]);

    // --- HANDLERS ---
    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (!username || !password) {
            alert("Username dan password harus diisi.");
            return;
        }

        if (username === "admin" && password === "admin123") {
            setIsAdmin(true);
            setCurrentView("admin-home");
            alert("Login Admin berhasil!");
            return;
        }

        const foundUser = users.find(u => u.username === username && u.password === password);
        if (foundUser) {
            setCurrentUser(foundUser);
            setIsAdmin(false);
            localStorage.setItem("currentUser", foundUser.username);
            setCurrentView("home");
            const foundCustomer = customers.find(c => c.id_pelanggan === foundUser.id_pelanggan);
            alert(`Login berhasil! Selamat datang ${foundCustomer?.nama_pelanggan}!`);
        } else {
            alert("Username atau password salah.");
        }
    };

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !username || !password) {
            alert("Semua field harus diisi.");
            return;
        }

        if (users.some(u => u.username === username)) {
            alert("Username sudah digunakan. Silakan pilih username lain.");
            return;
        }
        
        const newCustomerId = `PL${Date.now()}`;

        const newUser: User = {
            username,
            password,
            id_pelanggan: newCustomerId,
        };

        const newCustomer: Customer = {
            id_pelanggan: newCustomerId,
            nama_pelanggan: name,
            alamat: "Alamat belum diisi",
            nomor_kwh: "Nomor KWH belum diisi",
        };

        setUsers([...users, newUser]);
        setCustomers([...customers, newCustomer]);

        alert(`Akun ${name} berhasil dibuat! Silakan login.`);
        setCurrentView("login");
        setName("");
        setUsername("");
        setPassword("");
    };

    const handleLogout = () => {
        setCurrentView("login");
        setSubView("dashboard");
        setCurrentUser(null);
        setIsAdmin(false);
        setAdminSubView("customers");
        setUsername("");
        setPassword("");
        localStorage.removeItem("currentUser");
    };
    
    // --- CRUD Handlers ---

    const openModal = (type: 'bill' | 'bill_detail', data: Bill | BillDetail | null = null) => {
        setModalType(type);
        setEditingData(data);
        setFormData(data || {});
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setModalType(null);
        setEditingData(null);
        setFormData({});
    };

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const isNumber = type === 'number';
        setFormData((prev: Partial<Bill & BillDetail>) => ({ ...prev, [name]: isNumber ? Number(value) : value }));
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (modalType === 'bill') {
            const billData = formData as Partial<Bill>;
            if (editingData) { // Update
                setBills(bills.map(b => b.id_tagihan === (editingData as Bill).id_tagihan ? { ...b, ...billData } : b));
            } else { // Create
                const newBill: Bill = {
                    id_tagihan: `TGH${Date.now()}`,
                    ...billData
                } as Bill;
                setBills([...bills, newBill]);
            }
        } else if (modalType === 'bill_detail') {
            const detailData = formData as Partial<BillDetail>;
            if (editingData) { // Update
                setBillDetails(billDetails.map(bd => bd.id_detail === (editingData as BillDetail).id_detail ? { ...bd, ...detailData } : bd));
            } else { // Create
                 const newDetail: BillDetail = {
                    id_detail: `BYR${Date.now()}`,
                    ...detailData
                } as BillDetail;
                setBillDetails([...billDetails, newDetail]);
            }
        }
        closeModal();
    };
    
    const handleDelete = (type: 'bill' | 'bill_detail', id: string) => {
        if (window.confirm("Apakah Anda yakin ingin menghapus item ini?")) {
            if (type === 'bill') {
                setBills(bills.filter(b => b.id_tagihan !== id));
            } else if (type === 'bill_detail') {
                setBillDetails(billDetails.filter(bd => bd.id_detail !== id));
            }
        }
    };

    // --- PERSISTENCE ---
    useEffect(() => {
        const storedUsername = localStorage.getItem("currentUser");
        if (storedUsername) {
            const found = users.find(u => u.username === storedUsername);
            if (found) {
                setCurrentUser(found);
                setCurrentView("home");
            }
        }
    }, [users]);

    // --- RENDERING ---

    // Login View
    if (currentView === "login") {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
                <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-2xl">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Login</h2>
                    <form onSubmit={handleLogin}>
                        <FormRow label="Username">
                             <input type="text" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value={username} onChange={(e) => setUsername(e.target.value)} />
                        </FormRow>
                        <FormRow label="Password">
                            <input type="password" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value={password} onChange={(e) => setPassword(e.target.value)} />
                        </FormRow>
                        <button type="submit" className="w-full bg-blue-600 text-white py-2 mt-4 rounded-lg hover:bg-blue-700 transition duration-300">Login</button>
                    </form>
                    <p className="mt-6 text-center text-gray-600">
                        Belum punya akun? <button onClick={() => setCurrentView("signup")} className="text-blue-600 hover:underline font-semibold">Daftar di sini</button>
                    </p>
                </div>
            </div>
        );
    }
    
    // Signup View
    if (currentView === "signup") {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
                <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-2xl">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Registrasi</h2>
                    <form onSubmit={handleSignup}>
                        <FormRow label="Nama Lengkap"><input type="text" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" value={name} onChange={(e) => setName(e.target.value)} /></FormRow>
                        <FormRow label="Username"><input type="text" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" value={username} onChange={(e) => setUsername(e.target.value)} /></FormRow>
                        <FormRow label="Password"><input type="password" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" value={password} onChange={(e) => setPassword(e.target.value)} /></FormRow>
                        <button type="submit" className="w-full bg-green-600 text-white py-2 mt-4 rounded-lg hover:bg-green-700 transition duration-300">Registrasi</button>
                    </form>
                    <p className="mt-6 text-center text-gray-600">
                        Sudah punya akun? <button onClick={() => setCurrentView("login")} className="text-blue-600 hover:underline font-semibold">Login di sini</button>
                    </p>
                </div>
            </div>
        );
    }

    // Fix: Define prop types using type aliases for better readability and to potentially avoid TS parsing issues.
    type TableProps = { headers: string[]; children: React.ReactNode; };
    const Table = ({ headers, children }: TableProps) => (
        <div className="overflow-x-auto">
            <table className="w-full table-auto border-collapse">
                <thead>
                    <tr className="bg-gray-700 text-white">
                        {headers.map(h => <th key={h} className="px-4 py-3 text-left text-sm font-medium uppercase tracking-wider">{h}</th>)}
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">{children}</tbody>
            </table>
        </div>
    );
    
    type TableRowProps = { children: React.ReactNode; };
    const TableRow = ({ children }: TableRowProps) => (
        <tr className="hover:bg-gray-50 transition-colors duration-200">{children}</tr>
    );

    type TableCellProps = { children: React.ReactNode; className?: string; };
    const TableCell = ({ children, className = '' }: TableCellProps) => (
        <td className={`px-4 py-3 whitespace-nowrap text-sm text-gray-700 ${className}`}>{children}</td>
    );

    // Admin View
    if (currentView === "admin-home" && isAdmin) {
        const filteredBills = bills.filter(b => Object.values(b).join(' ').toLowerCase().includes(searchQuery.toLowerCase()));
        const filteredBillDetails = billDetails.map(bd => {
            const customer = customers.find(c => c.id_pelanggan === bd.id_pelanggan);
            return { ...bd, nama_pelanggan: customer?.nama_pelanggan || 'N/A' };
        }).filter(bd => Object.values(bd).join(' ').toLowerCase().includes(searchQuery.toLowerCase()));

        return (
            <div className="min-h-screen bg-gray-100">
                <nav className="bg-gray-800 text-white p-4 shadow-md sticky top-0 z-10">
                    <div className="container mx-auto flex justify-between items-center">
                        <h1 className="text-xl font-bold">Admin Dashboard</h1>
                        <button onClick={handleLogout} className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-sm font-medium transition-colors">Logout</button>
                    </div>
                </nav>
                <div className="bg-white border-b shadow-sm">
                    <div className="container mx-auto flex">
                        {(['customers', 'bills', 'billing_detail'] as AdminSubView[]).map(view => (
                            <button key={view} onClick={() => setAdminSubView(view)} className={`px-6 py-3 text-sm font-medium capitalize transition-colors ${adminSubView === view ? "border-b-2 border-blue-500 text-blue-600" : "text-gray-500 hover:text-gray-800"}`}>{view.replace('_', ' ')}</button>
                        ))}
                    </div>
                </div>

                <main className="container mx-auto p-4 md:p-6">
                    {adminSubView === 'customers' && (
                        <div className="bg-white p-6 rounded-lg shadow-lg">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Daftar Pelanggan</h2>
                            <Table headers={['ID', 'Nama', 'Alamat', 'No. KWH']}>
                                {customers.map(c => (
                                    <TableRow key={c.id_pelanggan}>
                                        <TableCell>{c.id_pelanggan}</TableCell>
                                        <TableCell>{c.nama_pelanggan}</TableCell>
                                        <TableCell>{c.alamat}</TableCell>
                                        <TableCell>{c.nomor_kwh}</TableCell>
                                    </TableRow>
                                ))}
                            </Table>
                        </div>
                    )}

                    {adminSubView === 'bills' && (
                         <div className="bg-white p-6 rounded-lg shadow-lg">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-2xl font-bold text-gray-800">Daftar Tagihan</h2>
                                <button onClick={() => openModal('bill')} className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 flex items-center gap-2 transition-colors"><PlusIcon/> Tambah</button>
                            </div>
                            <input type="text" placeholder="Cari tagihan..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full px-4 py-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                            <Table headers={['ID', 'Bulan', 'Tahun', 'Jumlah Meter', 'Tarif/KWH', 'Aksi']}>
                                {filteredBills.map(b => (
                                    <TableRow key={b.id_tagihan}>
                                        <TableCell>{b.id_tagihan}</TableCell>
                                        <TableCell>{b.bulan}</TableCell>
                                        <TableCell>{b.tahun}</TableCell>
                                        <TableCell>{b.jumlah_meter} m³</TableCell>
                                        <TableCell>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(b.tarif_perkwh)}</TableCell>
                                        <TableCell>
                                            <div className="flex gap-2">
                                                <button onClick={() => openModal('bill', b)} className="text-blue-500 hover:text-blue-700"><EditIcon/></button>
                                                <button onClick={() => handleDelete('bill', b.id_tagihan)} className="text-red-500 hover:text-red-700"><TrashIcon/></button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </Table>
                        </div>
                    )}

                    {adminSubView === 'billing_detail' && (
                        <div className="bg-white p-6 rounded-lg shadow-lg">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-2xl font-bold text-gray-800">Detail Tagihan</h2>
                                <button onClick={() => openModal('bill_detail')} className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 flex items-center gap-2 transition-colors"><PlusIcon/> Tambah</button>
                            </div>
                            <input type="text" placeholder="Cari detail tagihan..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full px-4 py-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                             <Table headers={['ID Detail', 'ID Pelanggan', 'Nama', 'ID Tagihan', 'Tgl Bayar', 'Admin', 'Total', 'Aksi']}>
                                {filteredBillDetails.map(bd => (
                                    <TableRow key={bd.id_detail}>
                                        <TableCell>{bd.id_detail}</TableCell>
                                        <TableCell>{bd.id_pelanggan}</TableCell>
                                        <TableCell>{bd.nama_pelanggan}</TableCell>
                                        <TableCell>{bd.id_tagihan}</TableCell>
                                        <TableCell>{bd.tgl_pembayaran}</TableCell>
                                        <TableCell>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(bd.biaya_admin)}</TableCell>
                                        <TableCell>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(bd.total_bayar)}</TableCell>
                                        <TableCell>
                                            <div className="flex gap-2">
                                                <button onClick={() => openModal('bill_detail', bd)} className="text-blue-500 hover:text-blue-700"><EditIcon/></button>
                                                <button onClick={() => handleDelete('bill_detail', bd.id_detail)} className="text-red-500 hover:text-red-700"><TrashIcon/></button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </Table>
                        </div>
                    )}
                </main>
                
                <Modal isOpen={isModalOpen} onClose={closeModal} title={`${editingData ? 'Edit' : 'Tambah'} ${modalType === 'bill' ? 'Tagihan' : 'Detail Tagihan'}`}>
                    <form onSubmit={handleFormSubmit}>
                        {modalType === 'bill' && <>
                            <FormRow label="Bulan"><input name="bulan" value={formData.bulan || ''} onChange={handleFormChange} className="w-full px-3 py-2 border rounded" required /></FormRow>
                            <FormRow label="Tahun"><input name="tahun" value={formData.tahun || ''} onChange={handleFormChange} className="w-full px-3 py-2 border rounded" required /></FormRow>
                            <FormRow label="Jumlah Meter"><input name="jumlah_meter" type="number" value={formData.jumlah_meter || ''} onChange={handleFormChange} className="w-full px-3 py-2 border rounded" required /></FormRow>
                            <FormRow label="Tarif per KWH"><input name="tarif_perkwh" type="number" value={formData.tarif_perkwh || ''} onChange={handleFormChange} className="w-full px-3 py-2 border rounded" required /></FormRow>
                        </>}
                        {modalType === 'bill_detail' && <>
                            <FormRow label="ID Pelanggan">
                                <select name="id_pelanggan" value={formData.id_pelanggan || ''} onChange={handleFormChange} className="w-full px-3 py-2 border rounded bg-white" required>
                                    <option value="" disabled>Pilih Pelanggan</option>
                                    {customers.map(c => <option key={c.id_pelanggan} value={c.id_pelanggan}>{c.id_pelanggan} - {c.nama_pelanggan}</option>)}
                                </select>
                            </FormRow>
                             <FormRow label="ID Tagihan">
                                <select name="id_tagihan" value={formData.id_tagihan || ''} onChange={handleFormChange} className="w-full px-3 py-2 border rounded bg-white" required>
                                    <option value="" disabled>Pilih Tagihan</option>
                                    {bills.map(b => <option key={b.id_tagihan} value={b.id_tagihan}>{b.id_tagihan}</option>)}
                                </select>
                            </FormRow>
                            <FormRow label="Tanggal Pembayaran"><input name="tgl_pembayaran" type="date" value={formData.tgl_pembayaran || ''} onChange={handleFormChange} className="w-full px-3 py-2 border rounded" required /></FormRow>
                            <FormRow label="Biaya Admin"><input name="biaya_admin" type="number" value={formData.biaya_admin || ''} onChange={handleFormChange} className="w-full px-3 py-2 border rounded" required /></FormRow>
                            <FormRow label="Total Bayar"><input name="total_bayar" type="number" value={formData.total_bayar || ''} onChange={handleFormChange} className="w-full px-3 py-2 border rounded" required /></FormRow>
                        </>}
                        <div className="flex justify-end gap-2 mt-6">
                            <button type="button" onClick={closeModal} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Batal</button>
                            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Simpan</button>
                        </div>
                    </form>
                </Modal>
            </div>
        );
    }

    // User Home View
    return (
      <div className="min-h-screen bg-gray-50">
          <nav className="bg-blue-600 text-white p-4 shadow-md sticky top-0 z-10">
              <div className="container mx-auto flex justify-between items-center">
                  <h1 className="text-lg md:text-xl font-bold">Aplikasi Pembayaran Listrik Pasca Bayar</h1>
                  <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md text-sm font-medium transition-colors">Logout</button>
              </div>
          </nav>
          <div className="bg-white border-b shadow-sm">
               <div className="container mx-auto flex">
                  {(['dashboard', 'profile', 'billing_detail'] as SubView[]).map(view => (
                      <button key={view} onClick={() => setSubView(view)} className={`px-6 py-3 text-sm font-medium capitalize transition-colors ${subView === view ? "border-b-2 border-blue-500 text-blue-600" : "text-gray-500 hover:text-gray-800"}`}>{view.replace('_', ' ')}</button>
                  ))}
              </div>
          </div>

          <main className="container mx-auto p-4 md:p-6">
              {subView === 'dashboard' && (
                  <div className="bg-white p-8 rounded-lg shadow-lg">
                      <h2 className="text-3xl font-bold text-gray-800">Selamat Datang, {currentCustomer?.nama_pelanggan || 'Pelanggan'}!</h2>
                      <p className="mt-2 text-gray-600">Ini adalah beranda Anda. Gunakan navigasi di atas untuk melihat detail pelanggan dan riwayat tagihan.</p>
                  </div>
              )}
              {subView === 'profile' && (
                  <div className="bg-white p-6 rounded-lg shadow-lg">
                      <h2 className="text-2xl font-bold text-gray-800 mb-4">Profil Pelanggan</h2>
                      {currentCustomer ? (
                           <div className="space-y-3">
                              <p><strong>ID Pelanggan:</strong> {currentCustomer.id_pelanggan}</p>
                              <p><strong>Nama:</strong> {currentCustomer.nama_pelanggan}</p>
                              <p><strong>Alamat:</strong> {currentCustomer.alamat}</p>
                              <p><strong>Nomor KWH:</strong> {currentCustomer.nomor_kwh}</p>
                           </div>
                      ) : <p>Data pelanggan tidak ditemukan.</p>}
                  </div>
              )}
              {subView === 'billing_detail' && (
                  <div className="bg-white p-6 rounded-lg shadow-lg">
                      <h2 className="text-2xl font-bold text-gray-800 mb-4">Detail Tagihan Anda</h2>
                      <Table headers={['ID Detail', 'ID Tagihan', 'Tgl Bayar', 'Admin', 'Total']}>
                        {currentUserBillDetails.length > 0 ? currentUserBillDetails.map(bd => (
                            <TableRow key={bd.id_detail}>
                                <TableCell>{bd.id_detail}</TableCell>
                                <TableCell>{bd.id_tagihan}</TableCell>
                                <TableCell>{bd.tgl_pembayaran}</TableCell>
                                <TableCell>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(bd.biaya_admin)}</TableCell>
                                <TableCell>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(bd.total_bayar)}</TableCell>
                            </TableRow>
                        )) : (
                            <tr><td colSpan={5} className="text-center py-4">Tidak ada data tagihan.</td></tr>
                        )}
                      </Table>
                  </div>
              )}
          </main>
      </div>
    );
};

export default App;
