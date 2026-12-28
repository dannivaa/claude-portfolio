import { AdminOrders } from '@/components/case-study/admin/AdminConcept';
import { CsTour, type TourStep } from '@/components/case-study/CsTour';

const ORDER_STEPS: TourStep[] = [
  {
    title: 'The queue stays visible',
    body: 'Every row shows how long the order has been waiting.',
    spot: { x: 18.4, y: 13.2, w: 24.7, h: 51.2, r: 10 },
  },
  {
    title: 'Details in groups',
    body: 'The client and the payout card are side by side, so the names are easy to compare.',
    spot: { x: 44, y: 22, w: 54.4, h: 18, r: 10 },
  },
  {
    title: 'Checks beside the data',
    body: 'You can see what was checked and the result without leaving the order.',
    spot: { x: 71.4, y: 39.4, w: 27, h: 21.4, r: 10 },
  },
  {
    title: 'One place to act',
    body: 'Holding or sending an order happens in the bar at the bottom.',
    spot: { x: 44, y: 88.8, w: 54.6, h: 8.8, r: 12 },
  },
];

export function QuorraOrderView() {
  return (
    <CsTour steps={ORDER_STEPS}>
      <AdminOrders />
    </CsTour>
  );
}
