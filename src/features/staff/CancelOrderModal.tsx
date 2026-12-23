import { Alert, Button, Modal } from '../../components/ui';
import { formatTemplate, useLanguage } from '../../i18n';
import type { Order } from '../../types';
import { formatInr } from '../../utils/currency';

interface CancelOrderModalProps {
  order: Order | null;
  isCancelling: boolean;
  error: string | null;
  onClose: () => void;
  onConfirm: () => void;
}

export function CancelOrderModal({
  order,
  isCancelling,
  error,
  onClose,
  onConfirm,
}: CancelOrderModalProps) {
  const { t } = useLanguage();

  return (
    <Modal
      isOpen={Boolean(order)}
      onClose={isCancelling ? () => {} : onClose}
      title={t.staff.cancelModalTitle}
      description={t.staff.cancelModalDescription}
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={isCancelling}>
            {t.staff.keepOrder}
          </Button>
          <Button variant="danger" onClick={onConfirm} disabled={isCancelling}>
            {isCancelling ? t.staff.cancelling : t.staff.confirmCancel}
          </Button>
        </>
      }
    >
      {order && (
        <div className="space-y-3">
          <p>
            {formatTemplate(t.staff.cancelModalBody, {
              orderNumber: order.orderNumber,
              pilgrimName: order.pilgrimName,
              amount: formatInr(order.totalAmountInr),
            })}
          </p>
          {error && <Alert variant="error" message={error} />}
        </div>
      )}
    </Modal>
  );
}
