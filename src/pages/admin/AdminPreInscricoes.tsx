import React, { useEffect, useState } from 'react';
import { Search, Phone, X } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { PreEnrollment } from '../../types/index.ts';

export const AdminPreInscricoes: React.FC = () => {
  const { preEnrollments, updatePreEnrollmentStatus } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('Todas');
  const [selectedRecord, setSelectedRecord] = useState<PreEnrollment | null>(null);

  useEffect(() => {
    if (!selectedRecord) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedRecord(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedRecord]);

  const filteredRecords = preEnrollments.filter((item) => {
    const matchStatus = statusFilter === 'Todas' || item.status === statusFilter;
    const matchQuery =
      item.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.courseName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchQuery;
  });

  const getStatusBadge = (status: PreEnrollment['status']) => {
    switch (status) {
      case 'Pendente':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Contactado':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Aprovado':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Cancelado':
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-[#10385F]">
            Gestão de Pedidos de Matrícula e Pré-Inscrições
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Candidaturas recebidas diretamente a partir do portal público do ITPSS
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs bg-[#10385F] text-white px-3 py-1.5 rounded-xl font-bold tabular-nums">
            Total: {preEnrollments.length}
          </span>
          <span className="text-xs bg-[#F28C28] text-white px-3 py-1.5 rounded-xl font-bold tabular-nums">
            Pendentes: {preEnrollments.filter((p) => p.status === 'Pendente').length}
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="surface-card p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            aria-label="Pesquisar candidato, telefone ou código"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Pesquisar por candidato, telefone ou código..."
            className="input-field pl-9"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          {['Todas', 'Pendente', 'Contactado', 'Aprovado', 'Cancelado'].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                statusFilter === status
                  ? 'bg-[#1456A0] text-white shadow-xs'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="surface-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                <th scope="col" className="py-3.5 px-4">Código / Data</th>
                <th scope="col" className="py-3.5 px-4">Candidato</th>
                <th scope="col" className="py-3.5 px-4">Telefone</th>
                <th scope="col" className="py-3.5 px-4">Classe</th>
                <th scope="col" className="py-3.5 px-4">Curso Pretendido</th>
                <th scope="col" className="py-3.5 px-4">Estado</th>
                <th scope="col" className="py-3.5 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    Nenhum pedido de pré-inscrição encontrado.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="font-mono font-bold text-[#10385F] block tabular-nums">
                        {record.code}
                      </span>
                      <span className="text-[10px] text-slate-400 tabular-nums">{record.createdAt}</span>
                    </td>

                    <td className="py-3.5 px-4 font-bold text-[#10385F]">
                      {record.fullName}
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <a
                        href={`tel:${record.phone.replace(/[\s-]/g, '')}`}
                        className="text-[#1456A0] font-medium hover:underline flex items-center gap-1 tabular-nums"
                      >
                        <Phone className="w-3 h-3 text-[#F28C28] shrink-0" />
                        <span>{record.phone}</span>
                      </a>
                    </td>

                    <td className="py-3.5 px-4 font-medium whitespace-nowrap">{record.classLevel}</td>

                    <td className="py-3.5 px-4 font-semibold text-slate-700">
                      {record.courseName}
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold border whitespace-nowrap ${getStatusBadge(
                          record.status
                        )}`}
                      >
                        {record.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <select
                          aria-label={`Alterar estado de ${record.fullName}`}
                          value={record.status}
                          onChange={(e) =>
                            updatePreEnrollmentStatus(
                              record.id,
                              e.target.value as PreEnrollment['status']
                            )
                          }
                          className="py-1 px-2 text-[11px] rounded-lg border border-slate-200 bg-white font-medium text-slate-700 cursor-pointer"
                        >
                          <option value="Pendente">Pendente</option>
                          <option value="Contactado">Contactado</option>
                          <option value="Aprovado">Aprovado</option>
                          <option value="Cancelado">Cancelado</option>
                        </select>

                        <button
                          type="button"
                          onClick={() => setSelectedRecord(record)}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[11px] font-semibold cursor-pointer whitespace-nowrap"
                        >
                          Ver
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Modal */}
      {selectedRecord && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-preenrollment-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-fade-in"
          onClick={() => setSelectedRecord(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#F28C28] block tabular-nums">
                  {selectedRecord.code}
                </span>
                <h3 id="modal-preenrollment-title" className="font-extrabold text-base text-[#10385F]">
                  Ficha do Candidato
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label="Fechar ficha do candidato"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                <span className="text-slate-500 block font-medium">Nome Completo:</span>
                <span className="text-sm font-bold text-[#10385F] block">{selectedRecord.fullName}</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-500 block font-medium">Contacto:</span>
                  <span className="font-bold text-[#1456A0] tabular-nums">{selectedRecord.phone}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-500 block font-medium">Classe:</span>
                  <span className="font-bold text-slate-800">{selectedRecord.classLevel}</span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block font-medium">Curso Pretendido:</span>
                <span className="font-bold text-[#10385F]">{selectedRecord.courseName}</span>
              </div>

              {selectedRecord.message && (
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-500 block font-medium">Mensagem do Candidato:</span>
                  <p className="text-slate-700 italic mt-0.5">{selectedRecord.message}</p>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                className="btn-tactile px-4 py-2 bg-[#1456A0] hover:bg-[#10385F] text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

