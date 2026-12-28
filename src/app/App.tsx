import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FrostBackground } from '@/app/ui/FrostBackground';
import Announcement from '@/widgets/announcement/ui/Announcement';
import AppRoutes from '@/router/AppRoutes';
import { LegalDocumentModal } from '@/components/LegalDocumentModal';
import { syncStructuredData } from '@/seo/structuredData';
import type { GroupSession, OpenModalRequest } from '@/types/modal';

const ALLOWED_MODAL_TOPICS = new Set([
  'membership',
  'sub_1m',
  'sub_3m',
  'sub_6m',
  'sub_12m',
  'sub_12m_day',
  'sub_once',
  'free_trial',
  'personal',
  'group',
  'massage',
  'fight',
  'cycle',
  'other',
]);

const Modal = lazy(() => import('@/features/contact-request-modal/ui/ContactRequestModal'));
const PrivacyPolicyContent = lazy(async () => {
  const module = await import('@/components/PrivacyPolicyContent');
  return { default: module.PrivacyPolicyContent };
});

const COOKIE_CONSENT_STORAGE_KEY = 'ultrapro-cookie-consent';
const COOKIE_CONSENT_EVENT = 'ultrapro:cookie-consent';

// Reads the saved choice before showing the cookie consent panel.
function hasCookieConsent() {
  try {
    return window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY) === 'accepted';
  } catch {
    return false;
  }
}

