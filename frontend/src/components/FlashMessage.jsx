export default function FlashMessage({ type = 'info', message }) {
  if (!message) return null;
  return <div className={`flash ${type}`}>{message}</div>;
}
