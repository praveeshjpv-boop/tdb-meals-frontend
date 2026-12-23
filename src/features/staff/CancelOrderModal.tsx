import { Alert, Button, Modal } from '../../components/ui';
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
  return (
    <Modal
      isOpen={Boolean(order)}
      onClose={isCancelling ? () => {} : onClose}
      title="Cancel this order?"
      description="This action marks the meal coupon order as CANCELLED."
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={isCancelling}>
            Keep Order
          </Button>
          <Button variant="danger" onClick={onConfirm} disabled={isCancelling}>
            {isCancelling ? 'Cancelling…' : 'Confirm Cancel'}
          </Button>
        </>
      }
    >
      {order && (
        <div className="space-y-3">
          <p>
            Are you sure you want to cancel order{' '}
            <strong className="tabular-nums">{order.orderNumber}</strong> for{' '}
            <strong>{order.pilgrimName}</strong> ({formatInr(order.totalAmountInr)})?
          </p>
          {error && <Alert variant="error" message={error} />}
        </div>
      )}
    </Modal>
  );
}
