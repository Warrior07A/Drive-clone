import { useState, useRef } from "react";

const NAV_ITEMS = [
  {
    label: "My Drive",
    active: true,
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={20} height={20}><path d="M3 9l4-4h10l4 4v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  },
  {
    label: "Computers",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={20} height={20}><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/></svg>,
  },
  {
    label: "Shared with me",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={20} height={20}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  },
  {
    label: "Recent",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={20} height={20}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  },
  {
    label: "Starred",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={20} height={20}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  },
  {
    label: "Trash",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={20} height={20}><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6m4-6v6"/><path d="M9 6V4h6v2"/></svg>,
  },
  {
    label: "Backups",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={20} height={20}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
  },
];

const STORAGE_ITEMS = [
  { label: "Storage", used: 60.8, total: 1024, color: "bg-white", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={18} height={18}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg> },
  { label: "Photos", used: 10.3, total: 1024, color: "bg-blue-200", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={18} height={18}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg> },
];

export default function DriveSidebar() {
  const [activeItem, setActiveItem] = useState("My Drive");
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files[0]) setSelectedFile(e.target.files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files[0]) setSelectedFile(e.dataTransfer.files[0]);
  };

  const handleUpload = () => {
    if (selectedFile) {
      alert(`Uploading: ${selectedFile.name}`);
      setShowUploadModal(false);
      setSelectedFile(null);
    }
  };

  const handleClose = () => {
    setShowUploadModal(false);
    setSelectedFile(null);
  };

  return (
    <div className="flex items-start justify-center min-h-screen bg-gray-100  ">
      {/* Sidebar */}
      <div className="w-200 min-h-screen rounded-3xl flex flex-col py-6 px-4 " style={{ background: "linear-gradient(160deg, #1a73e8 0%, #1557b0 100%)" }}>
        
        {/* Upload Button */}
        <button
          onClick={() => setShowUploadModal(true)}
          className="mx-2 mb-8 py-3 px-6 bg-white text-blue-700 font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 text-sm tracking-wide"
        >
          Upload New File
        </button>

        {/* Nav Items */}
        <nav className="flex flex-col gap-1 flex-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveItem(item.label)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 text-left
                ${activeItem === item.label
                  ? "bg-white/20 text-white"
                  : "text-blue-100 hover:bg-white/10 hover:text-white"
                }`}
            >
              <span className={activeItem === item.label ? "text-white" : "text-blue-200"}>
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Divider */}
        <div className="mx-4 my-5 border-t border-white/20" />

        {/* Storage Section */}
        <div className="px-2">
          <p className="text-xs font-semibold tracking-widest text-blue-200 mb-4 px-2">STORAGE DETAILS</p>
          <div className="flex flex-col gap-4">
            {STORAGE_ITEMS.map((item) => {
              const pct = Math.round((item.used / item.total) * 100);
              return (
                <div key={item.label} className="px-2">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-blue-200">{item.icon}</span>
                    <span className="text-white text-sm font-medium">{item.label}</span>
                  </div>
                  {/* Progress bar */}
                  <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden mb-1">
                    <div
                      className="h-full rounded-full bg-white transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-blue-200 text-xs">{item.used} GB of {item.total >= 1000 ? `${item.total / 1000} TB` : `${item.total} GB`} used</p>
                </div>
              );
            })}
          </div>

          <button className="mt-5 px-2 text-white text-sm font-semibold flex items-center gap-1 hover:underline transition-all">
            Upgrade Storage
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" width={14} height={14}>
              <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #1a73e8, #1557b0)" }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" width={18} height={18}>
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                </div>
                <h2 className="text-gray-800 font-semibold text-lg">Upload File</h2>
              </div>
              <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-1.5 transition-all">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" width={18} height={18}>
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="px-6 py-6">
              {/* Drop Zone */}
              <div
                onClick={() => fileInputRef.current.click()}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all duration-200 gap-3
                  ${dragOver ? "border-blue-500 bg-blue-50" : "border-gray-200 bg-gray-50 hover:border-blue-400 hover:bg-blue-50/50"}`}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${dragOver ? "bg-blue-100" : "bg-gray-100"}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke={dragOver ? "#1a73e8" : "#9ca3af"} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={28} height={28}>
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                </div>

                {selectedFile ? (
                  <div className="text-center">
                    <p className="text-blue-600 font-semibold text-sm">{selectedFile.name}</p>
                    <p className="text-gray-400 text-xs mt-1">{(selectedFile.size / 1024).toFixed(1)} KB</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="text-gray-600 font-medium text-sm">Drag & drop your file here</p>
                    <p className="text-gray-400 text-xs mt-1">or <span className="text-blue-500 font-semibold">click to browse</span></p>
                  </div>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={handleFileChange}
              />

              {selectedFile && (
                <div className="mt-3 flex items-center gap-2 px-3 py-2.5 bg-blue-50 rounded-xl border border-blue-100">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#1a73e8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={16} height={16}>
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
                  </svg>
                  <span className="text-blue-700 text-xs font-medium flex-1 truncate">{selectedFile.name}</span>
                  <button onClick={() => setSelectedFile(null)} className="text-blue-400 hover:text-blue-600 transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" width={14} height={14}>
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex gap-3 px-6 pb-6">
              <button
                onClick={handleClose}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                disabled={!selectedFile}
                className={`flex-1 py-2.5 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200
                  ${selectedFile
                    ? "hover:shadow-lg hover:scale-105 active:scale-100"
                    : "opacity-40 cursor-not-allowed"
                  }`}
                style={{ background: selectedFile ? "linear-gradient(135deg, #1a73e8, #1557b0)" : "#9ca3af" }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" width={16} height={16}>
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                Upload File
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
