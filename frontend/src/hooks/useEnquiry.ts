import { useCallback, useState } from 'react';
import { ApiError, submitEnquiry, type EnquiryPayload } from '../lib/api';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function useEnquiry() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const send = useCallback(async (payload: EnquiryPayload) => {
    setStatus('loading');
    setError(null);
    setFieldErrors({});
    try {
      const result = await submitEnquiry(payload);
      setStatus('success');
      return result;
    } catch (err) {
      setStatus('error');
      if (err instanceof ApiError) {
        setError(err.message);
        setFieldErrors(err.details ?? {});
      } else {
        setError('Something went wrong. Please try again.');
      }
      return null;
    }
  }, []);

  const reset = useCallback(() => {
    setStatus('idle');
    setError(null);
    setFieldErrors({});
  }, []);

  return { status, error, fieldErrors, send, reset };
}