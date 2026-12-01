import React from 'react';
import { Calendar, Printer } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { Logo } from '../../components/common/Logo.tsx';
import { INSTITUTION_INFO } from '../../data/initialData.ts';

export const StudentHorario: React.FC = () => {
  const { currentStudent, schedule } = useApp();

  const days = ['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-extrabold text-[#10385F] font-heading">
          Horário Escolar Semanal
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Aulas teóricas e práticas laboratoriais para a turma {currentStudent?.classId}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {days.map((day) => {
          const dayClasses = schedule.filter((s) => s.day === day);
          return (
            <div key={day} className="surface-card p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-extrabold text-sm text-[#10385F] font-heading">{day}</h3>
                <span className="text-[11px] font-bold text-[#1456A0]">
                  Turno Manhã
                </span>
              </div>

              {dayClasses.length === 0 ? (
                <div className="py-6 text-center text-xs text-slate-500 flex flex-col items-center gap-2">
                  <Calendar className="w-5 h-5 text-slate-300" />
                  <span>Sem aulas registadas para este dia.</span>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {dayClasses.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-[#F4F6F9] rounded-xl border border-slate-200/70 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between text-[#1456A0] font-mono font-bold text-[11px] tabular-nums">
                        <span>{item.time}</span>
                        <span className="text-[#10385F]">{item.room}</span>
                      </div>
                      <div className="font-extrabold text-[#10385F] text-xs">{item.subject}</div>
                      <div className="text-[11px] text-slate-500">{item.teacher}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const StudentAssiduidade: React.FC = () => {
  const { currentStudent } = useApp();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-extrabold text-[#10385F] font-heading">
          Registo de Assiduidade
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Controlo de presenças às aulas e estágios hospitalares
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="surface-card p-6 text-center">
          <span className="text-xs font-semibold text-slate-500 block">Taxa de Presença</span>
          <span className="text-4xl font-black text-emerald-700 mt-1.5 block tabular-nums">
            {currentStudent?.attendanceRate}%
          </span>
          <span className="text-[11px] text-slate-500 mt-1 block">Regularidade comprovada</span>
        </div>

        <div className="surface-card p-6 text-center">
          <span className="text-xs font-semibold text-slate-500 block">Faltas Justificadas</span>
          <span className="text-4xl font-black text-[#1456A0] mt-1.5 block tabular-nums">2</span>
          <span className="text-[11px] text-slate-500 mt-1 block">Atestados médicos validados</span>
        </div>

        <div className="surface-card p-6 text-center">
          <span className="text-xs font-semibold text-slate-500 block">Faltas Injustificadas</span>
          <span className="text-4xl font-black text-[#10385F] mt-1.5 block tabular-nums">1</span>
          <span className="text-[11px] text-slate-500 mt-1 block tabular-nums">Limite de faltas: 15%</span>
        </div>
      </div>
    </div>
  );
};

export const StudentComunicados: React.FC = () => {
  const { notices } = useApp();

  return (
    <div className="space-y-6 max-w-3xl animate-fade-in">
      <div>
        <h2 className="text-2xl font-extrabold text-[#10385F] font-heading">
          Comunicados e Avisos do Estudante
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Informações afixadas pela Direção Pedagógica e Secretaria
        </p>
      </div>

      <div className="space-y-4">
        {notices.map((notice) => (
          <article key={notice.id} className="surface-card p-6 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-bold text-[#F28C28]">{notice.category}</span>
              <span className="font-mono tabular-nums">{notice.date}</span>
            </div>
            <h3 className="font-extrabold text-base text-[#10385F] font-heading">{notice.title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{notice.content}</p>
          </article>
        ))}
      </div>
    </div>
  );
};

export const StudentPerfil: React.FC = () => {
  const { currentStudent } = useApp();

  if (!currentStudent) return null;

  return (
    <div className="space-y-6 max-w-2xl animate-fade-in">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-2xl font-extrabold text-[#10385F] font-heading">
            Cartão Oficial de Estudante
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Identificação estudantil oficial do ITPSS
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-[#10385F] text-xs font-bold rounded-xl flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap shrink-0"
        >
          <Printer className="w-4 h-4 text-[#1456A0]" />
          <span>Imprimir Cartão</span>
        </button>
      </div>

      {/* Student Badge Card */}
      <div className="bg-gradient-to-br from-[#10385F] via-[#1456A0] to-[#0f427c] text-white p-6 sm:p-8 rounded-2xl shadow-lg relative overflow-hidden border border-white/20">
        <div className="absolute right-[-20px] bottom-[-20px] opacity-10 pointer-events-none w-56 h-56">
          <img src="/images/itpss-logo.svg" alt="" className="w-full h-full" />
        </div>

        <div className="relative z-10 flex items-center justify-between border-b border-white/20 pb-4 mb-6">
          <Logo size="sm" light={true} />
          <span className="bg-[#F28C28] text-white text-[11px] font-bold px-2.5 py-1 rounded-md">
            Cartão de Estudante
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          <div className="sm:col-span-4 flex flex-col items-center">
            <div className="w-28 h-32 rounded-xl bg-white/10 border-2 border-white/30 flex items-center justify-center text-4xl font-black text-white">
              {currentStudent.name.charAt(0)}
            </div>
            <span className="text-[11px] text-slate-200 mt-2 font-mono tabular-nums">
              {currentStudent.studentNumber}
            </span>
          </div>

          <div className="sm:col-span-8 space-y-3 text-xs">
            <div>
              <span className="text-[11px] text-slate-300 font-medium block">Nome Completo</span>
              <span className="text-lg font-extrabold text-white block font-heading">
                {currentStudent.name}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-[11px] text-slate-300 font-medium block">Curso</span>
                <span className="font-bold text-white block truncate">{currentStudent.courseName}</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-300 font-medium block">Turma</span>
                <span className="font-bold text-white block">{currentStudent.classId}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/15 tabular-nums">
              <div>
                <span className="text-[11px] text-slate-300 font-medium block">Ano Académico</span>
                <span className="font-bold text-white block">{currentStudent.academicYear}</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-300 font-medium block">Licença</span>
                <span className="font-bold text-white block">{INSTITUTION_INFO.license}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
