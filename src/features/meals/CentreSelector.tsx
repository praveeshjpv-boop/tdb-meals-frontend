import { Select } from '../../components/ui';
import { useLanguage } from '../../i18n';
import type { Centre } from '../../types';

interface CentreSelectorProps {
  centres: Centre[];
  selectedCentreId: string;
  onChange: (centreId: string) => void;
  disabled?: boolean;
}

export function CentreSelector({
  centres,
  selectedCentreId,
  onChange,
  disabled = false,
}: CentreSelectorProps) {
  const { t } = useLanguage();

  return (
    <Select
      id="centre-selector"
      label={t.orderPage.centreLabel}
      value={selectedCentreId}
      onChange={(event) => onChange(event.target.value)}
      disabled={disabled || centres.length === 0}
    >
      {centres.length === 0 ? (
        <option value="">{t.orderPage.loadingCentres}</option>
      ) : (
        centres.map((centre) => (
          <option key={centre.id} value={centre.id}>
            {centre.name}
          </option>
        ))
      )}
    </Select>
  );
}
