import React, { useState, useEffect, useMemo } from 'react';
import { 
  Shield, 
  Activity, 
  Database, 
  Lock, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Search, 
  Filter, 
  Play, 
  Users, 
  Server,
  RefreshCw,
  FileText,
  Eye,
  ShieldAlert,
  Network
} from 'lucide-react';

// --- DUMMY DATA ---

const DUMMY_LOGS = [
  { id: 1, user: 'johndoe_de', ip: '192.168.1.45', db: 'prod_customer_db', time: '2026-05-12 07:15:22', status: 'Normal', detail: 'SELECT query execution' },
  { id: 2, user: 'sys_admin', ip: '10.0.0.5', db: 'finance_dw', time: '2026-05-12 07:20:01', status: 'Normal', detail: 'Routine backup process' },
  { id: 3, user: 'unknown_agent', ip: '45.22.11.99', db: 'hr_payroll_db', time: '2026-05-12 07:45:10', status: 'Blocked', detail: 'Multiple failed logins from foreign IP' },
  { id: 4, user: 'analyst_sarah', ip: '192.168.1.112', db: 'prod_customer_db', time: '2026-05-12 07:50:05', status: 'Suspicious', detail: 'High volume data extraction (>5GB)' },
  { id: 5, user: 'dev_api_service', ip: '10.0.1.20', db: 'staging_db', time: '2026-05-12 07:52:33', status: 'Normal', detail: 'API token refresh' },
  { id: 6, user: 'guest_user', ip: '192.168.2.50', db: 'finance_dw', time: '2026-05-12 07:55:00', status: 'Suspicious', detail: 'Access attempt to restricted table' },
  { id: 7, user: 'mike_etl', ip: '10.0.5.15', db: 'raw_events_db', time: '2026-05-12 07:56:12', status: 'Normal', detail: 'Batch insert operation' },
];

const DUMMY_DATASETS = [
  { id: 'DS-001', name: 'Product Catalog', category: 'Master Data', sensitivity: 'Public', owner: 'Data Team' },
  { id: 'DS-002', name: 'Q1 2026 Sales Aggregates', category: 'Analytics', sensitivity: 'Internal', owner: 'Sales Analyst' },
  { id: 'DS-003', name: 'User Behavioral Logs', category: 'Telemetry', sensitivity: 'Confidential', owner: 'Data Engineering' },
  { id: 'DS-004', name: 'Customer PII (KTP, CC)', category: 'Customer Data', sensitivity: 'Restricted', owner: 'Compliance Sec' },
  { id: 'DS-005', name: 'Employee Salary Records', category: 'HR Data', sensitivity: 'Restricted', owner: 'HR Dept' },
  { id: 'DS-006', name: 'Marketing Campaign ROI', category: 'Marketing', sensitivity: 'Internal', owner: 'Marketing Team' },
];

const DUMMY_PIPELINES = [
  { 
    id: 'PL-101', 
    name: 'PostgreSQL to Redshift (Core ETL)', 
    source: 'AWS RDS Postgres', 
    target: 'Amazon Redshift',
    status: 'Secure',
    checks: { encryption: true, api: true, masking: true, auth: true, backup: true }
  },
  { 
    id: 'PL-102', 
    name: 'Kafka Clickstream to S3 Data Lake', 
    source: 'Apache Kafka', 
    target: 'AWS S3',
    status: 'Warning',
    checks: { encryption: true, api: true, masking: false, auth: true, backup: true }
  },
  { 
    id: 'PL-103', 
    name: 'Legacy MySQL to Snowflake', 
    source: 'On-Prem MySQL', 
    target: 'Snowflake',
    status: 'Critical',
    checks: { encryption: false, api: false, masking: false, auth: true, backup: false }
  }
];

// --- COMPONENTS ---

