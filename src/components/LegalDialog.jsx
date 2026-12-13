export default function LegalDialog() {
  return (
    <div
      className="modal-overlay"
      id="legal-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={event => {
        if (event.target === event.currentTarget) window.closeLegalModal();
      }}
    >
      <div className="modal-box legal-modal-box">
        <div className="legal-modal-top">
          <div className="modal-header legal-header">
            <div className="modal-eyebrow">
              <span>COGITATOR REGISTRY · IP NOTICE &amp; ATTRIBUTION</span>
            </div>
            <div className="modal-title" id="legal-modal-title">
              <span className="localized-copy" lang="ru">Правовая информация и источники</span>
              <span className="localized-copy" lang="en">Legal Notice &amp; Credits</span>
            </div>
          </div>
          <button type="button" className="modal-close legal-close" onClick={() => window.closeLegalModal()}>
            <span className="localized-copy" lang="ru">[X] ЗАКРЫТЬ</span>
            <span className="localized-copy" lang="en">[X] CLOSE</span>
          </button>
        </div>

        <div className="legal-modal-body" tabIndex={0}>
          <section className="legal-section" aria-labelledby="legal-sec-01">
            <h3 className="legal-sec-head" id="legal-sec-01">
              <span className="legal-sec-idx">01 //</span>
              <span>ПРАВОВАЯ ОГОВОРКА · LEGAL DISCLAIMER</span>
            </h3>
            <div className="legal-lang-block">
              <span className="legal-lang-tag">RU</span>
              <p className="legal-text">
                Неофициальный некоммерческий фан-проект и интерактивная анкета персонажа для текстовой ролевой игры.
                Создан исключительно в личных творческих целях — без монетизации, рекламы, донатов и коммерческой выгоды.
                Проект не аффилирован с Games Workshop Limited, не одобрен и не спонсируется ею. Warhammer, Warhammer 40,000,
                Adeptus Astartes, Space Marines, Deathwatch, Ordo Xenos и все связанные названия, символы, техника,
                вооружение и элементы вселенной являются торговыми марками и интеллектуальной собственностью Games Workshop Limited.
              </p>
            </div>
            <div className="legal-lang-block">
              <span className="legal-lang-tag">EN</span>
              <p className="legal-text">
                This is a completely unofficial, non-commercial fan project and roleplay character sheet created strictly for
                personal creative use with no monetization, ads, or commercial intent, and is in no way endorsed by Games Workshop
                Limited. Warhammer, Warhammer 40,000, the &apos;Aquila&apos; Double-headed Eagle logo, Adeptus Astartes, Space Marines,
                Deathwatch, Ordo Xenos, and all associated marks, logos, names, races, vehicles, weapons, and characters are
                either ® or TM, and/or © Games Workshop Limited, variably registered around the world, and used without permission.
                No challenge to their status intended. All Rights Reserved to their respective owners.
              </p>
            </div>
          </section>

          <section className="legal-section" aria-labelledby="legal-sec-02">
            <h3 className="legal-sec-head" id="legal-sec-02">
              <span className="legal-sec-idx">02 //</span>
              <span>ИСТОЧНИКИ И КРЕДИТЫ · CREDITS &amp; ATTRIBUTION</span>
            </h3>
            <ul className="legal-credits-list">
              <li className="legal-credit-item">
                <div className="legal-credit-label">АУДИО И ЗВУКОВЫЕ ЭФФЕКТЫ · AUDIO &amp; SFX</div>
                <p className="legal-text">
                  Фоновая музыка:{' '}
                  <a
                    className="legal-link"
                    href="https://www.youtube.com/watch?v=prUfBBMUIvQ"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Vitalezzz — Claimed by the Void
                  </a>{' '}
                  (<code>claimed_by_the_void_loop.mp3</code>, free-to-use / YouTube). Интерфейсные SFX
                  генерируются процедурно через Web Audio API без сторонних сэмплов.
                </p>
                <p className="legal-text legal-text-en">
                  Background music:{' '}
                  <a
                    className="legal-link"
                    href="https://www.youtube.com/watch?v=prUfBBMUIvQ"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Vitalezzz — Claimed by the Void
                  </a>{' '}
                  (free-to-use ambient loop via YouTube). Terminal SFX are procedurally
                  synthesized via Web Audio API.
                </p>
              </li>

              <li className="legal-credit-item">
                <div className="legal-credit-label">ВИДЕО, ГРАФИКА И 3D-АССЕТЫ · VIDEO, GRAPHICS &amp; 3D</div>
                <p className="legal-text">
                  Анимированный портрет и био-скан (<code>castiel-portrait.mp4</code>, <code>anatomy-scan.mp4</code>),
                  концепт-арты, портреты соратников, карты Каэлис-9, ауспекс-схемы и 3D-модели визора (<code>*.glb</code>)
                  оформлены и используются исключительно в личных некоммерческих целях.
                </p>
                <p className="legal-text legal-text-en">
                  Animated pict-feeds, portraits, concept art, astrography maps, auspex schematics, and 3D visor models are
                  prepared and used strictly for personal, non-commercial fan roleplay purposes.
                </p>
              </li>

              <li className="legal-credit-item">
                <div className="legal-credit-label">СПРАВОЧНЫЙ ЛОР ВСЕЛЕННОЙ · LORE REFERENCE</div>
                <p className="legal-text">
                  <a
                    className="legal-link"
                    href="https://wh40k.lexicanum.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Lexicanum (wh40k.lexicanum.com)
                  </a>
                  {' · '}
                  <a
                    className="legal-link"
                    href="https://warhammer40k.fandom.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Warhammer 40k Wiki
                  </a>
                </p>
              </li>

              <li className="legal-credit-item">
                <div className="legal-credit-label">ШРИФТЫ ИНТЕРФЕЙСА · TYPOGRAPHY (SELF-HOSTED)</div>
                <ul className="legal-font-list">
                  <li>
                    <a
                      className="legal-link"
                      href="https://fonts.google.com/specimen/Tektur"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Tektur
                    </a>
                    {' — Google Fonts · '}
                    <a
                      className="legal-link"
                      href="https://scripts.sil.org/OFL"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      SIL OFL 1.1
                    </a>
                  </li>
                  <li>
                    <a
                      className="legal-link"
                      href="https://fonts.google.com/specimen/IBM+Plex+Mono"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      IBM Plex Mono
                    </a>
                    {' — IBM / Google Fonts · '}
                    <a
                      className="legal-link"
                      href="https://scripts.sil.org/OFL"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      SIL OFL 1.1
                    </a>
                  </li>
                  <li>
                    <a
                      className="legal-link"
                      href="https://fonts.google.com/specimen/Ponomar"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ponomar
                    </a>
                    {' — Google Fonts · '}
                    <a
                      className="legal-link"
                      href="https://scripts.sil.org/OFL"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      SIL OFL 1.1
                    </a>
                  </li>
                  <li>
                    <span>Brahms Gotisch Cyr</span>
                    {' — Sasha Pavljenko · '}
                    <a
                      className="legal-link"
                      href="https://scripts.sil.org/OFL"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      SIL OFL 1.1
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </section>

          <section className="legal-section legal-section-contact" aria-labelledby="legal-sec-03">
            <h3 className="legal-sec-head" id="legal-sec-03">
              <span className="legal-sec-idx">03 //</span>
              <span>СВЯЗЬ ДЛЯ ПРАВООБЛАДАТЕЛЕЙ · TAKEDOWN NOTICE</span>
            </h3>
            <div className="legal-lang-block">
              <span className="legal-lang-tag">RU</span>
              <p className="legal-text">
                Если вы являетесь правообладателем какого-либо аудио-, видео- или графического материала на этой странице
                и возражаете против его использования либо хотите уточнить указание авторства — свяжитесь со мной,
                материал будет скорректирован или удалён незамедлительно.
              </p>
            </div>
            <div className="legal-lang-block">
              <span className="legal-lang-tag">EN</span>
              <p className="legal-text">
                If you are a copyright holder and wish to request attribution changes or immediate removal of any media
                asset used in this non-commercial fan project, please contact:
              </p>
            </div>
            <div className="legal-contact-row">
              <span className="legal-contact-prefix">&gt; VOX-MAIL:</span>
              <a className="legal-mail-link legal-link" href="mailto:ashleyhbridgerb@gmail.com">
                ashleyhbridgerb@gmail.com
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
