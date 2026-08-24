import { CheckCircle2 } from 'lucide-react';
import { useUI } from '../../context/UIContext.jsx';

export default function Toast() {
  const { toast } = useUI();

  return (
    <div className={`toast ${toast.show ? 'show' : ''}`}>
      <CheckCircle2 />
      <span>{toast.message}</span>
    </div>
  );
}
