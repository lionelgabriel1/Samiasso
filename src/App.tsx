/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext.tsx';
import { Header } from './components/common/Header.tsx';
import { Footer } from './components/common/Footer.tsx';
import { Lightbox } from './components/common/Lightbox.tsx';
import { Toast } from './components/common/Toast.tsx';
import { AuthModal } from './components/common/AuthModal.tsx';

// Public Pages
import { HomePage } from './pages/public/HomePage.tsx';
import { SobrePage } from './pages/public/SobrePage.tsx';
import { CursosPage } from './pages/public/CursosPage.tsx';
import { MatriculasPage } from './pages/public/MatriculasPage.tsx';
import { NoticiasPage } from './pages/public/NoticiasPage.tsx';
import { GaleriaPage } from './pages/public/GaleriaPage.tsx';
import { ContactosPage } from './pages/public/ContactosPage.tsx';

// Admin Pages
import { AdminLayout } from './pages/admin/AdminLayout.tsx';
import { AdminMinipautas } from './pages/admin/AdminMinipautas.tsx';
import { AdminServicos } from './pages/admin/AdminServicos.tsx';
import { AdminComprovativos } from './pages/admin/AdminComprovativos.tsx';
import { AdminUtilizadores } from './pages/admin/AdminUtilizadores.tsx';
import { AdminDashboard } from './pages/admin/AdminDashboard.tsx';
import { AdminPautasGerais } from './pages/admin/AdminPautasGerais.tsx';
import { AdminCursos } from './pages/admin/AdminCursos.tsx';
import { AdminPreInscricoes } from './pages/admin/AdminPreInscricoes.tsx';
import { AdminAlunos } from './pages/admin/AdminAlunos.tsx';
import { AdminNoticias } from './pages/admin/AdminNoticias.tsx';
import { AdminGaleria } from './pages/admin/AdminGaleria.tsx';
import {
  AdminDocentes,
  AdminTurmas,
  AdminConfiguracoes,
  AdminAssiduidade,
} from './pages/admin/AdminAuxiliary.tsx';

// Student Pages
import { StudentLayout } from './pages/student/StudentLayout.tsx';
import { StudentDashboard } from './pages/student/StudentDashboard.tsx';
import { StudentResultados } from './pages/student/StudentResultados.tsx';
import {
  StudentDeclaracoes,
  StudentCadernetas,
  StudentCertificados,
  StudentFaltas,
  StudentTransferencias,
  StudentPagamentos,
  StudentNotificacoes,
} from './pages/student/StudentServicos.tsx';
import {
  StudentHorario,
  StudentAssiduidade,
  StudentComunicados,
  StudentPerfil,
} from './pages/student/StudentAuxiliary.tsx';

const AppContent: React.FC = () => {
  const { activeSection, publicRoute, adminRoute, studentRoute } = useApp();

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.querySelectorAll<HTMLElement>('.workspace-content').forEach((container) => {
      container.scrollTop = 0;
    });
  }, [activeSection, publicRoute, adminRoute, studentRoute]);

  React.useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const supportsIO = 'IntersectionObserver' in window;

    let observer: IntersectionObserver | null = null;
    if (!reduceMotion && supportsIO) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: '0px 0px -4% 0px' },
      );
    }

    const scanAndObserve = () => {
      const revealCandidates = [
        'main section:not([data-scroll-reveal])',
        'main .img-card-interactive:not([data-scroll-reveal])',
        'main .workspace-content > *:not([data-scroll-reveal])',
      ];
      revealCandidates.forEach((selector) => {
        document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
          element.setAttribute('data-scroll-reveal', 'up');
        });
      });

      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>('[data-scroll-reveal]:not(.is-visible)'),
      );
      const viewportLimit = window.innerHeight * 0.98;

      nodes.forEach((node) => {
        if (reduceMotion || !observer) {
          node.classList.add('is-visible');
          return;
        }
        const rect = node.getBoundingClientRect();
        if (rect.top < viewportLimit && rect.bottom > 0) {
          node.classList.add('is-visible');
        } else {
          observer.observe(node);
        }
      });
    };

    scanAndObserve();

    const mainEl = document.querySelector('main');
    let mutationObserver: MutationObserver | null = null;
    if (mainEl && 'MutationObserver' in window) {
      mutationObserver = new MutationObserver(() => {
        scanAndObserve();
      });
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      observer?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [activeSection, publicRoute, adminRoute, studentRoute]);

  if (activeSection === 'admin') {
    return (
      <AdminLayout>
        <div key={adminRoute} className="route-transition-enter">
          {adminRoute === 'dashboard' && <AdminDashboard />}
          {(adminRoute === 'pautas-gerais' || adminRoute === 'resultados') && (
            <AdminPautasGerais />
          )}
          {adminRoute === 'minipautas' && <AdminMinipautas />}
          {adminRoute === 'comprovativos' && <AdminComprovativos />}
          {(adminRoute === 'declaracoes' ||
            adminRoute === 'cadernetas' ||
            adminRoute === 'certificados' ||
            adminRoute === 'faltas' ||
            adminRoute === 'transferencias') && <AdminServicos />}
          {adminRoute === 'cursos' && <AdminCursos />}
          {adminRoute === 'matriculas' && <AdminPreInscricoes />}
          {adminRoute === 'alunos' && <AdminAlunos />}
          {adminRoute === 'assiduidade' && <AdminAssiduidade />}
          {adminRoute === 'utilizadores' && <AdminUtilizadores />}
          {adminRoute === 'noticias' && <AdminNoticias />}
          {adminRoute === 'galeria' && <AdminGaleria />}
          {adminRoute === 'docentes' && <AdminDocentes />}
          {adminRoute === 'turmas' && <AdminTurmas />}
          {adminRoute === 'configuracoes' && <AdminConfiguracoes />}
        </div>
      </AdminLayout>
    );
  }

  if (activeSection === 'student') {
    return (
      <StudentLayout>
        <div key={studentRoute} className="route-transition-enter">
          {studentRoute === 'visao-geral' && <StudentDashboard />}
          {studentRoute === 'resultados' && <StudentResultados />}
          {studentRoute === 'pedidos' && <StudentDeclaracoes />}
          {studentRoute === 'cadernetas' && <StudentCadernetas />}
          {studentRoute === 'certificados' && <StudentCertificados />}
          {studentRoute === 'faltas' && <StudentFaltas />}
          {studentRoute === 'transferencias' && <StudentTransferencias />}
          {studentRoute === 'pagamentos' && <StudentPagamentos />}
          {studentRoute === 'notificacoes' && <StudentNotificacoes />}
          {studentRoute === 'horario' && <StudentHorario />}
          {studentRoute === 'assiduidade' && <StudentAssiduidade />}
          {studentRoute === 'comunicados' && <StudentComunicados />}
          {studentRoute === 'perfil' && <StudentPerfil />}
        </div>
      </StudentLayout>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-[#10385F]">
      <a href="#main-content" className="skip-link">
        Ir para o conteúdo principal
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        <div key={publicRoute} className="route-transition-enter">
          {publicRoute === 'home' && <HomePage />}
          {publicRoute === 'sobre' && <SobrePage />}
          {publicRoute === 'cursos' && <CursosPage />}
          {publicRoute === 'matriculas' && <MatriculasPage />}
          {publicRoute === 'noticias' && <NoticiasPage />}
          {publicRoute === 'galeria' && <GaleriaPage />}
          {publicRoute === 'contactos' && <ContactosPage />}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
      <Lightbox />
      <AuthModal />
      <Toast />
    </AppProvider>
  );
}
