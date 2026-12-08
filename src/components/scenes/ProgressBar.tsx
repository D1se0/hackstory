import { useTranslation } from 'react-i18next';

export function ProgressBar({ label, value }: { label: string; value: number }) {
  const { i18n } = useTranslation();
  const percent = new Intl.NumberFormat(i18n.language, { style: 'percent' }).format(value);
  return (
    <div className="cine-progress">
      <p>
        <span>{label}</span>
        <span>{percent}</span>
      </p>
      <div>
        <span style={{ transform: `scaleX(${value})` }} />
      </div>
    </div>
  );
}