function App() {
  const { pathname } = useLocation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalPrefilledTopic, setModalPrefilledTopic] = useState('');
  const [modalPrefilledMembershipId, setModalPrefilledMembershipId] = useState<number | undefined>(undefined);
  const [modalPrefilledTrainer, setModalPrefilledTrainer] = useState('');
  const [modalPrefilledGroupDirection, setModalPrefilledGroupDirection] = useState('');
  const [modalPrefilledGroupSession, setModalPrefilledGroupSession] = useState<GroupSession>();
  const [modalPrefilledGroupRecommendation, setModalPrefilledGroupRecommendation] = useState(false);
  const [isCookieConsentOpen, setIsCookieConsentOpen] = useState(() => !hasCookieConsent());
  const [isCookiePolicyOpen, setIsCookiePolicyOpen] = useState(false);
  const [shouldRenderFrostBackground, setShouldRenderFrostBackground] = useState(pathname !== '/');
  const frostLayerRef = useRef<HTMLDivElement | null>(null);
  const frostTintLayerRef = useRef<HTMLDivElement | null>(null);
  const frostOpacityRef = useRef(pathname !== '/' ? 1 : 0);
  const hasRenderedFrostBackgroundRef = useRef(pathname !== '/');
  const opacityFrameRef = useRef<number | null>(null);
  const renderFrameRef = useRef<number | null>(null);
  const initialFrostOpacity = pathname !== '/' ? 1 : 0;
  const initialFrostTintOpacity = pathname !== '/' ? 0.3 : 0;
  useEffect(() => {
    syncStructuredData(pathname);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (opacityFrameRef.current !== null) {
        cancelAnimationFrame(opacityFrameRef.current);
      }

      if (renderFrameRef.current !== null) {
        cancelAnimationFrame(renderFrameRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!shouldRenderFrostBackground) {
      return;
    }

    const frameId = requestAnimationFrame(() => {
      const currentOpacity = frostOpacityRef.current;

      if (frostLayerRef.current) {
        frostLayerRef.current.style.opacity = `${currentOpacity}`;
      }

      if (frostTintLayerRef.current) {
        frostTintLayerRef.current.style.opacity = `${currentOpacity * 0.3}`;
      }
    });

    return () => cancelAnimationFrame(frameId);
  }, [shouldRenderFrostBackground]);

  useEffect(() => {
    const mountFrostBackground = () => {
      if (hasRenderedFrostBackgroundRef.current) {
        return;
      }

      hasRenderedFrostBackgroundRef.current = true;

      if (renderFrameRef.current !== null) {
        return;
      }

      renderFrameRef.current = requestAnimationFrame(() => {
        renderFrameRef.current = null;
        setShouldRenderFrostBackground(true);
      });
    };

    const commitFrostOpacity = (nextOpacity: number) => {
      frostOpacityRef.current = nextOpacity;

      if (opacityFrameRef.current !== null) {
        cancelAnimationFrame(opacityFrameRef.current);
      }

      opacityFrameRef.current = requestAnimationFrame(() => {
        opacityFrameRef.current = null;
        const frostLayer = frostLayerRef.current;
        const frostTintLayer = frostTintLayerRef.current;

        if (frostLayer) {
          frostLayer.style.opacity = `${nextOpacity}`;
        }

        if (frostTintLayer) {
          frostTintLayer.style.opacity = `${nextOpacity * 0.3}`;
        }
      });
    };

    if (pathname !== '/') {
      mountFrostBackground();
      commitFrostOpacity(1);
      return;
    }

    let viewportFrameId: number | null = null;

    const updateHomeBackgroundOpacity = () => {
      const viewportHeight = Math.max(window.innerHeight, 1);
      const fadeStart = viewportHeight * 0.55;
      const fadeEnd = viewportHeight * 1.05;
      const progress = (window.scrollY - fadeStart) / Math.max(fadeEnd - fadeStart, 1);
      const nextOpacity = Math.max(0, Math.min(progress, 1));

      if (nextOpacity > 0.01) {
        mountFrostBackground();
      }

      if (hasRenderedFrostBackgroundRef.current) {
        commitFrostOpacity(nextOpacity);
      } else {
        frostOpacityRef.current = nextOpacity;
      }
    };

    const scheduleViewportUpdate = () => {
      if (viewportFrameId !== null) {
        return;
      }

      viewportFrameId = requestAnimationFrame(() => {
        viewportFrameId = null;
        updateHomeBackgroundOpacity();
      });
    };

    updateHomeBackgroundOpacity();
    window.addEventListener('scroll', scheduleViewportUpdate, { passive: true });
    window.addEventListener('resize', scheduleViewportUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleViewportUpdate);
      window.removeEventListener('resize', scheduleViewportUpdate);

      if (viewportFrameId !== null) {
        cancelAnimationFrame(viewportFrameId);
      }
    };
  }, [pathname]);

  const openModal = (request: OpenModalRequest = {}) => {
    const normalizedTopic =
      typeof request.topic === 'string' && ALLOWED_MODAL_TOPICS.has(request.topic)
        ? request.topic
        : '';
    const normalizedMembershipId =
      typeof request.membershipId === 'number' && Number.isFinite(request.membershipId)
        ? request.membershipId
        : undefined;
    const normalizedTrainer =
      normalizedTopic === 'personal' && typeof request.trainer === 'string' ? request.trainer : '';
    const normalizedGroupDirection =
      normalizedTopic === 'group' && typeof request.groupDirection === 'string'
        ? request.groupDirection
        : '';
    const normalizedGroupRecommendation =
      normalizedTopic === 'group' && request.groupRecommendation === true && !normalizedGroupDirection;

    setModalPrefilledTopic(normalizedTopic);
    setModalPrefilledMembershipId(normalizedMembershipId);
    setModalPrefilledTrainer(normalizedTrainer);
    setModalPrefilledGroupDirection(normalizedGroupDirection);
    setModalPrefilledGroupSession(normalizedGroupDirection ? request.groupSession : undefined);
    setModalPrefilledGroupRecommendation(normalizedGroupRecommendation);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalPrefilledTopic('');
    setModalPrefilledMembershipId(undefined);
    setModalPrefilledTrainer('');
    setModalPrefilledGroupDirection('');
    setModalPrefilledGroupSession(undefined);
    setModalPrefilledGroupRecommendation(false);
  };

  // Persists the consent and allows analytics to start after the visitor accepts.
  const acceptCookieConsent = () => {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, 'accepted');
    } catch {
      // Keep the current visit available if storage is disabled.
    }

    window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
    setIsCookieConsentOpen(false);
  };

  // Attempts to close the tab and falls back to a blank page when browsers forbid it.
  const declineCookieConsent = () => {
    window.close();
    window.location.replace('about:blank');
  };

  return (
    <div className="relative min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      <FrostBackground
        isRendered={shouldRenderFrostBackground}
        initialOpacity={initialFrostOpacity}
        initialTintOpacity={initialFrostTintOpacity}
        layerRef={frostLayerRef}
        tintLayerRef={frostTintLayerRef}
      />

      <div className="relative z-10">
        <AppRoutes onOpenModal={openModal} />
        <Announcement isBlocked={isModalOpen} />
      </div>

      {isModalOpen ? (
        <Suspense fallback={null}>
          <Modal
            key={`${modalPrefilledTopic || 'default-modal-topic'}-${modalPrefilledMembershipId ?? 'default-modal-membership'}-${modalPrefilledTrainer || 'default-modal-trainer'}-${modalPrefilledGroupDirection || 'default-modal-group-direction'}-${modalPrefilledGroupRecommendation ? 'group-recommendation' : 'default-group-recommendation'}`}
            isOpen={isModalOpen}
            onClose={closeModal}
            prefilledTopic={modalPrefilledTopic}
            prefilledMembershipId={modalPrefilledMembershipId}
            prefilledTrainer={modalPrefilledTrainer}
            prefilledGroupDirection={modalPrefilledGroupDirection}
            prefilledGroupSession={modalPrefilledGroupSession}
            prefilledGroupRecommendation={modalPrefilledGroupRecommendation}
          />
        </Suspense>
      ) : null}

      {isCookieConsentOpen ? (
        <section
          className="fixed inset-x-0 bottom-24 z-[120] px-3 sm:px-6 md:bottom-28 lg:bottom-6 lg:px-8"
          aria-label="Согласие на использование cookie"
        >
          <div className="glass-card modal-surface mx-auto flex w-full max-w-5xl flex-col gap-3 rounded-[1.75rem] border-white/20 px-4 py-3.5 sm:px-6 sm:py-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <p className="max-w-3xl text-xs leading-relaxed text-gray-300 sm:text-sm">
             Cookie помогают сайту поддерживать хорошую форму и становиться удобнее для вас.{' '}
                <span className="inline-block">
                  <button
                    type="button"
                    onClick={() => setIsCookiePolicyOpen(true)}
                    className="home-text-link text-[#f3f4f6] underline decoration-white/45 underline-offset-4 lg:hover:text-[#fff]"
                  >
                    Политика обработки персональных данных
                  </button>
                  .
                </span>
            </p>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-none">
              <button
                type="button"
                onClick={declineCookieConsent}
                className="btn-white px-4 py-2.5 text-sm sm:px-5"
              >
                Отказаться
              </button>
              <button
                type="button"
                onClick={acceptCookieConsent}
                className="btn-primary px-4 py-2.5 text-sm text-white sm:px-5"
              >
                Принимаю
              </button>
            </div>
          </div>
        </section>
      ) : null}

      <LegalDocumentModal
        isOpen={isCookiePolicyOpen}
        onClose={() => setIsCookiePolicyOpen(false)}
        closeAriaLabel="Закрыть политику обработки персональных данных"
        zIndexClassName="z-[130]"
      >
        <Suspense fallback={<p className="text-sm text-gray-300">Загрузка документа...</p>}>
          <PrivacyPolicyContent />
        </Suspense>
      </LegalDocumentModal>
    </div>
  );
}

export default App;