const Badge = ({ type, text }) => {
  const styles = {
    Normal: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Suspicious: 'bg-amber-100 text-amber-700 border-amber-200',
    Blocked: 'bg-rose-100 text-rose-700 border-rose-200',
    Public: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Internal: 'bg-blue-100 text-blue-700 border-blue-200',
    Confidential: 'bg-orange-100 text-orange-700 border-orange-200',
    Restricted: 'bg-rose-100 text-rose-700 border-rose-200',
    Secure: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Warning: 'bg-amber-100 text-amber-700 border-amber-200',
    Critical: 'bg-rose-100 text-rose-700 border-rose-200',
  };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${styles[type] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
      {text || type}
    </span>
  );
};

const Card = ({ children, className = '' }) => (
  <div className={`bg-white border border-slate-200 shadow-sm rounded-2xl ${className}`}>
    {children}
  </div>
);

// --- VIEWS ---

const MonitoringView = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredLogs = useMemo(() => {
    return DUMMY_LOGS.filter(log => {
      const matchesSearch = log.user.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            log.ip.includes(searchTerm) || 
                            log.db.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === 'All' || log.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, filterStatus]);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Data Access & Threat Monitoring</h2>
        <p className="text-slate-500">Real-time monitoring aktivitas akses database dan deteksi anomali jaringan.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 border-l-4 border-l-cyan-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 mb-1">Total Event Hari Ini</p>
              <h3 className="text-3xl font-bold text-slate-900">12,458</h3>
            </div>
            <div className="p-3 bg-cyan-50 rounded-xl"><Activity className="text-cyan-600" size={24} /></div>
          </div>
        </Card>
        <Card className="p-6 border-l-4 border-l-amber-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 mb-1">Aktivitas Mencurigakan</p>
              <h3 className="text-3xl font-bold text-slate-900">24</h3>
            </div>
            <div className="p-3 bg-amber-50 rounded-xl"><AlertTriangle className="text-amber-600" size={24} /></div>
          </div>
        </Card>
        <Card className="p-6 border-l-4 border-l-rose-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 mb-1">IP Diblokir (Threats)</p>
              <h3 className="text-3xl font-bold text-slate-900">7</h3>
            </div>
            <div className="p-3 bg-rose-50 rounded-xl"><ShieldAlert className="text-rose-600" size={24} /></div>
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <Network size={20} className="text-cyan-600" /> Log Akses Jaringan
          </h3>
          <div className="flex gap-3 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Cari user, IP, atau DB..." 
                className="w-full bg-white border border-slate-300 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-900 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select 
              className="bg-white border border-slate-300 rounded-lg px-4 py-2 text-sm text-slate-900 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">Semua Status</option>
              <option value="Normal">Normal</option>
              <option value="Suspicious">Suspicious</option>
              <option value="Blocked">Blocked</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 text-sm border-b border-slate-200">
                <th className="p-4 font-semibold">Waktu Akses</th>
                <th className="p-4 font-semibold">User / Identitas</th>
                <th className="p-4 font-semibold">IP Address</th>
                <th className="p-4 font-semibold">Target Database</th>
                <th className="p-4 font-semibold">Status & Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {filteredLogs.length > 0 ? filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 text-slate-600">{log.time}</td>
                  <td className="p-4 font-medium text-slate-900 flex items-center gap-2">
                    <Users size={14} className="text-slate-400" /> {log.user}
                  </td>
                  <td className="p-4 text-slate-600 font-mono">{log.ip}</td>
                  <td className="p-4 text-cyan-700 flex items-center gap-2 font-medium">
                    <Database size={14} className="text-cyan-500" /> {log.db}
                  </td>
                  <td className="p-4">
                    <div className="flex flex-col gap-1 items-start">
                      <Badge type={log.status} />
                      <span className="text-xs text-slate-500">{log.detail}</span>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-slate-500">Tidak ada log yang sesuai dengan filter.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

const ClassificationView = () => {
  const [activeRole, setActiveRole] = useState('Admin');

  // RBAC Simulation Logic
  const canAccess = (sensitivity, role) => {
    if (role === 'Admin') return true;
    if (role === 'Data Engineer' && ['Public', 'Internal', 'Confidential'].includes(sensitivity)) return true;
    if (role === 'Analyst' && ['Public', 'Internal'].includes(sensitivity)) return true;
    if (role === 'Guest' && sensitivity === 'Public') return true;
    return false;
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Data Classification & Access Control</h2>
          <p className="text-slate-500">Pengelompokan data berdasarkan sensitivitas dan simulasi Hak Akses (RBAC).</p>
        </div>
        <div className="flex items-center gap-3 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
          <span className="text-sm text-slate-500 pl-2">Simulasikan sebagai:</span>
          <select 
            className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm text-cyan-700 font-semibold focus:outline-none focus:border-cyan-500"
            value={activeRole}
            onChange={(e) => setActiveRole(e.target.value)}
          >
            <option value="Admin">System Admin (Full Access)</option>
            <option value="Data Engineer">Data Engineer</option>
            <option value="Analyst">Data Analyst</option>
            <option value="Guest">Guest User</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {['Public', 'Internal', 'Confidential', 'Restricted'].map(level => {
          const count = DUMMY_DATASETS.filter(d => d.sensitivity === level).length;
          const styles = {
            Public: 'border-emerald-200 bg-emerald-50 text-emerald-700',
            Internal: 'border-blue-200 bg-blue-50 text-blue-700',
            Confidential: 'border-orange-200 bg-orange-50 text-orange-700',
            Restricted: 'border-rose-200 bg-rose-50 text-rose-700',
          };
          return (
            <Card key={level} className={`p-4 border-t-4 text-center ${styles[level].replace('text-', 'border-t-').split(' ')[0]} ${styles[level].split(' ').slice(1).join(' ')}`}>
               <h4 className={`text-lg font-bold ${styles[level].split(' ')[2]}`}>{level}</h4>
               <p className="text-2xl font-bold text-slate-900 mt-1">{count}</p>
               <p className="text-xs text-slate-500 mt-1">Datasets</p>
            </Card>
          );
        })}
      </div>

      <Card className="overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <Lock size={20} className="text-cyan-600" /> Katalog Dataset & Izin Akses
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Menampilkan data yang dapat diakses oleh role: <strong className="text-cyan-600">{activeRole}</strong>
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 text-sm border-b border-slate-200">
                <th className="p-4 font-semibold">ID</th>
                <th className="p-4 font-semibold">Nama Dataset</th>
                <th className="p-4 font-semibold">Kategori</th>
                <th className="p-4 font-semibold">Data Owner</th>
                <th className="p-4 font-semibold">Sensitivitas</th>
                <th className="p-4 font-semibold text-center">Status Akses</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {DUMMY_DATASETS.map((dataset) => {
                const hasAccess = canAccess(dataset.sensitivity, activeRole);
                return (
                  <tr key={dataset.id} className={`transition-colors ${hasAccess ? 'hover:bg-slate-50' : 'bg-slate-50/50 opacity-60'}`}>
                    <td className="p-4 text-slate-500 font-mono">{dataset.id}</td>
                    <td className="p-4 font-medium text-slate-900 flex items-center gap-2">
                      <FileText size={16} className={hasAccess ? "text-cyan-500" : "text-slate-400"} /> 
                      {dataset.name}
                    </td>
                    <td className="p-4 text-slate-600">{dataset.category}</td>
                    <td className="p-4 text-slate-600">{dataset.owner}</td>
                    <td className="p-4">
                      <Badge type={dataset.sensitivity} />
                    </td>
                    <td className="p-4 text-center">
                      {hasAccess ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 text-xs font-semibold bg-emerald-100 border border-emerald-200 px-2 py-1 rounded">
                          <CheckCircle size={12} /> Granted
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-700 text-xs font-semibold bg-rose-100 border border-rose-200 px-2 py-1 rounded">
                          <Lock size={12} /> Denied
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

const PipelineView = () => {
  const [selectedPipeline, setSelectedPipeline] = useState(DUMMY_PIPELINES[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  const handleScan = () => {
    setIsScanning(true);
    setScanResult(null);
    // Simulate network scan delay
    setTimeout(() => {
      setIsScanning(false);
      setScanResult(selectedPipeline.status);
    }, 2500);
  };

  const CheckItem = ({ label, passed }) => (
    <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200">
      <span className="text-sm text-slate-600">{label}</span>
      {passed ? (
        <span className="flex items-center gap-1 text-emerald-600 text-xs font-bold"><CheckCircle size={14}/> Passed</span>
      ) : (
        <span className="flex items-center gap-1 text-rose-600 text-xs font-bold"><XCircle size={14}/> Failed</span>
      )}
    </div>
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Secure ETL Pipeline Validator</h2>
        <p className="text-slate-500">Validasi keamanan koneksi, enkripsi, dan integritas data pada proses ETL.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipeline List Sidebar */}
        <Card className="lg:col-span-1 p-4 flex flex-col gap-3 bg-slate-50">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Select Pipeline</h3>
          {DUMMY_PIPELINES.map(pl => (
            <div 
              key={pl.id}
              onClick={() => {setSelectedPipeline(pl); setScanResult(null);}}
              className={`p-4 rounded-xl cursor-pointer border transition-all ${selectedPipeline.id === pl.id ? 'bg-white border-cyan-300 shadow-sm ring-1 ring-cyan-200' : 'bg-white border-slate-200 hover:border-cyan-200'}`}
            >
              <div className="flex justify-between items-start mb-1">
                <h4 className="text-slate-900 font-medium text-sm">{pl.name}</h4>
                <Badge type={pl.status} />
              </div>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-2">
                 <Server size={10} /> {pl.source}
              </p>
            </div>
          ))}
        </Card>

        {/* Pipeline Detail & Scanner */}
        <Card className="lg:col-span-2 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-8 border-b border-slate-200 pb-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900">{selectedPipeline.name}</h3>
              <p className="text-sm text-slate-500">Pipeline ID: {selectedPipeline.id}</p>
            </div>
            <button 
              onClick={handleScan}
              disabled={isScanning}
              className={`px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-all ${
                isScanning 
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200' 
                  : 'bg-cyan-600 hover:bg-cyan-700 text-white shadow-md shadow-cyan-500/20'
              }`}
            >
              {isScanning ? <RefreshCw className="animate-spin" size={18} /> : <Play size={18} />}
              {isScanning ? 'Running Security Scan...' : 'Run Security Scan'}
            </button>
          </div>

          {/* Architecture Vis */}
          <div className="flex items-center justify-between bg-slate-50 p-6 rounded-xl border border-slate-200 mb-8 relative overflow-hidden">
            {isScanning && <div className="absolute inset-0 bg-cyan-500/10 animate-pulse"></div>}
            
            <div className="flex flex-col items-center z-10">
              <div className="w-16 h-16 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center mb-2 shadow-sm">
                <Database className="text-blue-500" size={24} />
              </div>
              <span className="text-xs font-medium text-slate-600 text-center">{selectedPipeline.source}</span>
            </div>

            <div className="flex-1 flex items-center justify-center px-4 z-10 relative">
               <div className="h-1 w-full bg-slate-200 relative rounded-full overflow-hidden">
                  {isScanning && <div className="absolute top-0 left-0 h-full bg-cyan-400 animate-[slide_1.5s_ease-in-out_infinite]"></div>}
               </div>
               <div className="absolute bg-white border border-cyan-200 px-4 py-2 rounded-lg flex items-center gap-2 text-cyan-700 text-sm font-semibold shadow-sm">
                 <RefreshCw size={16} className={isScanning ? "animate-spin text-cyan-500" : "text-cyan-500"} /> ETL Process
               </div>
            </div>

            <div className="flex flex-col items-center z-10">
              <div className="w-16 h-16 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center mb-2 shadow-sm">
                <Database className="text-emerald-500" size={24} />
              </div>
              <span className="text-xs font-medium text-slate-600 text-center">{selectedPipeline.target}</span>
            </div>
          </div>

          {/* Security Checklist */}
          <div className="mt-auto bg-slate-50 p-4 rounded-xl border border-slate-100">
            <h4 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Shield className="text-cyan-600" size={16} /> Security Compliance Checklist
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <CheckItem label="Data Encryption in Transit (TLS 1.3)" passed={selectedPipeline.checks.encryption} />
              <CheckItem label="Secure API Connection / VPC Peering" passed={selectedPipeline.checks.api} />
              <CheckItem label="PII Data Masking / Tokenization" passed={selectedPipeline.checks.masking} />
              <CheckItem label="Service Account Auth Token Valid" passed={selectedPipeline.checks.auth} />
              <CheckItem label="Automated Fallback & Backup Validated" passed={selectedPipeline.checks.backup} />
            </div>

            {scanResult && (
              <div className={`mt-6 p-4 rounded-xl border ${scanResult === 'Secure' ? 'bg-emerald-50 border-emerald-200' : scanResult === 'Warning' ? 'bg-amber-50 border-amber-200' : 'bg-rose-50 border-rose-200'}`}>
                <p className="text-sm text-center text-slate-700">
                  Scan completed. Pipeline status is currently: 
                  <strong className={`ml-2 ${scanResult === 'Secure' ? 'text-emerald-600' : scanResult === 'Warning' ? 'text-amber-600' : 'text-rose-600'}`}>
                    {scanResult.toUpperCase()}
                  </strong>
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slide {
          0% { width: 0%; left: 0; }
          50% { width: 100%; left: 0; }
          100% { width: 0%; left: 100%; }
        }
      `}} />
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [activeTab, setActiveTab] = useState('monitoring');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-cyan-200">
      <div className="flex h-screen overflow-hidden">
        
        {/* Sidebar Navigation */}
        <aside className="w-64 bg-white border-r border-slate-200 flex flex-col z-20 shadow-sm">
          <div className="p-6 border-b border-slate-100 flex items-center gap-3">
            <div className="bg-cyan-600 p-2 rounded-lg shadow-md shadow-cyan-500/20">
              <Shield className="text-white" size={24} />
            </div>
            <div>
              <h1 className="font-extrabold text-slate-900 text-lg leading-tight">DataSecOps</h1>
              <p className="text-[10px] text-cyan-600 font-bold tracking-widest uppercase">Engineer Portal</p>
            </div>
          </div>
          
          <nav className="flex-1 p-4 space-y-2">
            <button 
              onClick={() => setActiveTab('monitoring')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'monitoring' ? 'bg-cyan-50 text-cyan-700 border border-cyan-100 font-semibold shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-medium'}`}
            >
              <Activity size={18} className={activeTab === 'monitoring' ? 'text-cyan-600' : ''} />
              <span className="text-sm">Access Monitoring</span>
            </button>
            <button 
              onClick={() => setActiveTab('classification')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'classification' ? 'bg-cyan-50 text-cyan-700 border border-cyan-100 font-semibold shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-medium'}`}
            >
              <Lock size={18} className={activeTab === 'classification' ? 'text-cyan-600' : ''} />
              <span className="text-sm">Data Classification</span>
            </button>
            <button 
              onClick={() => setActiveTab('pipeline')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'pipeline' ? 'bg-cyan-50 text-cyan-700 border border-cyan-100 font-semibold shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-medium'}`}
            >
              <Network size={18} className={activeTab === 'pipeline' ? 'text-cyan-600' : ''} />
              <span className="text-sm">ETL Pipeline Sec</span>
            </button>
          </nav>

          <div className="p-4 border-t border-slate-100">
            <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="w-8 h-8 rounded-full bg-cyan-100 border border-cyan-200 flex items-center justify-center text-cyan-700 font-bold text-sm">
                DE
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">System Admin</p>
                <p className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Online
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-slate-50/50">
          <div className="p-8 max-w-7xl mx-auto">
            {activeTab === 'monitoring' && <MonitoringView />}
            {activeTab === 'classification' && <ClassificationView />}
            {activeTab === 'pipeline' && <PipelineView />}
          </div>
        </main>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
}