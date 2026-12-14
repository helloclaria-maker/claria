
import { ClariaText } from '../components/ClariaText'
import { Container } from '../components/Container'
import { FadeIn } from '../components/FadeIn'

import heroIllustration from '../assets/hero-illustration.png'
import appStoreBadge from '../assets/Download_on_the_App_Store_Badge_ES_RGB_blk_100217.svg'

const APP_STORE_URL =
  'https://apps.apple.com/co/app/claria-beneficios/id6796450134'

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.claria.clariamobile'

export function HeroSection() {
  return (
    <section className="relative bg-background">
      <Container className="relative pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,45%)] lg:gap-10 xl:gap-14">
          <div className="relative z-[2] text-center lg:text-left">

            <FadeIn delay={0.05} immediate>
              <h1 className="heading-display text-[2rem] leading-[1.1] sm:text-[2.75rem] lg:text-[3.25rem] xl:text-[3.75rem]">
                Descubre los beneficios{' '}
                <span className="text-gradient-primary">que ya pagas…</span>{' '}
                <span className="block sm:inline">
                  y probablemente nunca has usado.
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.1} immediate>
              <p className="body-large mx-auto mt-5 max-w-[440px] lg:mx-0 lg:mt-6">
                Tarjetas de crédito, seguros, medicina prepagada, membresías y
                suscripciones incluyen beneficios que muchas personas nunca
                llegan a conocer. <ClariaText>Claria</ClariaText> los descubre
                por ti.
              </p>
            </FadeIn>

            <FadeIn delay={0.15} immediate>
              <div className="mt-8 flex flex-row flex-wrap items-center justify-center gap-3 lg:justify-start">

                {/* App Store */}
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Descargar Claria en App Store"
                  className="inline-block transition-transform duration-200 hover:scale-[1.03]"
                >
                  <img
                    src={appStoreBadge}
                    alt="Descargar en App Store"
                    className="h-[52px] w-auto"
                  />
                </a>

                {/* Google Play */}
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Descargar Claria en Google Play"
                  className="inline-flex h-[52px] items-center gap-2 rounded-lg bg-[#111111] px-4 text-white transition-transform duration-200 hover:scale-[1.03]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-7 w-7"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M3.5 2.5c-.3.3-.5.8-.5 1.4v16.2c0 .6.2 1.1.5 1.4l9.1-9.5L3.5 2.5z" />
                    <path d="m13.5 13.1-2.4 2.5 7.4 4.3c.8.5 1.5.4 2-.1l-7-6.7z" />
                    <path d="m13.5 10.9 7-6.7c-.5-.5-1.2-.6-2-.1l-7.4 4.3 2.4 2.5z" />
                  </svg>
                  <span className="flex flex-col items-start leading-tight">
                    <span className="text-[10px] font-normal">
                      DESCÁRGALA EN
                    </span>
                    <span className="text-base font-semibold">
                      Google Play
                    </span>
                  </span>
                </a>

              </div>
            </FadeIn>
          </div>

          <div
            className="relative hidden min-h-[1px] lg:block"
            aria-hidden="true"
          >
            <img
              src={heroIllustration}
              alt=""
              className="pointer-events-none absolute top-1/2 right-[-200px] z-0 h-auto w-[500px] origin-right -translate-y-1/2 scale-[1.9] object-contain"
              decoding="async"
              fetchPriority="high"
            />
          </div>
        </div>

        <FadeIn
          immediate
          className="relative z-[2] mx-auto mt-12 max-w-lg lg:hidden"
        >
          <img
            src={heroIllustration}
            alt=""
            className="h-auto w-full object-contain"
            decoding="async"
            fetchPriority="high"
          />
        </FadeIn>
      </Container>
    </section>
  )
}
