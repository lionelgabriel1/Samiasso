import React from 'react';
import { Shield, ClipboardList, CalendarCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { INSTITUTION_INFO } from '../../data/initialData.ts';

export const AdminResultados: React.FC = () => {
  const { students } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3">
        <div className="w-11 h-11 rounded-2xl bg-blue-50 text-[#1456A0] flex items-center justify-center shrink-0">
          <ClipboardList className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-[#10385F]">Resultados Académicos</h2>
          <p className="text-xs text-slate-500 mt-1">Consulta das médias gerais dos estudantes.</p>
        </div>
      </div>

      <div className="surface-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                <th scope="col" className="py-3.5 px-4">N.º Matrícula</th>
                <th scope="col" className="py-3.5 px-4">Estudante</th>
                <th scope="col" className="py-3.5 px-4">Curso</th>
                <th scope="col" className="py-3.5 px-4">Classe / Turma</th>
                <th scope="col" className="py-3.5 px-4 text-right">Média geral</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#1456A0] tabular-nums whitespace-nowrap">
                    {student.studentNumber}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-[#10385F]">{student.name}</td>
                  <td className="py-3.5 px-4 text-slate-600">{student.courseName}</td>
                  <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                    {student.classLevel} · {student.classId}
                  </td>
                  <td className="py-3.5 px-4 text-right tabular-nums">
                    <span
                      className={`font-black text-sm ${
                        student.overallAverage >= 9.5
                          ? 'text-emerald-700'
                          : student.overallAverage >= 7
                          ? 'text-[#F28C28]'
                          : 'text-rose-600'
                      }`}
                    >
                      {student.overallAverage.toFixed(1)}
                    </span>
                  </td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    Ainda não existem estudantes para apresentar.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const AdminAssiduidade: React.FC = () => {
  const { students } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3">
        <div className="w-11 h-11 rounded-2xl bg-orange-50 text-[#F28C28] flex items-center justify-center shrink-0">
          <CalendarCheck className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-[#10385F]">Assiduidade dos Estudantes</h2>
          <p className="text-xs text-slate-500 mt-1">Visão geral das taxas de presença dos estudantes.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="surface-card p-5">
          <p className="text-xs text-slate-500">Estudantes listados</p>
          <p className="text-2xl font-black text-[#10385F] mt-2 tabular-nums">{students.length}</p>
        </div>
        <div className="surface-card p-5">
          <p className="text-xs text-slate-500">Presença igual ou superior a 90%</p>
          <p className="text-2xl font-black text-emerald-700 mt-2 tabular-nums">
            {students.filter((student) => student.attendanceRate >= 90).length}
          </p>
        </div>
        <div className="surface-card p-5">
          <p className="text-xs text-slate-500">Presença inferior a 75%</p>
          <p className="text-2xl font-black text-rose-600 mt-2 tabular-nums">
            {students.filter((student) => student.attendanceRate < 75).length}
          </p>
        </div>
      </div>

      <div className="surface-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                <th scope="col" className="py-3.5 px-4">Estudante</th>
                <th scope="col" className="py-3.5 px-4">N.º Matrícula</th>
                <th scope="col" className="py-3.5 px-4">Classe / Turma</th>
                <th scope="col" className="py-3.5 px-4">Taxa de presença</th>
                <th scope="col" className="py-3.5 px-4">Indicador</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((student) => {
                const rate = student.attendanceRate;
                const status = rate >= 90 ? 'Regular' : rate >= 75 ? 'Acompanhar' : 'Baixa presença';
                const statusClass =
                  rate >= 90
                    ? 'bg-emerald-50 text-emerald-700'
                    : rate >= 75
                    ? 'bg-amber-50 text-amber-800'
                    : 'bg-rose-50 text-rose-700';
                return (
                  <tr key={student.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-[#10385F]">{student.name}</td>
                    <td className="py-3.5 px-4 font-mono text-[#1456A0] tabular-nums whitespace-nowrap">
                      {student.studentNumber}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      {student.classLevel} · {student.classId}
                    </td>
                    <td className="py-3.5 px-4 min-w-44">
                      <div className="flex items-center gap-3">
                        <div className="h-2 flex-1 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#1456A0]"
                            style={{ width: `${Math.max(0, Math.min(100, rate))}%` }}
                          />
                        </div>
                        <span className="font-bold tabular-nums">{rate}%</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${statusClass}`}>
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {students.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    Ainda não existem estudantes para apresentar.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const AdminDocentes: React.FC = () => {
  const { teachers } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-[#10385F]">Corpo Docente</h2>
          <p className="text-xs text-slate-500">
            Professores e instrutores clínicos credenciados no ITPSS
          </p>
        </div>
      </div>

      <div className="surface-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                <th scope="col" className="py-3.5 px-4">Docente</th>
                <th scope="col" className="py-3.5 px-4">Disciplina Principal</th>
                <th scope="col" className="py-3.5 px-4">Contacto</th>
                <th scope="col" className="py-3.5 px-4">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {teachers.map((teacher) => (
                <tr key={teacher.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-[#10385F]">{teacher.name}</td>
                  <td className="py-3.5 px-4 font-semibold text-slate-700">{teacher.subject}</td>
                  <td className="py-3.5 px-4 font-mono text-[#1456A0] tabular-nums whitespace-nowrap">
                    {teacher.phone}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded-full font-bold text-[10px]">
                      {teacher.status}
                    </span>
                  </td>
                </tr>
              ))}
              {teachers.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-500">
                    Ainda não existem docentes registados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const AdminTurmas: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black text-[#10385F]">Turmas e Salas de Aula</h2>
        <p className="text-xs text-slate-500">Distribuição letiva do ano 2026 por classes e turnos</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { name: '10.ª Classe A', course: 'Enfermagem Geral', shift: 'Manhã', students: 34, room: 'Sala 12' },
          { name: '10.ª Classe B', course: 'Análises Clínicas', shift: 'Manhã', students: 32, room: 'Laboratório 01' },
          { name: '11.ª Classe A', course: 'Cardiopneumologia', shift: 'Tarde', students: 28, room: 'Sala 08' },
          { name: '11.ª Classe B', course: 'Enfermagem Geral', shift: 'Tarde', students: 30, room: 'Sala 09' },
        ].map((cls, i) => (
          <div key={i} className="surface-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#1456A0] uppercase tracking-wider">
                Turno {cls.shift}
              </span>
              <span className="text-[10px] text-slate-500 font-mono">{cls.room}</span>
            </div>
            <div>
              <h3 className="font-extrabold text-base text-[#10385F]">{cls.name}</h3>
              <p className="text-xs text-slate-500">{cls.course}</p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500">Total inscritos:</span>
              <span className="font-black text-[#10385F] tabular-nums">{cls.students} alunos</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminConfiguracoes: React.FC = () => {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-2xl font-black text-[#10385F]">Configurações da Instituição</h2>
        <p className="text-xs text-slate-500">Dados oficiais e credenciamento oficial do ITPSS</p>
      </div>

      <div className="surface-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-12 h-12 rounded-2xl bg-[#1456A0] text-white flex items-center justify-center font-bold shrink-0">
            ITPSS
          </div>
          <div>
            <h3 className="font-extrabold text-base text-[#10385F]">{INSTITUTION_INFO.name}</h3>
            <span className="text-xs text-slate-500 tabular-nums">
              Licença Oficial: {INSTITUTION_INFO.license}
            </span>
          </div>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <span className="font-bold text-slate-500 block mb-1">Localização Oficial</span>
            <div className="p-3 bg-slate-50 rounded-xl font-medium text-slate-700">
              {INSTITUTION_INFO.locationText}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <span className="font-bold text-slate-500 block mb-1">Telefone Principal</span>
              <div className="p-3 bg-slate-50 rounded-xl font-bold text-[#1456A0] tabular-nums">
                {INSTITUTION_INFO.phone1}
              </div>
            </div>
            <div>
              <span className="font-bold text-slate-500 block mb-1">Telefone Secundário</span>
              <div className="p-3 bg-slate-50 rounded-xl font-bold text-[#1456A0] tabular-nums">
                {INSTITUTION_INFO.phone2}
              </div>
            </div>
          </div>

          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-800 flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Sistema parametrizado de acordo com as normas pedagógicas oficiais em Angola.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

