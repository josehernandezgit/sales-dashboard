'use client';

import { useState } from 'react';
import { TrendingUp, TrendingDown, Plus, Search, Filter, Eye, Edit, Trash2, Download, X, ChevronDown, DollarSign } from 'lucide-react';

interface Transaction {
  id: string;
  type: 'income' | 'expense';
  category: string;
  description: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending';
}

const categoryOptions = ['Ventas', 'Servicios', 'Hosting', 'Marketing', 'Software', 'Otro'];
const statusOptions = ['completed', 'pending'];

export default function SalesDashboardPage() {
  const [period, setPeriod] = useState('Abril 2026');
  const [showDropdown, setShowDropdown] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: '1', type: 'income', category: 'Ventas', description: 'Pago cliente Restaurant El Palmar', amount: 85000, date: '2026-04-05', status: 'completed' },
    { id: '2', type: 'income', category: 'Servicios', description: 'Diseño web - Abogado Muñoz', amount: 450000, date: '2026-04-04', status: 'completed' },
    { id: '3', type: 'expense', category: 'Hosting', description: 'Vercel Pro mensual', amount: -22000, date: '2026-04-03', status: 'completed' },
    { id: '4', type: 'expense', category: 'Marketing', description: 'Facebook Ads - Campaña Abril', amount: -45000, date: '2026-04-02', status: 'completed' },
    { id: '5', type: 'income', category: 'Ventas', description: 'Venta landing page - Gym Fitness', amount: 180000, date: '2026-04-01', status: 'pending' },
    { id: '6', type: 'expense', category: 'Software', description: 'Licencia Canva Pro', amount: -15000, date: '2026-03-31', status: 'completed' },
  ]);
  const [formData, setFormData] = useState({
    type: 'income' as 'income' | 'expense',
    category: 'Ventas',
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    status: 'completed' as 'completed' | 'pending'
  });

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = Math.abs(transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0));
  const netProfit = totalIncome - totalExpenses;
  const profitMargin = totalIncome > 0 ? Math.round((netProfit / totalIncome) * 100) : 0;

  const categoryTotals = categoryOptions.map(cat => ({
    name: cat,
    amount: transactions.filter(t => t.category === cat && t.type === 'income').reduce((sum, t) => sum + t.amount, 0)
  })).filter(c => c.amount > 0);

  const filteredTransactions = transactions.filter(t =>
    t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(formData.amount);
    if (!formData.description || isNaN(amount) || amount <= 0) return;

    if (editingTransaction) {
      setTransactions(prev => prev.map(t =>
        t.id === editingTransaction.id
          ? { ...t, ...formData, amount: formData.type === 'expense' ? -amount : amount }
          : t
      ));
    } else {
      const newTransaction: Transaction = {
        id: Date.now().toString(),
        ...formData,
        amount: formData.type === 'expense' ? -amount : amount
      };
      setTransactions(prev => [newTransaction, ...prev]);
    }
    resetForm();
  };

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setFormData({
      type: transaction.type,
      category: transaction.category,
      description: transaction.description,
      amount: Math.abs(transaction.amount).toString(),
      date: transaction.date,
      status: transaction.status
    });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Eliminar esta transacción?')) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  const resetForm = () => {
    setShowModal(false);
    setEditingTransaction(null);
    setFormData({
      type: 'income',
      category: 'Ventas',
      description: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      status: 'completed'
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Dashboard de Ventas</h1>
                <p className="text-sm text-slate-500">Gestión financiera de tu negocio</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => { setEditingTransaction(null); setShowModal(true); }} className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition text-sm font-medium">
                <Plus size={18} />
                Nueva Transacción
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          <div className="bg-white rounded-2xl p-5 border border-slate-200">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
                <TrendingUp size={18} className="text-emerald-600" />
              </div>
            </div>
            <p className="text-sm text-slate-500 mb-1">Ingresos</p>
            <p className="text-xl font-bold text-slate-900">${totalIncome.toLocaleString()}</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center">
                <TrendingDown size={18} className="text-rose-600" />
              </div>
            </div>
            <p className="text-sm text-slate-500 mb-1">Gastos</p>
            <p className="text-xl font-bold text-slate-900">${totalExpenses.toLocaleString()}</p>
          </div>

          <div className="bg-slate-900 rounded-2xl p-5 text-white">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <DollarSign size={18} />
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-1">Ganancia neta</p>
            <p className="text-xl font-bold">${netProfit.toLocaleString()}</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-sky-50 rounded-xl flex items-center justify-center">
                <TrendingUp size={18} className="text-sky-600" />
              </div>
            </div>
            <p className="text-sm text-slate-500 mb-1">Margen</p>
            <p className="text-xl font-bold text-slate-900">{profitMargin}%</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Chart placeholder */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-slate-900">Resumen mensual</h3>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                  <span className="text-xs text-slate-500">Ingresos</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                  <span className="text-xs text-slate-500">Gastos</span>
                </div>
              </div>
            </div>
            <div className="flex items-end justify-between h-40 px-4">
              {['Ene', 'Feb', 'Mar', 'Abr'].map((m, i) => {
                const incomeH = [380, 520, 610, 780][i];
                const expenseH = [120, 145, 180, 195][i];
                return (
                  <div key={m} className="flex gap-1.5 items-end">
                    <div className="w-8 flex flex-col justify-end items-center">
                      <div className="w-6 bg-slate-900 rounded-t-sm" style={{ height: `${incomeH * 0.2}px`, minHeight: '16px' }} />
                    </div>
                    <div className="w-8 flex flex-col justify-end items-center">
                      <div className="w-6 bg-slate-200 rounded-t-sm" style={{ height: `${expenseH * 0.2}px`, minHeight: '16px' }} />
                    </div>
                    <span className="text-xs text-slate-400 mt-2">{m}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Categories */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-5">Por categoría</h3>
            <div className="space-y-4">
              {categoryTotals.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-4">Sin datos</p>
              ) : (
                categoryTotals.map((cat) => {
                  const pct = Math.round((cat.amount / totalIncome) * 100);
                  const colors: Record<string, string> = {
                    'Ventas': 'bg-sky-500', 'Servicios': 'bg-emerald-500',
                    'Hosting': 'bg-violet-500', 'Marketing': 'bg-amber-500', 'Software': 'bg-rose-500', 'Otro': 'bg-slate-500'
                  };
                  return (
                    <div key={cat.name} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-2.5 h-2.5 rounded-full ${colors[cat.name] || 'bg-slate-500'}`} />
                          <span className="text-sm font-medium text-slate-700">{cat.name}</span>
                        </div>
                        <span className="text-sm font-semibold text-slate-900">${cat.amount.toLocaleString()}</span>
                      </div>
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full ${colors[cat.name] || 'bg-slate-500'} rounded-full`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <h3 className="font-semibold text-slate-900">Transacciones</h3>
            <div className="flex gap-2">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 w-56"
                />
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">Descripción</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">Categoría</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">Fecha</th>
                  <th className="text-right px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">Monto</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">Estado</th>
                  <th className="text-right px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-8 text-center text-slate-400">No hay transacciones</td>
                  </tr>
                ) : (
                  filteredTransactions.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50/50 transition">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${t.type === 'income' ? 'bg-emerald-50' : 'bg-rose-50'}`}>
                            {t.type === 'income' ? <TrendingUp size={14} className="text-emerald-600" /> : <TrendingDown size={14} className="text-rose-600" />}
                          </div>
                          <span className="text-sm font-medium text-slate-800">{t.description}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-600">{t.category}</td>
                      <td className="px-5 py-4 text-sm text-slate-500">{t.date}</td>
                      <td className="px-5 py-4 text-right">
                        <span className={`text-sm font-semibold ${t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {t.type === 'income' ? '+' : '-'}${Math.abs(t.amount).toLocaleString()}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${t.status === 'completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                          {t.status === 'completed' ? 'Completado' : 'Pendiente'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => handleEdit(t)} className="p-1.5 hover:bg-slate-100 rounded-md transition"><Edit size={14} className="text-slate-400" /></button>
                          <button onClick={() => handleDelete(t.id)} className="p-1.5 hover:bg-red-50 rounded-md transition"><Trash2 size={14} className="text-slate-400 hover:text-red-500" /></button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-slate-900">{editingTransaction ? 'Editar' : 'Nueva'} Transacción</h3>
              <button onClick={resetForm} className="p-2 hover:bg-slate-100 rounded-lg"><X size={20} className="text-slate-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700 mb-2 block">Tipo</label>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setFormData({...formData, type: 'income'})} className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition ${formData.type === 'income' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'}`}>Ingreso</button>
                  <button type="button" onClick={() => setFormData({...formData, type: 'expense'})} className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition ${formData.type === 'expense' ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'}`}>Gasto</button>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 mb-2 block">Descripción</label>
                <input type="text" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900 text-sm" placeholder="Descripción" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">Categoría</label>
                  <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900 text-sm">
                    {categoryOptions.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">Monto</label>
                  <input type="number" value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900 text-sm" placeholder="0" required min="1" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">Fecha</label>
                  <input type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900 text-sm" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">Estado</label>
                  <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value as 'completed' | 'pending'})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900 text-sm">
                    <option value="completed">Completado</option>
                    <option value="pending">Pendiente</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={resetForm} className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition">Cancelar</button>
                <button type="submit" className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition">{editingTransaction ? 'Guardar' : 'Crear'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
