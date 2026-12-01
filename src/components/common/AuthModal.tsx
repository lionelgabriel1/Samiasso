import React, { useState, useEffect } from 'react';
import { X, Lock, Mail, User, Phone, GraduationCap, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authModalTab,
    setAuthModalTab,
    loginAsAdmin,
    loginAsSecretaria,
    loginAsStudent,
    registerStudent,
    courses,
  } = useApp();

  // Student Login Form
  const [studentInput, setStudentInput] = useState('');
  const [studentPassword, setStudentPassword] = useState('');
  const [showStudentPass, setShowStudentPass] = useState(false);

  // Admin Login Form
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminPass, setShowAdminPass] = useState(false);

  // Student Register Form
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regCourseId, setRegCourseId] = useState(courses[0]?.id || 'enfermagem-geral');
  const [regClassLevel, setRegClassLevel] = useState('10.ª Classe');
  const [regPass, setRegPass] = useState('');

  // Status
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isAuthModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsAuthModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isAuthModalOpen, setIsAuthModalOpen]);

  if (!isAuthModalOpen) return null;

  const handleStudentLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);
    const res = await loginAsStudent(studentInput, studentPassword);
    setIsSubmitting(false);
    if (!res.success) {
      setErrorMsg(res.error || 'Erro ao iniciar sessão.');
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);
    let res;
    if (adminEmail.trim().toLowerCase() === 'secretaria@itpss.ao') {
      res = await loginAsSecretaria(adminEmail, adminPassword);
    } else {
      res = await loginAsAdmin(adminEmail, adminPassword);
    }
    setIsSubmitting(false);
    if (!res.success) {
      setErrorMsg(res.error || 'Erro ao iniciar sessão.');
    }
  };

  const handleStudentRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);
    const res = await registerStudent({
      name: regName,
      email: regEmail,
      phone: regPhone,
      courseId: regCourseId,
      classLevel: regClassLevel,
      pass: regPass,
    });
    setIsSubmitting(false);
    if (!res.success) {
      setErrorMsg(res.error || 'Erro ao criar conta.');
    }
  };

  const fillDemoStudent = () => {
    setStudentInput('2024-0142');
    setStudentPassword('senha123');
    setErrorMsg('');
  };

  const fillDemoAdmin = () => {
    setAdminEmail('admin@itpss.ao');
    setAdminPassword('admin123');
    setErrorMsg('');
  };

  const fillDemoSecretaria = () => {
    setAdminEmail('secretaria@itpss.ao');
    setAdminPassword('sec123');
    setErrorMsg('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b2743]/75 backdrop-blur-sm p-4 overflow-y-auto animate-fade-in"
      onClick={() => setIsAuthModalOpen(false)}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200/80 my-8 animate-fade-scale"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-[#10385F] text-white p-6 relative">
          <button
            type="button"
            onClick={() => setIsAuthModalOpen(false)}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-xl text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Fechar janela de autenticação"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 pr-10">
            <div className="w-10 h-10 rounded-xl bg-[#F28C28] flex items-center justify-center font-bold text-white shadow-sm shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 id="auth-modal-title" className="text-lg font-bold tracking-tight text-white">
                Acesso Seguro ITPSS
              </h2>
              <p className="text-xs text-slate-300">
                Instituto Técnico Privado de Saúde Samiasso
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-1 mt-5 bg-[#0b2743] p-1 rounded-xl border border-white/10">
            <button
              type="button"
              onClick={() => {
                setAuthModalTab('student-login');
                setErrorMsg('');
              }}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                authModalTab === 'student-login'
                  ? 'bg-[#1456A0] text-white shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Aluno (Login)
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthModalTab('student-register');
                setErrorMsg('');
              }}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                authModalTab === 'student-register'
                  ? 'bg-[#1456A0] text-white shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Novo Aluno
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthModalTab('admin');
                setErrorMsg('');
              }}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                authModalTab === 'admin'
                  ? 'bg-[#F28C28] text-white shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Secretaria / Admin
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6">
          {errorMsg && (
            <div role="alert" className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
              <span className="font-semibold">Atenção:</span>
              <span>{errorMsg}</span>
            </div>
          )}

          {/* TAB 1: STUDENT LOGIN */}
          {authModalTab === 'student-login' && (
            <form onSubmit={handleStudentLogin} className="space-y-4">
              <div className="text-center mb-3">
                <div className="w-11 h-11 rounded-xl bg-[#e8f0f8] text-[#1456A0] flex items-center justify-center mx-auto mb-2">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#10385F]">Portal do Estudante</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Consulte notas, horário escolar, faltas e comunicados
                </p>
              </div>

              <div>
                <label htmlFor="auth-student-id" className="block text-xs font-semibold text-[#10385F] mb-1.5">
                  N.º de Matrícula ou E-mail
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-student-id"
                    type="text"
                    required
                    value={studentInput}
                    onChange={(e) => setStudentInput(e.target.value)}
                    placeholder="Ex: 2024-0142 ou ana.silva@..."
                    className="input-field pl-9 pr-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="auth-student-pass" className="block text-xs font-semibold text-[#10385F] mb-1.5">
                  Palavra-passe
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-student-pass"
                    type={showStudentPass ? 'text' : 'password'}
                    required
                    value={studentPassword}
                    onChange={(e) => setStudentPassword(e.target.value)}
                    placeholder="Introduza a sua senha"
                    className="input-field pl-9 pr-10 py-2.5 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowStudentPass(!showStudentPass)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#10385F] cursor-pointer"
                    aria-label={showStudentPass ? 'Ocultar senha' : 'Ver senha'}
                  >
                    {showStudentPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 bg-[#1456A0] hover:bg-[#10385F] text-white font-semibold text-sm rounded-xl shadow-sm btn-tactile cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>{isSubmitting ? 'A verificar...' : 'Entrar no Portal do Estudante'}</span>
                </button>

                <button
                  type="button"
                  onClick={fillDemoStudent}
                  className="w-full py-2 text-xs font-semibold text-[#1456A0] hover:bg-[#e8f0f8]/70 rounded-xl transition-colors cursor-pointer"
                >
                  Usar conta de demonstração (Ana Silva — 10ª A)
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: STUDENT REGISTRATION */}
          {authModalTab === 'student-register' && (
            <form onSubmit={handleStudentRegister} className="space-y-3.5">
              <div className="text-center mb-2">
                <h3 className="font-bold text-[#10385F] text-sm">Criar Acesso de Aluno</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Registe-se para aceder à sua pauta e serviços escolares
                </p>
              </div>

              <div>
                <label htmlFor="auth-reg-name" className="block text-xs font-semibold text-[#10385F] mb-1">
                  Nome Completo
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-reg-name"
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Nome e Sobrenome"
                    className="input-field pl-9 pr-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="auth-reg-email" className="block text-xs font-semibold text-[#10385F] mb-1">
                    E-mail
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-reg-email"
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="aluno@exemplo.com"
                      className="input-field pl-8 pr-2.5 py-2 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="auth-reg-phone" className="block text-xs font-semibold text-[#10385F] mb-1">
                    Telefone
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-reg-phone"
                      type="tel"
                      required
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="+244 9..."
                      className="input-field pl-8 pr-2.5 py-2 text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="auth-reg-course" className="block text-xs font-semibold text-[#10385F] mb-1">
                    Curso
                  </label>
                  <select
                    id="auth-reg-course"
                    value={regCourseId}
                    onChange={(e) => setRegCourseId(e.target.value)}
                    className="input-field py-2 px-2.5 text-xs"
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="auth-reg-class" className="block text-xs font-semibold text-[#10385F] mb-1">
                    Classe
                  </label>
                  <select
                    id="auth-reg-class"
                    value={regClassLevel}
                    onChange={(e) => setRegClassLevel(e.target.value)}
                    className="input-field py-2 px-2.5 text-xs"
                  >
                    <option value="10.ª Classe">10.ª Classe</option>
                    <option value="11.ª Classe">11.ª Classe</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="auth-reg-pass" className="block text-xs font-semibold text-[#10385F] mb-1">
                  Criar Palavra-passe
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-reg-pass"
                    type="password"
                    required
                    minLength={6}
                    value={regPass}
                    onChange={(e) => setRegPass(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="input-field pl-9 pr-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 bg-[#1456A0] hover:bg-[#10385F] text-white font-semibold text-xs rounded-xl shadow-sm btn-tactile cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? 'A criar conta...' : 'Concluir Registo de Aluno'}
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: ADMIN LOGIN */}
          {authModalTab === 'admin' && (
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div className="text-center mb-3">
                <div className="w-11 h-11 rounded-xl bg-[#fef4ea] text-[#F28C28] flex items-center justify-center mx-auto mb-2">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#10385F]">Painel de Gestão e Secretaria</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Acesso reservado à direção, secretaria e administração
                </p>
              </div>

              <div>
                <label htmlFor="auth-admin-email" className="block text-xs font-semibold text-[#10385F] mb-1.5">
                  E-mail Institucional
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-admin-email"
                    type="email"
                    required
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="secretaria@itpss.ao"
                    className="input-field pl-9 pr-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="auth-admin-pass" className="block text-xs font-semibold text-[#10385F] mb-1.5">
                  Palavra-passe Institucional
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-admin-pass"
                    type={showAdminPass ? 'text' : 'password'}
                    required
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Palavra-passe de gestão"
                    className="input-field pl-9 pr-10 py-2.5 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAdminPass(!showAdminPass)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#10385F] cursor-pointer"
                    aria-label={showAdminPass ? 'Ocultar senha' : 'Ver senha'}
                  >
                    {showAdminPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 bg-[#F28C28] hover:bg-[#e07b16] text-white font-semibold text-sm rounded-xl shadow-sm btn-tactile cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isSubmitting ? 'A autenticar...' : 'Entrar no Painel de Gestão'}</span>
                </button>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={fillDemoSecretaria}
                    className="py-2 text-[11px] font-semibold text-[#1456A0] bg-[#e8f0f8] hover:bg-[#dbe7f4] rounded-xl transition-colors cursor-pointer text-center"
                  >
                    Acesso Secretaria (Demo)
                  </button>

                  <button
                    type="button"
                    onClick={fillDemoAdmin}
                    className="py-2 text-[11px] font-semibold text-[#10385F] bg-[#fef4ea] hover:bg-amber-100/80 rounded-xl transition-colors cursor-pointer text-center"
                  >
                    Acesso Direção (Demo)
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
