import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Search, Filter } from 'lucide-react';
import api from '../services/api';
import HistoryTable from '../components/HistoryTable';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

export default function History() {
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await api.get('/user/history');
      setRecords(response.data);
    } catch (err: any) {
      setError('Failed to load history.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/user/history/${id}`);
      setRecords(records.filter(record => record.id !== id));
    } catch (err) {
      alert('Failed to delete record.');
    }
  };

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.email_text.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || record.prediction.toLowerCase() === filter;
    return matchesSearch && matchesFilter;
  });

  const spamCount = records.filter(r => r.prediction.toLowerCase() === 'spam').length;
  const safeCount = records.length - spamCount;
  
  const chartData = [
    { name: 'Spam', value: spamCount, color: '#EA4335' },
    { name: 'Safe', value: safeCount, color: '#34A853' },
  ];

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50">
        <Loader2 className="h-8 w-8 animate-spin text-[#4285F4]" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900">Detection History</h1>
          <p className="mt-2 text-gray-500">View and manage your past email analyses.</p>
        </motion.div>

        {error && (
          <div className="bg-red-50 text-red-500 p-4 rounded-lg mb-8">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 lg:col-span-1 flex flex-col items-center justify-center"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4 w-full text-left">Statistics</h3>
            {records.length > 0 ? (
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No data to display.</p>
            )}
            <div className="w-full grid grid-cols-2 gap-4 mt-4 text-center">
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-2xl font-bold text-gray-900">{records.length}</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Total</p>
              </div>
              <div className="bg-red-50 p-3 rounded-lg">
                <p className="text-2xl font-bold text-red-600">{spamCount}</p>
                <p className="text-xs text-red-500 uppercase tracking-wider mt-1">Spam</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 flex flex-col"
          >
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search emails..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-[#4285F4] focus:border-[#4285F4] sm:text-sm"
                />
              </div>
              <div className="relative w-full sm:w-48">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Filter className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-[#4285F4] focus:border-[#4285F4] sm:text-sm appearance-none bg-white"
                >
                  <option value="all">All Results</option>
                  <option value="spam">Spam Only</option>
                  <option value="not spam">Safe Only</option>
                </select>
              </div>
            </div>

            <HistoryTable records={filteredRecords} onDelete={handleDelete} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
