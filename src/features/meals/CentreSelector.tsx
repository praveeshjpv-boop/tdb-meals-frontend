import type { Centre } from '../../types';
import { Select } from '../../components/ui';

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
  return (
    <Select
      id="centre-selector"
      label="Pilgrim Centre"
      value={selectedCentreId}
      onChange={(event) => onChange(event.target.value)}
      disabled={disabled || centres.length === 0}
    >
      {centres.length === 0 ? (
        <option value="">Loading centres…</option>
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
