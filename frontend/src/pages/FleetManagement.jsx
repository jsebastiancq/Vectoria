import React, { useState, useEffect } from "react";
import { Icons } from "../components/Icons";

export function FleetManagement({ lang = "es" }) {
  const isEs = lang === "es";
  const [vehicles, setVehicles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  
  // View State: 'list' | 'detail'
  const [viewMode, setViewMode] = useState("list");
  const [activeTab, setActiveTab] = useState("vehicles"); // 'vehicles' | 'drivers' | 'providers'
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showPreopModal, setShowPreopModal] = useState(false);
  
  // Document Viewer State
  const [showDocModal, setShowDocModal] = useState(false);
  const [selectedDriverDocs, setSelectedDriverDocs] = useState(null);

  // Mock Providers Data
  const [providers] = useState([
    {
        id: "p1",
        name: "Chevrolet Caminos",
        contact: "Valeria",
        phone: "3217159476",
        address: "Av. 30 de Agosto # 94-165 Pereira",
        category: "Concesionario / Mantenimiento"
    },
    {
        id: "p2",
        name: "Surtillantas La Guaca",
        contact: "Edison Garcia",
        phone: "3127770224",
        address: "Calle 95 T 290 Esq. La Badea Dosquebradas",
        category: "Llantas / Alineación"
    }
  ]);

  // Mock Drivers Data
  const [drivers, setDrivers] = useState([
    {
        id: "d1",
        name: "Jhon Jairo Diaz Cardona",
        cedula: "10112612",
        phone: "3113535000",
        license_a_expiry: "2029-01-16",
        license_b_expiry: null,
        license_c_expiry: "2026-07-22",
        photo: "https://randomuser.me/api/portraits/men/32.jpg", // Mock photo
        assigned_vehicle: "OVE151"
    },
    {
        id: "d2",
        name: "Hamilton Velasquez Pelaez",
        cedula: "4517401",
        phone: "3113527000",
        license_a_expiry: null,
        license_b_expiry: "2033-02-20",
        license_c_expiry: "2026-02-20",
        photo: "https://randomuser.me/api/portraits/men/45.jpg", // Mock photo
        assigned_vehicle: "OVE027"
    }
  ]);
  const [preopData, setPreopData] = useState({
    datetime: "",
    driver: "",
    mileage: "",
    fluids_oil: true,
    fluids_brake: true,
    fluids_coolant: true,
    fluids_washer: true,
    tires_pressure: true,
    tires_tread: true,
    tires_spare: true,
    lights_head: true,
    lights_brake: true,
    lights_turn: true,
    visibility_mirrors: true,
    visibility_wipers: true,
    safety_horn: true,
    brakes_hand: true,
    brakes_pedal: true,
    safety_kit: true,
    safety_extinguisher: true,
    documents: true,
    observations: ""
  });

  const handleOpenPreop = () => {
    const now = new Date();
    // Format for datetime-local: YYYY-MM-DDThh:mm
    const localDatetime = new Date(now.getTime() - (now.getTimezoneOffset() * 60000)).toISOString().slice(0, 16);
    
    setPreopData({
        datetime: localDatetime,
        driver: "Conductor Actual", // Mock default
        mileage: "",
        fluids_oil: true,
        fluids_brake: true,
        fluids_coolant: true,
        fluids_washer: true,
        tires_pressure: true,
        tires_tread: true,
        tires_spare: true,
        lights_head: true,
        lights_brake: true,
        lights_turn: true,
        visibility_mirrors: true,
        visibility_wipers: true,
        safety_horn: true,
        brakes_hand: true,
        brakes_pedal: true,
        safety_kit: true,
        safety_extinguisher: true,
        documents: true,
        observations: ""
    });
    setShowPreopModal(true);
  };

  const handleSavePreop = (e) => {
    e.preventDefault();
    // In a real app, this would send data to backend
    const recordDate = preopData.datetime ? new Date(preopData.datetime) : new Date();
    
    const newHistoryItem = {
        date: recordDate.toISOString().split('T')[0],
        type: 'inspection',
        description: `Preoperacional realizado por ${preopData.driver}`,
        cost: '-'
    };
    
    // Update local state for immediate feedback
    const updatedVehicle = {
        ...selectedVehicle,
        last_preop_date: recordDate.toISOString(),
        history: [newHistoryItem, ...(selectedVehicle.history || [])]
    };
    
    setSelectedVehicle(updatedVehicle);
    
    // Update in the main list as well
    setVehicles(prev => prev.map(v => v.id === updatedVehicle.id ? updatedVehicle : v));
    
    setShowPreopModal(false);
    setSuccessMsg(isEs ? "Preoperacional registrado correctamente" : "Inspection logged successfully");
    setTimeout(() => setSuccessMsg(""), 3000);
  };


  // Form State
  const [formData, setFormData] = useState({
    plate: "",
    brand: "",
    model: "",
    year: new Date().getFullYear(),
    vin: "",
    engine_number: "",
    manufacturer: "",
    vehicle_type: "utility",
    soat_expiration: "",
    tecnicomecanica_expiration: "",
    photo_url: "",
  });

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/vehicles");
      if (response.ok) {
        const data = await response.json();
        setVehicles(data);
      }
    } catch (error) {
      console.error("Error fetching vehicles:", error);
      // Fallback data if API fails (e.g. CORS or network error)
      setVehicles([
        {
            id: "veh-ove151",
            plate: "OVE151",
            brand: "FORD",
            model: "FN 8000",
            year: 1987,
            vin: "9377910",
            engine_number: "40S46719",
            manufacturer: "FORD",
            vehicle_type: "Vactor",
            soat_expiration: "2025-12-31",
            tecnicomecanica_expiration: "2025-11-15",
            status: "operational",
            image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000",
            dependencia: "Recolección y Transporte de Aguas Residuales y Pluvi",
            sticker: "20002053",
            fuel_type: "Diesel",
            tire_specs: "315/80 R22.5 delantera 295/80 R22.5 trasera",
            cylinder: "9000.0",
            history: [
              { date: "2025-01-15", type: "maintenance", description: "Cambio de aceite y filtro", cost: "$150.000" },
              { date: "2024-11-20", type: "repair", description: "Alineación y balanceo", cost: "$80.000" }
            ]
        },
        {
            id: "veh-ove027",
            plate: "OVE027",
            brand: "KODIAK",
            model: "KODIAK",
            year: 1993,
            vin: "CMD01919",
            engine_number: "MD01919L86",
            manufacturer: "Chevrolet",
            vehicle_type: "Volqueta",
            soat_expiration: "2025-06-30",
            tecnicomecanica_expiration: "2025-05-20",
            status: "maintenance",
            image: "https://images.unsplash.com/photo-1621007947382-bb3c3968e3bb?auto=format&fit=crop&q=80&w=1000",
            dependencia: "Distribución Agua Potable",
            sticker: "20004845",
            fuel_type: "Diesel",
            tire_specs: "11.00-20 delantera 295/80 R22.5 trasera",
            cylinder: "5800.0",
            history: []
        }
      ]);
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photo_url: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");
    try {
      const response = await fetch("http://localhost:8000/api/vehicles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        await fetchVehicles();
        setShowForm(false);
        setSuccessMsg(isEs ? "Vehículo guardado exitosamente" : "Vehicle saved successfully");
        // Reset form
        setFormData({
            plate: "",
            brand: "",
            model: "",
            year: new Date().getFullYear(),
            vin: "",
            engine_number: "",
            manufacturer: "",
            vehicle_type: "utility",
            soat_expiration: "",
            tecnicomecanica_expiration: "",
            photo_url: ""
        });
        setTimeout(() => setSuccessMsg(""), 3000);
      } else {
        const errData = await response.json();
        setErrorMsg(isEs ? `Error al guardar: ${errData.detail || 'Error desconocido'}` : `Save failed: ${errData.detail || 'Unknown error'}`);
      }
    } catch (error) {
      console.error("Error creating vehicle:", error);
      // Fallback for demo/offline mode
      const newVehicle = {
        id: `veh-${Date.now()}`,
        ...formData,
        status: "operational",
        history: [],
        tire_specs: "315/80 R22.5 delantera 295/80 R22.5 trasera",
        image: formData.photo_url || "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000",
        created_at: new Date().toISOString()
      };
      
      setVehicles(prev => [...prev, newVehicle]);
      setSuccessMsg(isEs ? "Vehículo guardado exitosamente (Modo Demo)" : "Vehicle saved successfully (Demo Mode)");
      setShowForm(false);
      setFormData({
            plate: "",
            brand: "",
            model: "",
            year: new Date().getFullYear(),
            vin: "",
            engine_number: "",
            manufacturer: "",
            vehicle_type: "utility",
            soat_expiration: "",
            tecnicomecanica_expiration: "",
            photo_url: ""
      });
      setTimeout(() => setSuccessMsg(""), 3000);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (dateString) => {
    if (!dateString) return "bg-gray-100 text-gray-800";
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "bg-red-100 text-red-800"; // Expired
    if (diffDays < 30) return "bg-amber-100 text-amber-800"; // Expiring soon
    return "bg-emerald-100 text-emerald-800"; // OK
  };

  const filteredVehicles = vehicles.filter(v => 
    v.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePrint = () => {
    window.print();
  };

  const handleViewDetails = (vehicle) => {
    console.log("Viewing details for:", vehicle);
    setSelectedVehicle(vehicle);
    setViewMode("detail");
    // Scroll to top
    window.scrollTo(0, 0);
  };

  const handleOpenDocs = (driver) => {
    setSelectedDriverDocs(driver);
    setShowDocModal(true);
  };

  const getTireInfo = (specs) => {
    if (!specs) return [];
    // Simple parsing for demo: "315/80 R22.5 delantera 295/80 R22.5 trasera"
    const parts = specs.split(' ');
    // This is a naive parser, in production use regex
    return [
        { pos: isEs ? "Eje Delantero" : "Front Axle", spec: specs.split('delantera')[0] || specs },
        { pos: isEs ? "Eje Trasero" : "Rear Axle", spec: specs.split('delantera')[1]?.replace('trasera', '') || '-' }
    ];
  };

  // --- VEHICLE PROFILE VIEW ---
  if (viewMode === "detail" && selectedVehicle) {
    return (
      <div className="w-full max-w-7xl mx-auto p-6 animate-in fade-in slide-in-from-bottom-4">
        
        {/* ================= PRINT LAYOUT (Hoja de Vida) ================= */}
        <div className="hidden print:block bg-white p-8 w-full max-w-[210mm] mx-auto">
            {/* Header */}
            <div className="flex justify-between items-start mb-8 border-b-2 border-slate-900 pb-6">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-slate-900 flex items-center justify-center text-white font-bold text-3xl shadow-sm">
                        V
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-wide leading-none mb-1">
                            {isEs ? "Informe del Vehículo" : "Vehicle Report"}
                        </h1>
                        <p className="text-sm text-slate-500 font-medium">
                            VectorIA Fleet Management System
                        </p>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">{isEs ? "Fecha de Reporte" : "Report Date"}</div>
                    <div className="font-mono text-slate-900 font-bold">{new Date().toLocaleDateString()}</div>
                    <div className="text-xs text-slate-400 mt-1">{new Date().toLocaleTimeString()}</div>
                </div>
            </div>

            {/* Section 1: Vehicle Identity */}
            <div className="flex gap-8 mb-8">
                {/* Photo */}
                <div className="w-1/3">
                    <div className="aspect-[4/3] rounded-lg border-2 border-slate-100 overflow-hidden relative bg-slate-50">
                        <img 
                            src={selectedVehicle.image || "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000"} 
                            alt={selectedVehicle.plate}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="mt-4 text-center">
                        <h2 className="text-4xl font-bold text-slate-900 mb-1">{selectedVehicle.plate}</h2>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${
                            selectedVehicle.status === 'operational' 
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                                : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}>
                            {selectedVehicle.status === 'operational' ? (isEs ? "Operativo" : "Operational") : (isEs ? "Mantenimiento" : "Maintenance")}
                        </span>
                    </div>
                </div>

                {/* Main Details */}
                <div className="w-2/3">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                        {isEs ? "Información General" : "General Information"}
                    </h3>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                        <div>
                            <span className="block text-xs text-slate-500 mb-1">{isEs ? "Marca / Línea" : "Brand / Line"}</span>
                            <span className="block font-bold text-slate-900 text-lg">{selectedVehicle.brand}</span>
                        </div>
                        <div>
                            <span className="block text-xs text-slate-500 mb-1">{isEs ? "Modelo" : "Model"}</span>
                            <span className="block font-bold text-slate-900 text-lg">{selectedVehicle.model}</span>
                        </div>
                        <div>
                            <span className="block text-xs text-slate-500 mb-1">{isEs ? "Año" : "Year"}</span>
                            <span className="block font-bold text-slate-900 text-lg">{selectedVehicle.year}</span>
                        </div>
                        <div>
                            <span className="block text-xs text-slate-500 mb-1">{isEs ? "Tipo" : "Type"}</span>
                            <span className="block font-bold text-slate-900 capitalize text-lg">{selectedVehicle.vehicle_type}</span>
                        </div>
                        <div className="col-span-2 mt-2">
                            <span className="block text-xs text-slate-500 mb-1">{isEs ? "Dependencia Asignada" : "Department"}</span>
                            <span className="block font-medium text-slate-900 bg-slate-50 p-2 rounded border border-slate-100">
                                {selectedVehicle.dependencia || "-"}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Section 2: Technical Specs */}
            <div className="mb-8">
                <h3 className="text-sm font-bold text-slate-900 bg-slate-100 p-2 rounded mb-4 uppercase tracking-wider">
                    {isEs ? "Especificaciones Técnicas" : "Technical Specifications"}
                </h3>
                <div className="grid grid-cols-4 gap-4">
                    <div className="p-3 border border-slate-100 rounded">
                        <span className="block text-[10px] text-slate-400 uppercase mb-1">{isEs ? "Combustible" : "Fuel"}</span>
                        <span className="font-bold text-slate-900">{selectedVehicle.fuel_type || "-"}</span>
                    </div>
                    <div className="p-3 border border-slate-100 rounded">
                        <span className="block text-[10px] text-slate-400 uppercase mb-1">{isEs ? "Cilindraje" : "Cylinder"}</span>
                        <span className="font-bold text-slate-900">{selectedVehicle.cylinder || "-"} cc</span>
                    </div>
                    <div className="p-3 border border-slate-100 rounded">
                        <span className="block text-[10px] text-slate-400 uppercase mb-1">{isEs ? "Motor" : "Engine"}</span>
                        <span className="font-mono text-sm text-slate-900">{selectedVehicle.engine_number || "-"}</span>
                    </div>
                    <div className="p-3 border border-slate-100 rounded">
                        <span className="block text-[10px] text-slate-400 uppercase mb-1">VIN / Chasis</span>
                        <span className="font-mono text-sm text-slate-900">{selectedVehicle.vin || "-"}</span>
                    </div>
                    <div className="p-3 border border-slate-100 rounded col-span-2">
                        <span className="block text-[10px] text-slate-400 uppercase mb-1">{isEs ? "Llantas Delanteras" : "Front Tires"}</span>
                        <span className="font-mono text-sm text-slate-900">{getTireInfo(selectedVehicle.tire_specs)[0]?.spec || "-"}</span>
                    </div>
                    <div className="p-3 border border-slate-100 rounded col-span-2">
                        <span className="block text-[10px] text-slate-400 uppercase mb-1">{isEs ? "Llantas Traseras" : "Rear Tires"}</span>
                        <span className="font-mono text-sm text-slate-900">{getTireInfo(selectedVehicle.tire_specs)[1]?.spec || "-"}</span>
                    </div>
                </div>
            </div>

            {/* Section 3: Legal & Status */}
            <div className="mb-8">
                <h3 className="text-sm font-bold text-slate-900 bg-slate-100 p-2 rounded mb-4 uppercase tracking-wider">
                    {isEs ? "Estado Legal y Documental" : "Legal Status"}
                </h3>
                <div className="grid grid-cols-3 gap-4">
                     <div className="flex justify-between items-center p-3 border-b border-slate-100">
                        <span className="text-sm text-slate-600">SOAT</span>
                        <span className={`font-mono font-bold ${new Date(selectedVehicle.soat_expiration) < new Date() ? 'text-red-600' : 'text-slate-900'}`}>
                            {selectedVehicle.soat_expiration || "-"}
                        </span>
                     </div>
                     <div className="flex justify-between items-center p-3 border-b border-slate-100">
                        <span className="text-sm text-slate-600">{isEs ? "Tecnicomecánica" : "Tech Inspection"}</span>
                        <span className={`font-mono font-bold ${new Date(selectedVehicle.tecnicomecanica_expiration) < new Date() ? 'text-red-600' : 'text-slate-900'}`}>
                            {selectedVehicle.tecnicomecanica_expiration || "-"}
                        </span>
                     </div>
                     <div className="flex justify-between items-center p-3 border-b border-slate-100">
                        <span className="text-sm text-slate-600">ID Interno / Sticker</span>
                        <span className="font-mono font-bold text-slate-900">
                            {selectedVehicle.sticker || "-"}
                        </span>
                     </div>
                </div>
            </div>

            {/* Section 4: History - Mileage */}
            <div className="mb-8">
                <h3 className="text-sm font-bold text-slate-900 bg-slate-100 p-2 rounded mb-4 uppercase tracking-wider">
                    {isEs ? "Historial de Kilometraje" : "Mileage History"}
                </h3>
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                        <tr>
                            <th className="px-4 py-2">{isEs ? "Fecha" : "Date"}</th>
                            <th className="px-4 py-2">{isEs ? "Kilometraje" : "Mileage"}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {(selectedVehicle.mileage_history || []).slice(0, 5).map((log, idx) => (
                            <tr key={idx}>
                                <td className="px-4 py-2 font-mono text-slate-600">{log.date}</td>
                                <td className="px-4 py-2 font-bold text-slate-900">{log.kilometers.toLocaleString()} km</td>
                            </tr>
                        ))}
                        {(!selectedVehicle.mileage_history || selectedVehicle.mileage_history.length === 0) && (
                            <tr>
                                <td colSpan="2" className="px-4 py-4 text-center text-slate-400 italic text-xs">
                                    {isEs ? "Sin registros" : "No records"}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Section 5: History - Maintenance */}
            <div className="mb-12">
                <h3 className="text-sm font-bold text-slate-900 bg-slate-100 p-2 rounded mb-4 uppercase tracking-wider">
                    {isEs ? "Historial de Mantenimiento" : "Maintenance History"}
                </h3>
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                        <tr>
                            <th className="px-4 py-2 w-32">{isEs ? "Fecha" : "Date"}</th>
                            <th className="px-4 py-2">{isEs ? "Descripción" : "Description"}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {(selectedVehicle.maintenance_history || []).slice(0, 10).map((log, idx) => (
                            <tr key={idx}>
                                <td className="px-4 py-2 font-mono text-slate-600 align-top">{log.date}</td>
                                <td className="px-4 py-2 text-slate-900 align-top">{log.description}</td>
                            </tr>
                        ))}
                        {(!selectedVehicle.maintenance_history || selectedVehicle.maintenance_history.length === 0) && (
                            <tr>
                                <td colSpan="2" className="px-4 py-8 text-center text-slate-400 italic">
                                    {isEs ? "Sin registros de mantenimiento" : "No maintenance records"}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Footer Signatures */}
            <div className="grid grid-cols-2 gap-16 mt-auto pt-16">
                <div className="border-t border-slate-300 pt-2 text-center">
                    <p className="text-sm font-bold text-slate-900">{isEs ? "Responsable de Flota" : "Fleet Manager"}</p>
                    <p className="text-xs text-slate-400 mt-1">Firma y Sello</p>
                </div>
                <div className="border-t border-slate-300 pt-2 text-center">
                    <p className="text-sm font-bold text-slate-900">{isEs ? "Conductor Asignado" : "Assigned Driver"}</p>
                    <p className="text-xs text-slate-400 mt-1">Firma</p>
                </div>
            </div>
        </div>

        {/* ================= SCREEN LAYOUT (Interactive) ================= */}
        <div className="print:hidden">
            {/* Header / Navigation */}
            <div className="flex items-center justify-between mb-6">
            <button 
                onClick={() => {
                setViewMode("list");
                setSelectedVehicle(null);
                }}
                className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors font-medium"
            >
                <span>←</span> {isEs ? "Volver al listado" : "Back to list"}
            </button>
            <div className="flex gap-3">
                <button 
                    onClick={handleOpenPreop}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium shadow-sm"
                >
                    <Icons.ClipboardDocumentCheck className="w-5 h-5" />
                    {isEs ? "Realizar Preoperacional" : "Run Inspection"}
                </button>
                <button 
                    onClick={handlePrint}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium"
                >
                    <Icons.DocumentCheck className="w-5 h-5" />
                    {isEs ? "Imprimir Hoja de Vida" : "Print Resume"}
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-vectoria-primary text-white rounded-lg hover:bg-slate-800 transition-colors font-medium">
                    <Icons.PencilSquare className="w-5 h-5" />
                    {isEs ? "Editar Vehículo" : "Edit Vehicle"}
                </button>
            </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Profile Card */}
            <div className="space-y-6">
                <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="h-48 bg-slate-900 relative">
                    <img 
                        src={selectedVehicle.image || "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000"} 
                        alt={selectedVehicle.plate}
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6">
                        <h1 className="text-3xl font-bold text-white mb-1">{selectedVehicle.plate}</h1>
                        <p className="text-slate-200 font-medium">{selectedVehicle.brand} {selectedVehicle.model}</p>
                    </div>
                </div>
                <div className="p-6 space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                        <span className="text-slate-500 text-sm">{isEs ? "Tipo" : "Type"}</span>
                        <span className="font-semibold text-slate-900 capitalize">{selectedVehicle.vehicle_type}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                        <span className="text-slate-500 text-sm">{isEs ? "Año" : "Year"}</span>
                        <span className="font-semibold text-slate-900">{selectedVehicle.year}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                        <span className="text-slate-500 text-sm">VIN</span>
                        <span className="font-mono text-xs text-slate-900 bg-slate-100 px-2 py-1 rounded">{selectedVehicle.vin}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                        <span className="text-slate-500 text-sm">{isEs ? "Motor" : "Engine"}</span>
                        <span className="font-mono text-xs text-slate-900 bg-slate-100 px-2 py-1 rounded">{selectedVehicle.engine_number}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                        <span className="text-slate-500 text-sm">{isEs ? "Dependencia" : "Department"}</span>
                        <span className="font-semibold text-xs text-slate-900 text-right max-w-[50%] leading-tight">{selectedVehicle.dependencia || "-"}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                        <span className="text-slate-500 text-sm">Sticker / ID</span>
                        <span className="font-mono text-xs text-slate-900 bg-slate-100 px-2 py-1 rounded">{selectedVehicle.sticker || "-"}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                        <span className="text-slate-500 text-sm">{isEs ? "Combustible" : "Fuel"}</span>
                        <span className="font-semibold text-slate-900">{selectedVehicle.fuel_type || "-"}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                        <span className="text-slate-500 text-sm">{isEs ? "Cilindraje" : "Cylinder"}</span>
                        <span className="font-semibold text-slate-900">{selectedVehicle.cylinder || "-"}</span>
                    </div>
                    <div className="flex justify-between items-start py-2 border-b border-slate-100">
                        <span className="text-slate-500 text-sm">{isEs ? "Llantas" : "Tires"}</span>
                        <div className="text-right">
                            {getTireInfo(selectedVehicle.tire_specs).map((tire, idx) => (
                                <div key={idx} className="flex flex-col mb-1 last:mb-0">
                                    <span className="text-[10px] text-slate-400 uppercase">{tire.pos}</span>
                                    <span className="font-mono text-xs text-slate-900">{tire.spec}</span>
                                </div>
                            ))}
                            {getTireInfo(selectedVehicle.tire_specs).length === 0 && (
                                <span className="font-mono text-[10px] text-slate-900">-</span>
                            )}
                        </div>
                    </div>
                    <div className="flex justify-between items-center py-2 pt-4">
                        <span className="text-slate-500 text-sm font-medium">{isEs ? "Último Preoperacional" : "Last Inspection"}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className={`w-2 h-2 rounded-full ${selectedVehicle.last_preop_date ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
                        <span className="text-sm font-medium text-slate-900">
                            {selectedVehicle.last_preop_date 
                                ? new Date(selectedVehicle.last_preop_date).toLocaleDateString() 
                                : (isEs ? "Pendiente" : "Pending")}
                        </span>
                        {selectedVehicle.last_preop_date && (
                            <span className="text-xs text-slate-500 ml-auto">
                                {new Date(selectedVehicle.last_preop_date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                            </span>
                        )}
                    </div>
                </div>
                </div>

                {/* Quick Actions (Add Log) */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-6">
                    
                    {/* Mileage Module */}
                    <div>
                        <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <Icons.Truck className="w-5 h-5 text-vectoria-primary" />
                            {isEs ? "Registrar Kilometraje" : "Log Mileage"}
                        </h3>
                        <div className="flex gap-2">
                            <input 
                                type="number" 
                                placeholder="Km" 
                                value={mileageInput}
                                onChange={(e) => setMileageInput(e.target.value)}
                                className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-vectoria-primary outline-none" 
                            />
                            <button 
                                onClick={handleMileageSubmit}
                                className="px-4 py-2 bg-slate-900 text-white rounded-xl font-medium text-sm hover:bg-slate-800 transition"
                            >
                                {isEs ? "Guardar" : "Save"}
                            </button>
                        </div>
                    </div>

                    <div className="border-t border-slate-100"></div>

                    {/* Maintenance Module */}
                    <div>
                        <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <Icons.WrenchScrewdriver className="w-5 h-5 text-vectoria-primary" />
                            {isEs ? "Registrar Mantenimiento" : "Log Maintenance"}
                        </h3>
                        <div className="space-y-3">
                            <textarea 
                                placeholder={isEs ? "¿Qué se le hizo al vehículo?" : "What was done?"} 
                                value={maintenanceDesc}
                                onChange={(e) => setMaintenanceDesc(e.target.value)}
                                className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-vectoria-primary outline-none h-24 resize-none" 
                            />
                            <div className="flex gap-2">
                                <input 
                                    type="date" 
                                    value={maintenanceDate}
                                    onChange={(e) => setMaintenanceDate(e.target.value)}
                                    className="w-1/2 px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-vectoria-primary outline-none" 
                                />
                                <button 
                                    onClick={handleMaintenanceSubmit}
                                    className="w-1/2 py-2 bg-slate-900 text-white rounded-xl font-medium text-sm hover:bg-slate-800 transition"
                                >
                                    {isEs ? "Guardar" : "Save"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Column: Details & History */}
            <div className="lg:col-span-2 space-y-8">
                
                {/* VectorIA Recommendations */}
                <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vectoria-primary to-slate-900 flex items-center justify-center text-white">
                            <Icons.Sparkles className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">VectorIA Insights</h2>
                            <p className="text-xs text-slate-500 uppercase tracking-wider">{isEs ? "Recomendaciones Prescriptivas" : "Prescriptive Recommendations"}</p>
                        </div>
                    </div>

                    <div className="space-y-3">
                        {/* Urgent */}
                        <div className="flex items-start gap-4 p-4 bg-red-50 border border-red-100 rounded-2xl">
                            <div className="mt-1 text-red-600"><Icons.ExclamationTriangle className="w-5 h-5" /></div>
                            <div>
                                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700 uppercase tracking-wide mb-1">
                                    {isEs ? "Prioridad Urgente" : "Urgent Priority"}
                                </span>
                                <p className="text-slate-800 font-medium">Reemplazar amortiguador trasero izquierdo.</p>
                                <p className="text-xs text-slate-500 mt-1">Detectado por análisis de vibración en ruta - 04/02/2026</p>
                            </div>
                        </div>

                        {/* High */}
                        <div className="flex items-start gap-4 p-4 bg-orange-50 border border-orange-100 rounded-2xl">
                            <div className="mt-1 text-orange-600"><Icons.Clock className="w-5 h-5" /></div>
                            <div>
                                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-orange-100 text-orange-700 uppercase tracking-wide mb-1">
                                    {isEs ? "Prioridad Alta" : "High Priority"}
                                </span>
                                <p className="text-slate-800 font-medium">Programar tecnicomecánica para el {selectedVehicle.tecnicomecanica_expiration}.</p>
                                <p className="text-xs text-slate-500 mt-1">Vencimiento próximo (Legal)</p>
                            </div>
                        </div>

                        {/* Medium */}
                        <div className="flex items-start gap-4 p-4 bg-amber-50 border border-amber-100 rounded-2xl">
                            <div className="mt-1 text-amber-600"><Icons.WrenchScrewdriver className="w-5 h-5" /></div>
                            <div>
                                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700 uppercase tracking-wide mb-1">
                                    {isEs ? "Prioridad Media" : "Medium Priority"}
                                </span>
                                <p className="text-slate-800 font-medium">Verificar estado de las llantas.</p>
                                <p className="text-xs text-slate-500 mt-1">Desgaste proyectado al 70% según kilometraje actual.</p>
                            </div>
                        </div>

                        {/* Low */}
                        <div className="flex items-start gap-4 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
                            <div className="mt-1 text-blue-600"><Icons.InformationCircle className="w-5 h-5" /></div>
                            <div>
                                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700 uppercase tracking-wide mb-1">
                                    {isEs ? "Prioridad Baja" : "Low Priority"}
                                </span>
                                <p className="text-slate-800 font-medium">Limpieza de inyectores sugerida para optimizar consumo.</p>
                                <p className="text-xs text-slate-500 mt-1">Recomendación basada en eficiencia de combustible histórica.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* History / Timeline */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
                    <h3 className="text-xl font-bold text-slate-900 mb-6">{isEs ? "Historial de Eventos" : "Event History"}</h3>
                    <div className="relative border-l-2 border-slate-100 ml-3 space-y-8">
                        {(selectedVehicle.history || []).map((event, idx) => (
                            <div key={idx} className="relative pl-8">
                                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-vectoria-primary"></div>
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                                    <span className="text-sm font-mono text-slate-500">{event.date}</span>
                                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide
                                        ${event.type === 'maintenance' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}
                                    `}>
                                        {event.type}
                                    </span>
                                </div>
                                <h4 className="text-base font-semibold text-slate-900">{event.description}</h4>
                                {event.cost && <p className="text-sm text-slate-600 mt-1 font-mono">Cost: {event.cost}</p>}
                            </div>
                        ))}
                        {(!selectedVehicle.history || selectedVehicle.history.length === 0) && (
                            <div className="pl-8 text-slate-400 italic text-sm">
                                {isEs ? "No hay registros recientes." : "No recent records."}
                            </div>
                        )}
                    </div>
                </div>

            </div>
            </div>
        </div>

        {/* Preoperational Modal */}
        {showPreopModal && (
            <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto print:hidden">
                <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl animate-in fade-in zoom-in-95 my-8">
                    {/* Header */}
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white rounded-t-3xl z-10">
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">{isEs ? "Inspección Preoperacional" : "Pre-operational Inspection"}</h2>
                            <p className="text-sm text-slate-500">{selectedVehicle.plate} - {new Date().toLocaleDateString()}</p>
                        </div>
                        <button onClick={() => setShowPreopModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                            <span className="text-2xl leading-none">&times;</span>
                        </button>
                    </div>
                    
                    {/* Form Content */}
                    <form onSubmit={handleSavePreop} className="p-6 space-y-8">
                        {/* Driver & Mileage */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">{isEs ? "Fecha y Hora" : "Date & Time"}</label>
                                <input 
                                    type="datetime-local" 
                                    required
                                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    value={preopData.datetime}
                                    onChange={e => setPreopData({...preopData, datetime: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">{isEs ? "Conductor" : "Driver"}</label>
                                <input 
                                    type="text" 
                                    required
                                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    value={preopData.driver}
                                    onChange={e => setPreopData({...preopData, driver: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">{isEs ? "Kilometraje" : "Mileage"}</label>
                                <input 
                                    type="number" 
                                    required
                                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    value={preopData.mileage}
                                    onChange={e => setPreopData({...preopData, mileage: e.target.value})}
                                />
                            </div>
                        </div>

                        {/* Checklist Sections */}
                        {[
                            { title: isEs ? "Niveles de Fluidos" : "Fluid Levels", icon: Icons.Wrench, items: [
                                { key: "fluids_oil", label: isEs ? "Aceite de Motor" : "Engine Oil" },
                                { key: "fluids_brake", label: isEs ? "Líquido de Frenos" : "Brake Fluid" },
                                { key: "fluids_coolant", label: isEs ? "Refrigerante" : "Coolant" },
                                { key: "fluids_washer", label: isEs ? "Líquido Limpiaparabrisas" : "Washer Fluid" }
                            ]},
                            { title: isEs ? "Llantas" : "Tires", icon: Icons.Truck, items: [
                                { key: "tires_pressure", label: isEs ? "Presión de Aire" : "Air Pressure" },
                                { key: "tires_tread", label: isEs ? "Labrado / Estado" : "Tread / Condition" },
                                { key: "tires_spare", label: isEs ? "Llanta de Repuesto" : "Spare Tire" }
                            ]},
                            { title: isEs ? "Luces y Visibilidad" : "Lights & Visibility", icon: Icons.Bolt, items: [
                                { key: "lights_head", label: isEs ? "Luces Altas/Bajas" : "Headlights" },
                                { key: "lights_brake", label: isEs ? "Luces de Freno" : "Brake Lights" },
                                { key: "lights_turn", label: isEs ? "Direccionales" : "Turn Signals" },
                                { key: "visibility_mirrors", label: isEs ? "Espejos Laterales" : "Mirrors" },
                                { key: "visibility_wipers", label: isEs ? "Plumillas" : "Wipers" }
                            ]},
                            { title: isEs ? "Seguridad y Equipo" : "Safety & Equipment", icon: Icons.ShieldCheck, items: [
                                { key: "brakes_hand", label: isEs ? "Freno de Mano" : "Handbrake" },
                                { key: "brakes_pedal", label: isEs ? "Freno de Pedal" : "Pedal Brake" },
                                { key: "safety_horn", label: isEs ? "Pito / Bocina" : "Horn" },
                                { key: "safety_extinguisher", label: isEs ? "Extintor Vigente" : "Extinguisher" },
                                { key: "safety_kit", label: isEs ? "Equipo de Carretera" : "Safety Kit" },
                                { key: "documents", label: isEs ? "Documentos al Día" : "Documents" }
                            ]}
                        ].map((section, idx) => (
                            <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <section.icon className="w-5 h-5 text-slate-400" />
                                    {section.title}
                                </h3>
                                <div className="space-y-3">
                                    {section.items.map((item) => (
                                        <div key={item.key} className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-100">
                                            <span className="text-sm font-medium text-slate-700">{item.label}</span>
                                            <div className="flex gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => setPreopData({...preopData, [item.key]: true})}
                                                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${preopData[item.key] ? 'bg-emerald-100 text-emerald-700 ring-2 ring-emerald-500' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                                                >
                                                    {isEs ? "BIEN" : "OK"}
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setPreopData({...preopData, [item.key]: false})}
                                                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${!preopData[item.key] ? 'bg-red-100 text-red-700 ring-2 ring-red-500' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                                                >
                                                    {isEs ? "MAL" : "BAD"}
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}

                        {/* Observations */}
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">{isEs ? "Observaciones" : "Observations"}</label>
                            <textarea 
                                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none h-24 resize-none"
                                placeholder={isEs ? "Detalle cualquier anomalía encontrada..." : "Detail any issues found..."}
                                value={preopData.observations}
                                onChange={e => setPreopData({...preopData, observations: e.target.value})}
                            ></textarea>
                        </div>

                        {/* Footer */}
                        <div className="flex gap-3 pt-4 border-t border-slate-100 sticky bottom-0 bg-white pb-0 z-10">
                             <button 
                                type="button"
                                onClick={() => setShowPreopModal(false)}
                                className="flex-1 py-3 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                             >
                                {isEs ? "Cancelar" : "Cancel"}
                             </button>
                             <button 
                                type="submit"
                                className="flex-1 py-3 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all transform active:scale-95"
                             >
                                {isEs ? "Registrar Inspección" : "Submit Inspection"}
                             </button>
                        </div>
                    </form>
                </div>
            </div>
        )}
      </div>
    );
  }
  // --- MAIN LIST VIEW ---
  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {isEs ? "Gestión de Flota" : "Fleet Management"}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {isEs
              ? "Control centralizado de vehículos y mantenimiento."
              : "Centralized vehicle control and maintenance."}
          </p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
                <input 
                    type="text" 
                    placeholder={isEs ? "Buscar por placa, marca..." : "Search by plate, brand..."}
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-slate-900 outline-none text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Icons.MagnifyingGlass className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            </div>
            <button
            onClick={() => setShowForm(!showForm)}
            className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
            <Icons.PlusCircle className="w-4 h-4" />
            {showForm
                ? (isEs ? "Cancelar" : "Cancel")
                : (isEs ? "Nuevo Vehículo" : "New Vehicle")}
            </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-slate-200 mb-6">
        <button
            onClick={() => setActiveTab("vehicles")}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === "vehicles" 
                ? "border-vectoria-primary text-vectoria-primary" 
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
        >
            {isEs ? "Vehículos" : "Vehicles"}
        </button>
        <button
            onClick={() => setActiveTab("drivers")}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === "drivers" 
                ? "border-vectoria-primary text-vectoria-primary" 
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
        >
            {isEs ? "Conductores" : "Drivers"}
        </button>
        <button
            onClick={() => setActiveTab("providers")}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === "providers" 
                ? "border-vectoria-primary text-vectoria-primary" 
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
        >
            {isEs ? "Proveedores" : "Providers"}
        </button>
        <button
            onClick={() => setActiveTab("budget")}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === "budget" 
                ? "border-vectoria-primary text-vectoria-primary" 
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
        >
            {isEs ? "Presupuesto" : "Budget"}
        </button>
      </div>

      {activeTab === "providers" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4">
            {providers.map(provider => (
                <div key={provider.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                            <Icons.Wrench className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900">{provider.name}</h3>
                            <p className="text-xs text-slate-500 uppercase tracking-wider">{provider.category}</p>
                        </div>
                    </div>
                    <div className="space-y-2 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                            <Icons.User className="w-4 h-4 text-slate-400" />
                            <span>{provider.contact}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Icons.Phone className="w-4 h-4 text-slate-400" />
                            <span>{provider.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Icons.MapPin className="w-4 h-4 text-slate-400" />
                            <span className="text-xs">{provider.address}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      ) : activeTab === "drivers" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4">
            {drivers.map(driver => (
                <div key={driver.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                        <img 
                            src={driver.photo} 
                            alt={driver.name} 
                            className="w-16 h-16 rounded-full object-cover border-2 border-slate-100"
                        />
                        <div>
                            <h3 className="font-bold text-slate-900">{driver.name}</h3>
                            <p className="text-xs text-slate-500 font-mono mt-1">ID: {driver.cedula}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{driver.phone}</p>
                        </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-slate-50">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                            {isEs ? "Vencimiento Licencias" : "License Expiry"}
                        </h4>
                        <div className="space-y-2">
                            {['a', 'b', 'c'].map(type => {
                                const expiry = driver[`license_${type}_expiry`];
                                if (!expiry) return null;
                                return (
                                    <div key={type} className="flex justify-between items-center text-sm">
                                        <span className="font-medium text-slate-700">Cat {type.toUpperCase()}</span>
                                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(expiry)}`}>
                                            {expiry}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between items-center">
                        <div>
                            <span className="text-xs text-slate-400 block">{isEs ? "Vehículo Asignado" : "Assigned Vehicle"}</span>
                            <span className="text-sm font-bold text-slate-700">{driver.assigned_vehicle || "-"}</span>
                        </div>
                        <button 
                            onClick={() => handleOpenDocs(driver)}
                            className="text-vectoria-primary text-sm font-medium hover:underline"
                        >
                            {isEs ? "Ver Documentos" : "View Documents"}
                        </button>
                    </div>
                </div>
            ))}
        </div>
      ) : activeTab === "budget" ? (
        <div className="animate-in fade-in slide-in-from-bottom-4 space-y-6">
             {/* Budget Overview Cards */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden">
                     <div className="relative z-10">
                         <p className="text-slate-400 text-sm font-medium mb-1">{isEs ? "Presupuesto Total 2026" : "Total Budget 2026"}</p>
                         <h3 className="text-3xl font-bold">$2,450,000,000</h3>
                         <div className="mt-4 flex items-center gap-2 text-emerald-400 text-sm bg-white/10 w-fit px-3 py-1 rounded-full">
                             <Icons.ChartBar className="w-4 h-4" />
                             <span>+12% vs 2025</span>
                         </div>
                     </div>
                     <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
                         <Icons.Banknotes className="w-48 h-48" />
                     </div>
                 </div>
                 <div className="bg-white border border-slate-200 rounded-3xl p-6">
                     <p className="text-slate-500 text-sm font-medium mb-1">{isEs ? "Ejecutado a la Fecha" : "Executed YTD"}</p>
                     <h3 className="text-3xl font-bold text-slate-900">$480,200,000</h3>
                     <div className="mt-4 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                         <div className="bg-vectoria-primary h-full w-[19.6%]"></div>
                     </div>
                     <p className="text-xs text-slate-400 mt-2 text-right">19.6% {isEs ? "utilizado" : "used"}</p>
                 </div>
                 <div className="bg-white border border-slate-200 rounded-3xl p-6">
                     <p className="text-slate-500 text-sm font-medium mb-1">{isEs ? "Disponible" : "Available"}</p>
                     <h3 className="text-3xl font-bold text-emerald-600">$1,969,800,000</h3>
                     <p className="text-xs text-slate-400 mt-4">{isEs ? "Para mantenimiento y reparaciones" : "For maintenance and repairs"}</p>
                 </div>
             </div>

             {/* Dependencies Breakdown */}
             <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
                 <h3 className="text-lg font-bold text-slate-900 mb-6">{isEs ? "Ejecución por Dependencia" : "Execution by Department"}</h3>
                 <div className="space-y-6">
                     {[
                         { name: "Recolección y Transporte de Aguas Residuales", budget: 850000000, used: 120000000 },
                         { name: "Distribución Agua Potable", budget: 620000000, used: 95000000 },
                         { name: "Mantenimiento General", budget: 450000000, used: 180000000 },
                         { name: "Administrativa", budget: 200000000, used: 15000000 },
                     ].map((dep, idx) => {
                         const percent = (dep.used / dep.budget) * 100;
                         return (
                             <div key={idx}>
                                 <div className="flex justify-between items-end mb-2">
                                     <span className="font-medium text-slate-700 text-sm">{dep.name}</span>
                                     <span className="text-xs font-mono text-slate-500">
                                         ${(dep.used/1000000).toFixed(1)}M / ${(dep.budget/1000000).toFixed(1)}M
                                     </span>
                                 </div>
                                 <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                                     <div 
                                         className={`h-full rounded-full ${percent > 70 ? 'bg-red-500' : percent > 40 ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                                         style={{ width: `${percent}%` }}
                                     ></div>
                                 </div>
                             </div>
                         );
                     })}
                 </div>
             </div>
        </div>
      ) : (
        <>
      {showForm && (
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-200 mb-8 animate-in fade-in slide-in-from-top-4">
          {successMsg && (
            <div className="mb-4 p-4 bg-green-50 text-green-700 rounded-xl border border-green-200 text-sm flex items-center gap-2">
                <Icons.CheckCircle className="w-5 h-5" />
                {successMsg}
            </div>
          )}
          {errorMsg && (
            <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 text-sm flex items-center gap-2">
                <Icons.ExclamationCircle className="w-5 h-5" />
                {errorMsg}
            </div>
          )}
          <h2 className="text-lg font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">
            {isEs ? "Registrar Nuevo Vehículo" : "Register New Vehicle"}
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Identification Section */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {isEs ? "Identificación" : "Identification"}
              </h3>
              
              {/* Photo Upload */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {isEs ? "Foto del Vehículo" : "Vehicle Photo"}
                </label>
                <div className="flex items-center gap-4">
                  {formData.photo_url && (
                    <img 
                      src={formData.photo_url} 
                      alt="Vehicle Preview" 
                      className="w-16 h-16 rounded-lg object-cover border border-slate-200"
                    />
                  )}
                  <label className="cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-600 px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2">
                    <Icons.Photo className="w-4 h-4" />
                    {isEs ? "Subir Foto" : "Upload Photo"}
                    <input 
                      type="file" 
                      className="hidden" 
                      accept="image/*"
                      onChange={handlePhotoUpload}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {isEs ? "Placa / Matrícula" : "Plate / License"}
                </label>
                <input
                  required
                  type="text"
                  className="w-full rounded-xl border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none"
                  value={formData.plate}
                  onChange={(e) => setFormData({...formData, plate: e.target.value.toUpperCase()})}
                  placeholder="AAA-000"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                    VIN (Chasis)
                    </label>
                    <input
                    type="text"
                    className="w-full rounded-xl border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-slate-900 outline-none"
                    value={formData.vin}
                    onChange={(e) => setFormData({...formData, vin: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                    {isEs ? "No. Motor" : "Engine No."}
                    </label>
                    <input
                    type="text"
                    className="w-full rounded-xl border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-slate-900 outline-none"
                    value={formData.engine_number}
                    onChange={(e) => setFormData({...formData, engine_number: e.target.value})}
                    />
                </div>
              </div>
            </div>

            {/* Technical Specs */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {isEs ? "Especificaciones Técnicas" : "Technical Specs"}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                    {isEs ? "Marca" : "Brand"}
                    </label>
                    <input
                    required
                    type="text"
                    className="w-full rounded-xl border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-slate-900 outline-none"
                    value={formData.brand}
                    onChange={(e) => setFormData({...formData, brand: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                    {isEs ? "Modelo/Línea" : "Model"}
                    </label>
                    <input
                    required
                    type="text"
                    className="w-full rounded-xl border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-slate-900 outline-none"
                    value={formData.model}
                    onChange={(e) => setFormData({...formData, model: e.target.value})}
                    />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                    {isEs ? "Año" : "Year"}
                    </label>
                    <input
                    type="number"
                    className="w-full rounded-xl border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-slate-900 outline-none"
                    value={formData.year}
                    onChange={(e) => setFormData({...formData, year: parseInt(e.target.value)})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                    {isEs ? "Fabricante" : "Manufacturer"}
                    </label>
                    <input
                    type="text"
                    className="w-full rounded-xl border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-slate-900 outline-none"
                    value={formData.manufacturer}
                    onChange={(e) => setFormData({...formData, manufacturer: e.target.value})}
                    />
                </div>
              </div>
            </div>

            {/* Legal & Expirations */}
            <div className="md:col-span-2 space-y-4 pt-4 border-t border-slate-100">
               <h3 className="text-xs font-bold text-amber-600 uppercase tracking-wider flex items-center gap-2">
                <Icons.Clock className="w-4 h-4" />
                {isEs ? "Vencimientos Legales (Crítico)" : "Legal Expirations (Critical)"}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-amber-50 p-4 rounded-xl border border-amber-100">
                <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1">
                    SOAT
                    </label>
                    <input
                    required
                    type="date"
                    className="w-full rounded-xl border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                    value={formData.soat_expiration}
                    onChange={(e) => setFormData({...formData, soat_expiration: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1">
                    {isEs ? "Tecnicomecánica" : "Mechanical Inspection"}
                    </label>
                    <input
                    required
                    type="date"
                    className="w-full rounded-xl border-slate-300 border px-3 py-2 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                    value={formData.tecnicomecanica_expiration}
                    onChange={(e) => setFormData({...formData, tecnicomecanica_expiration: e.target.value})}
                    />
                </div>
              </div>
            </div>

            <div className="md:col-span-2 flex justify-end gap-3 pt-4">
                <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                {isEs ? "Cancelar" : "Cancel"}
                </button>
                <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-xl disabled:opacity-50"
                >
                {loading ? "..." : (isEs ? "Guardar Vehículo" : "Save Vehicle")}
                </button>
            </div>
          </form>
        </div>
      )}

      {/* Fleet Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">{isEs ? "Placa" : "Plate"}</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">{isEs ? "Vehículo" : "Vehicle"}</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">{isEs ? "Tipo" : "Type"}</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">SOAT</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">{isEs ? "Tecno" : "Inspection"}</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">{isEs ? "Acciones" : "Actions"}</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {filteredVehicles.map((vehicle) => (
                        <tr key={vehicle.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4">
                                <span className="font-bold text-slate-900">{vehicle.plate}</span>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex flex-col">
                                    <span className="font-medium text-slate-800">{vehicle.brand} {vehicle.model}</span>
                                    <span className="text-xs text-slate-500">{vehicle.year}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className="inline-block px-2 py-1 bg-slate-100 rounded text-[10px] font-bold text-slate-600 uppercase tracking-wide">
                                    {vehicle.vehicle_type}
                                </span>
                            </td>
                            <td className="px-6 py-4">
                                <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(vehicle.soat_expiration)}`}>
                                    {vehicle.soat_expiration}
                                </span>
                            </td>
                            <td className="px-6 py-4">
                                <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(vehicle.tecnicomecanica_expiration)}`}>
                                    {vehicle.tecnicomecanica_expiration}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button 
                                    onClick={() => handleViewDetails(vehicle)}
                                    className="text-vectoria-primary font-medium text-sm hover:underline flex items-center justify-end gap-1"
                                >
                                    {isEs ? "Ver detalles" : "View details"} <span className="text-lg">→</span>
                                </button>
                            </td>
                        </tr>
                    ))}
                    {filteredVehicles.length === 0 && (
                        <tr>
                            <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                                {isEs ? "No se encontraron vehículos." : "No vehicles found."}
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
      </div>
    </>
    )}
      {/* Document Viewer Modal */}
      {showDocModal && selectedDriverDocs && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl animate-in fade-in zoom-in-95 my-8">
                {/* Header */}
                <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white rounded-t-3xl z-10">
                    <div className="flex items-center gap-4">
                        <img 
                            src={selectedDriverDocs.photo} 
                            alt={selectedDriverDocs.name} 
                            className="w-12 h-12 rounded-full object-cover border-2 border-slate-100"
                        />
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">{selectedDriverDocs.name}</h2>
                            <p className="text-sm text-slate-500">{isEs ? "Documentación Digital" : "Digital Documentation"}</p>
                        </div>
                    </div>
                    <button onClick={() => setShowDocModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <span className="text-2xl leading-none">&times;</span>
                    </button>
                </div>
                
                {/* Content */}
                <div className="p-6 bg-slate-50 min-h-[500px]">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* License A */}
                        {selectedDriverDocs.license_a_expiry && (
                            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="font-bold text-slate-800 flex items-center gap-2">
                                        <Icons.Identification className="w-5 h-5 text-vectoria-primary" />
                                        Licencia Categoría A
                                    </h3>
                                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${getStatusColor(selectedDriverDocs.license_a_expiry)}`}>
                                        Vence: {selectedDriverDocs.license_a_expiry}
                                    </span>
                                </div>
                                <div className="aspect-video bg-slate-100 rounded-xl flex items-center justify-center border-2 border-dashed border-slate-300 relative overflow-hidden group cursor-pointer">
                                    <div className="text-center">
                                        <Icons.Photo className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                                        <p className="text-xs text-slate-400">Frente</p>
                                    </div>
                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <p className="text-white font-medium text-sm">Ver Imagen</p>
                                    </div>
                                </div>
                                <div className="mt-4 aspect-video bg-slate-100 rounded-xl flex items-center justify-center border-2 border-dashed border-slate-300 relative overflow-hidden group cursor-pointer">
                                    <div className="text-center">
                                        <Icons.Photo className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                                        <p className="text-xs text-slate-400">Reverso</p>
                                    </div>
                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <p className="text-white font-medium text-sm">Ver Imagen</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* License C */}
                        {selectedDriverDocs.license_c_expiry && (
                            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="font-bold text-slate-800 flex items-center gap-2">
                                        <Icons.Identification className="w-5 h-5 text-vectoria-primary" />
                                        Licencia Categoría C
                                    </h3>
                                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${getStatusColor(selectedDriverDocs.license_c_expiry)}`}>
                                        Vence: {selectedDriverDocs.license_c_expiry}
                                    </span>
                                </div>
                                <div className="aspect-video bg-slate-100 rounded-xl flex items-center justify-center border-2 border-dashed border-slate-300 relative overflow-hidden group cursor-pointer">
                                    <div className="text-center">
                                        <Icons.Photo className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                                        <p className="text-xs text-slate-400">Frente</p>
                                    </div>
                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <p className="text-white font-medium text-sm">Ver Imagen</p>
                                    </div>
                                </div>
                                <div className="mt-4 aspect-video bg-slate-100 rounded-xl flex items-center justify-center border-2 border-dashed border-slate-300 relative overflow-hidden group cursor-pointer">
                                    <div className="text-center">
                                        <Icons.Photo className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                                        <p className="text-xs text-slate-400">Reverso</p>
                                    </div>
                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <p className="text-white font-medium text-sm">Ver Imagen</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                
                {/* Footer */}
                <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-white rounded-b-3xl">
                     <button 
                        onClick={() => setShowDocModal(false)}
                        className="px-6 py-2 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                     >
                        {isEs ? "Cerrar" : "Close"}
                     </button>
                     <button className="px-6 py-2 rounded-xl font-bold text-white bg-slate-900 hover:bg-slate-800 transition-colors flex items-center gap-2">
                        <Icons.ArrowDownTray className="w-4 h-4" />
                        {isEs ? "Descargar Todo" : "Download All"}
                     </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
}
