import React, { useEffect, useState } from 'react';
import {
  Receipt,
  CheckCircle2,
  XCircle,
  Clock,
  Check,
  X,
  Search,
  Filter,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { PaymentReceipt, PaymentReceiptStatus } from '../../types/index.ts';
import { EmptyState } from '../../components/common/EmptyState.tsx';

export const AdminComprovativos: React.FC = () => {
  const { paymentReceipts, validatePaymentReceipt } = useApp();

  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const [selectedReceipt, setSelectedReceipt] = useState<PaymentReceipt | null>(null);
  const [validationDecision, setValidationDecision] = useState<PaymentReceiptStatus>('Validado');
  const [validationNote, setValidationNote] = useState('');

  useEffect(() => {
    if (!selectedReceipt) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedReceipt(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedReceipt]);

  const filteredReceipts = paymentReceipts.filter((item) => {
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    const matchesSearch =
      item.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.studentNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.bankReference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.receiptCode.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const pendingCount = paymentReceipts.filter((r) => r.status === 'Aguardando validação').length;
  const validatedCount = paymentReceipts.filter((r) => r.status === 'Validado').length;
  const rejectedCount = paymentReceipts.filter((r) => r.status === 'Rejeitado').length;

  const totalValidatedKz = paymentReceipts
    .filter((r) => r.status === 'Validado')
    .reduce((acc, curr) => acc + curr.amountPaid, 0);

  const openValidationModal = (receipt: PaymentReceipt, defaultStatus: PaymentReceiptStatus = 'Validado') => {
    setSelectedReceipt(receipt);
    setValidationDecision(defaultStatus);
    setValidationNote(
      defaultStatus === 'Validado'
        ? 'Comprovativo conferido pela Secretaria durante a demonstração.'
        : 'Comprovativo ilegível ou dados insuficientes para validação.'
    );
  };

  const handleConfirmValidation = () => {
    if (!selectedReceipt) return;
    validatePaymentReceipt(selectedReceipt.id, validationDecision, validationNote);
    setSelectedReceipt(null);
  };

  const renderReceiptPreview = (receipt: PaymentReceipt) => {
    const url = receipt.receiptFileUrl || '';
    const isRealImage =
      url.startsWith('data:image/') ||
      url.startsWith('/') ||
      url.startsWith('http://') ||
      url.startsWith('https://');
    const isRealPdf =
      url.startsWith('data:application/pdf') ||
      (url.endsWith('.pdf') && (url.startsWith('/') || url.startsWith('http')));

    if (receipt.receiptFileType === 'image' && isRealImage) {
      return (
        <img
          src={url}
          alt="Comprovativo enviado pelo estudante"
          className="max-h-72 w-full object-contain"
        />
      );
    }

    if (isRealPdf) {
      return <iframe src={url} title="Comprovativo PDF" className="w-full h-72" />;
    }

    return (
      <div className="p-6 text-center space-y-2 text-xs text-slate-600">
        <FileText className="w-8 h-8 text-[#1456A0] mx-auto" />
        <p className="font-bold text-[#10385F]">{receipt.receiptFileName}</p>
        <p className="text-[11px] text-slate-500">
          Registo demonstrativo · Referência bancária {receipt.bankReference}
        </p>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-[#10385F]">Receção e Validação de Comprovativos</h2>
          <p className="text-xs text-slate-500">
            Conferência de depósitos, transferências e pagamentos de propinas e emolumentos da Secretaria
          </p>
        </div>

        <span className="px-3 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold rounded-xl flex items-center gap-1.5 self-start sm:self-auto shrink-0">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Validação Manual</span>
        </span>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Aguardando Validação</span>
            <div className="p-1.5 rounded-lg bg-amber-50 text-amber-700">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#10385F] tabular-nums">{pendingCount}</div>
          <span className="text-[11px] text-amber-700 font-semibold mt-1 block">Atenção requerida</span>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Comprovativos Validados</span>
            <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#10385F] tabular-nums">{validatedCount}</div>
          <span className="text-[11px] text-emerald-700 font-semibold mt-1 block">Conferência bancária OK</span>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Rejeitados / Devolvidos</span>
            <div className="p-1.5 rounded-lg bg-rose-50 text-rose-700">
              <XCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#10385F] tabular-nums">{rejectedCount}</div>
          <span className="text-[11px] text-rose-600 font-semibold mt-1 block">Notificados para regularizar</span>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Total Validado (Kz)</span>
            <div className="p-1.5 rounded-lg bg-blue-50 text-[#1456A0]">
              <Receipt className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-[#1456A0] font-mono tabular-nums">
            {totalValidatedKz.toLocaleString()} Kz
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">Entrada em caixa conferida</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="surface-card p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            aria-label="Buscar aluno, matrícula ou referência"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar aluno, matrícula ou ref..."
            className="input-field pl-9"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <select
            aria-label="Filtrar comprovativos por estado"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input-field w-full sm:w-auto"
          >
            <option value="all">Todos os Estados ({paymentReceipts.length})</option>
            <option value="Aguardando validação">Apenas Pendentes ({pendingCount})</option>
            <option value="Validado">Apenas Validados ({validatedCount})</option>
            <option value="Rejeitado">Apenas Rejeitados ({rejectedCount})</option>
          </select>
        </div>
      </div>

      {/* Receipts Table */}
      <div className="surface-card overflow-hidden">
        {filteredReceipts.length === 0 ? (
          <EmptyState
            icon={Receipt}
            title="Nenhum comprovativo encontrado"
            description="Ajuste os critérios de pesquisa ou selecione outro estado de validação."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                  <th scope="col" className="py-3.5 px-4">Estudante</th>
                  <th scope="col" className="py-3.5 px-4">Emolumento</th>
                  <th scope="col" className="py-3.5 px-4 text-right">Montante</th>
                  <th scope="col" className="py-3.5 px-4">Código / Ref</th>
                  <th scope="col" className="py-3.5 px-4">Data Pagamento</th>
                  <th scope="col" className="py-3.5 px-4">Estado</th>
                  <th scope="col" className="py-3.5 px-4 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredReceipts.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-[#10385F]">{item.studentName}</div>
                      <div className="text-[10px] text-slate-400 font-mono tabular-nums">
                        {item.studentNumber}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-semibold text-slate-700">{item.feeType}</td>

                    <td className="py-3.5 px-4 text-right font-black font-mono text-[#10385F] tabular-nums whitespace-nowrap">
                      {item.amountPaid.toLocaleString()} Kz
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-mono text-slate-800 font-bold tabular-nums">{item.receiptCode}</div>
                      <div className="text-[10px] text-slate-400 font-mono tabular-nums">
                        Ref: {item.bankReference}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 tabular-nums whitespace-nowrap">
                      {item.paymentDate}
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap ${
                          item.status === 'Validado'
                            ? 'bg-emerald-100 text-emerald-800'
                            : item.status === 'Rejeitado'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openValidationModal(item, 'Validado')}
                          className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-700 text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap"
                          title="Validar Comprovativo"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Validar</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => openValidationModal(item, 'Rejeitado')}
                          className="px-2.5 py-1 bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-700 text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap"
                          title="Rejeitar Comprovativo"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Rejeitar</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* VALIDATION DECISION MODAL */}
      {selectedReceipt && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-receipt-title"
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto animate-fade-in"
          onClick={() => setSelectedReceipt(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Receipt className="w-5 h-5 text-[#1456A0] shrink-0" />
                <h3 id="modal-receipt-title" className="font-bold text-base text-[#10385F] truncate">
                  Conferência de Comprovativo — {selectedReceipt.receiptCode}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReceipt(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer shrink-0"
                aria-label="Fechar janela de conferência"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-slate-500 block text-[10px]">Estudante Requerente</span>
                  <span className="font-bold text-[#10385F]">{selectedReceipt.studentName}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">N.º de Matrícula</span>
                  <span className="font-mono font-bold text-slate-700 tabular-nums">
                    {selectedReceipt.studentNumber}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
                <div>
                  <span className="text-slate-500 block text-[10px]">Emolumento / Serviço</span>
                  <span className="font-semibold text-slate-700">{selectedReceipt.feeType}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Montante Declarado</span>
                  <span className="font-mono font-black text-emerald-700 text-sm tabular-nums">
                    {selectedReceipt.amountPaid.toLocaleString()} Kz
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
                <div>
                  <span className="text-slate-500 block text-[10px]">Ficheiro Anexado</span>
                  <span className="font-medium text-slate-700 break-all">
                    {selectedReceipt.receiptFileName}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">N.º Bordereau / Referência</span>
                  <span className="font-mono font-bold text-slate-800 tabular-nums">
                    {selectedReceipt.bankReference}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-100 rounded-xl text-center text-xs text-slate-500">
              <span className="font-semibold text-[#10385F] block mb-1.5">
                Ficheiro Digitalizado do Comprovativo
              </span>
              <div className="min-h-28 bg-white border border-slate-200 rounded-lg overflow-hidden flex items-center justify-center">
                {renderReceiptPreview(selectedReceipt)}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">Parecer da Secretaria</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setValidationDecision('Validado');
                    setValidationNote('Comprovativo conferido pela Secretaria durante a demonstração.');
                  }}
                  className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    validationDecision === 'Validado'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800 shadow-xs'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Validar e Confirmar</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setValidationDecision('Rejeitado');
                    setValidationNote('Bordereau ilegível ou referência bancária não localizada.');
                  }}
                  className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    validationDecision === 'Rejeitado'
                      ? 'border-rose-600 bg-rose-50 text-rose-800 shadow-xs'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <X className="w-4 h-4 text-rose-600" />
                  <span>Rejeitar Comprovativo</span>
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="receipt-validation-note" className="block text-xs font-semibold text-slate-700 mb-1">
                Observação Registada pela Secretaria (Visível no Portal do Estudante)
              </label>
              <textarea
                id="receipt-validation-note"
                rows={2}
                value={validationNote}
                onChange={(e) => setValidationNote(e.target.value)}
                className="input-field"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setSelectedReceipt(null)}
                className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl cursor-pointer hover:bg-slate-200"
              >
                Cancelar
              </button>

              <button
                type="button"
                onClick={handleConfirmValidation}
                className="btn-tactile px-4 py-2 bg-[#1456A0] hover:bg-[#10385F] text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Salvar Validação e Notificar Aluno</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

