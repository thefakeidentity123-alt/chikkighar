'use client';

import { useEffect, useState } from 'react';
import { CONFIG } from '../data/chikkiData';

/**
 * Checks whether the Narol stall is currently open in IST (5:30 PM - 10:00 PM).
 * Starts with static SSR-safe text and updates on client mount to prevent hydration mismatches.
 */
export function useIstStallStatus() {
  const [status, setStatus] = useState({
    isOpen: true,
    label: CONFIG.stallShortHours,
  });

  useEffect(() => {
    function evaluateStatus() {
      const now = new Date();
      const ist = new Date(
        now.getTime() + now.getTimezoneOffset() * 60000 + 5.5 * 3600000
      );
      const mins = ist.getHours() * 60 + ist.getMinutes();
      const open = mins >= 17 * 60 + 30 && mins < 22 * 60;
      setStatus({
        isOpen: open,
        label: open ? 'Stall Open Now • Narol' : 'Opens 5:30 PM IST',
      });
    }

    evaluateStatus();
    const timer = setInterval(evaluateStatus, 30000);
    return () => clearInterval(timer);
  }, []);

  return status;
}
