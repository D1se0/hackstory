import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge } from '../components/ui/Badge';
import type { Tone } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Panel } from '../components/ui/Panel';
import { Tooltip } from '../components/ui/Tooltip';

const colors = [
  'bg',
  'surface',
  'text',
  'muted',
  'accent',
  'alt',
  'amber',
  'red',
  'green',
] as const;

const fonts = [
  { id: 'display', name: 'Orbitron', className: 'font-display' },
  { id: 'body', name: 'Space Grotesk', className: 'font-body' },
  { id: 'mono', name: 'JetBrains Mono', className: 'font-mono' },
] as const;

const states: {
  id: 'healthy' | 'scanned' | 'vulnerable' | 'compromised' | 'encrypted';
  tone: Tone;
}[] = [
  { id: 'healthy', tone: 'green' },
  { id: 'scanned', tone: 'accent' },
  { id: 'vulnerable', tone: 'amber' },
  { id: 'compromised', tone: 'red' },
  { id: 'encrypted', tone: 'alt' },
];

export default function DesignPage() {
  const { t } = useTranslation();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-10 py-10">
      <div>
        <h1 className="text-3xl font-black uppercase sm:text-4xl">{t('design.title')}</h1>
        <p className="mt-3 text-muted">{t('design.intro')}</p>
      </div>

      <section aria-labelledby="colors-heading">
        <h2 id="colors-heading" className="mb-4 text-lg font-bold text-accent uppercase">
          {t('design.colors')}
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {colors.map((color) => (
            <li key={color} className="glass overflow-hidden rounded-md">
              <div
                className="h-16 border-b border-line"
                style={{ background: `var(--color-${color})` }}
              />
              <p className="p-3 text-sm">
                {t(`design.colorNames.${color}`)}
                <code className="block font-mono text-xs text-muted">{`--color-${color}`}</code>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="type-heading">
        <h2 id="type-heading" className="mb-4 text-lg font-bold text-accent uppercase">
          {t('design.typography')}
        </h2>
        <Panel className="space-y-5">
          {fonts.map((font) => (
            <div key={font.id}>
              <p className="font-mono text-xs tracking-widest text-muted uppercase">
                {t(`design.fonts.${font.id}`)} · {font.name}
              </p>
              <p className={`${font.className} mt-1 text-xl sm:text-2xl`}>
                {t('design.fonts.sample')}
              </p>
            </div>
          ))}
        </Panel>
      </section>

      <section aria-labelledby="components-heading">
        <h2 id="components-heading" className="mb-4 text-lg font-bold text-accent uppercase">
          {t('design.components')}
        </h2>
        <Panel className="space-y-6">
          <div className="flex flex-wrap gap-3">
            <Button>{t('design.buttonPrimary')}</Button>
            <Button variant="ghost">{t('design.buttonGhost')}</Button>
            <Button disabled>{t('design.buttonDisabled')}</Button>
          </div>
          <div className="flex flex-wrap gap-3">
            {states.map((state) => (
              <Badge key={state.id} tone={state.tone}>
                {t(`design.states.${state.id}`)}
              </Badge>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <Tooltip content={t('design.tooltipText')}>
              <Button variant="ghost">{t('design.tooltipTrigger')}</Button>
            </Tooltip>
            <Button variant="ghost" onClick={() => setModalOpen(true)}>
              {t('design.openModal')}
            </Button>
          </div>
        </Panel>
      </section>

      <Modal open={modalOpen} title={t('notice.title')} onClose={() => setModalOpen(false)}>
        <p>{t('notice.conceptual')}</p>
      </Modal>
    </div>
  );
}
