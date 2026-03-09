export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}

const toasts: Toast[] = [];
const listeners: Array<(toasts: Toast[]) => void> = [];

export function subscribe(listener: (toasts: Toast[]) => void) {
  listeners.push(listener);
  return () => {
    listeners.splice(listeners.indexOf(listener), 1);
  };
}

function notifyListeners() {
  listeners.forEach(listener => listener([...toasts]));
}

export function showToast(
  message: string,
  type: Toast['type'] = 'info',
  duration = 3000
) {
  const id = Date.now().toString();
  const toast: Toast = { id, type, message };
  
  toasts.push(toast);
  notifyListeners();
  
  if (duration > 0) {
    setTimeout(() => {
      removeToast(id);
    }, duration);
  }
  
  return id;
}

export function removeToast(id: string) {
  const index = toasts.findIndex(t => t.id === id);
  if (index > -1) {
    toasts.splice(index, 1);
    notifyListeners();
  }
}
