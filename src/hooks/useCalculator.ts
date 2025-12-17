import { useState, useMemo, useCallback } from 'react';
import type { ServiceItem, OverheadItem, CalculationResults, CalculationState } from '../types';

const initialState: CalculationState = {
  services: [
    {
      id: crypto.randomUUID(),
      name: 'Website Design',
      rate: 75,
      hours: 20,
      total: 0,
    },
  ],
  overheads: [
    {
      id: crypto.randomUUID(),
      label: 'Software & Tools',
      amount: 150,
    },
  ],
  client: {
    name: '',
    address: '',
    email: '',
    phone: '',
  },
  projectScope: {
    content: '',
  },
  overheadMarkup: 15,
  buffer: 10,
  profit: 20,
};

export const useCalculator = () => {
  const [state, setState] = useState<CalculationState>(initialState);

  const results = useMemo<CalculationResults>(() => {
    // Calculate service totals
    let serviceTotal = 0;
    let totalHours = 0;

    state.services.forEach(service => {
      const lineTotal = service.rate * service.hours;
      serviceTotal += lineTotal;
      totalHours += service.hours;
    });

    // Calculate overheads
    const overheadRaw = state.overheads.reduce((sum, overhead) => sum + overhead.amount, 0);
    const overheadCharge = overheadRaw * (state.overheadMarkup / 100);

    // Calculate base before buffer
    const baseBeforeBuffer = serviceTotal + overheadCharge;
    const bufferAmount = baseBeforeBuffer * (state.buffer / 100);
    const baseCost = baseBeforeBuffer + bufferAmount;

    // Calculate profit
    const profitAmount = baseCost * (state.profit / 100);
    const grandTotal = baseCost + profitAmount;

    return {
      serviceTotal,
      totalHours,
      overheadRaw,
      overheadCharge,
      baseBeforeBuffer,
      bufferAmount,
      baseCost,
      profitAmount,
      grandTotal,
    };
  }, [state]);

  const addService = useCallback(() => {
    const newService: ServiceItem = {
      id: crypto.randomUUID(),
      name: '',
      rate: 0,
      hours: 0,
      total: 0,
    };
    setState(prev => ({
      ...prev,
      services: [...prev.services, newService],
    }));
  }, []);

  const updateService = useCallback((id: string, updates: Partial<ServiceItem>) => {
    setState(prev => ({
      ...prev,
      services: prev.services.map(service =>
        service.id === id ? { ...service, ...updates } : service
      ),
    }));
  }, []);

  const removeService = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      services: prev.services.filter(service => service.id !== id),
    }));
  }, []);

  const addOverhead = useCallback(() => {
    const newOverhead: OverheadItem = {
      id: crypto.randomUUID(),
      label: '',
      amount: 0,
    };
    setState(prev => ({
      ...prev,
      overheads: [...prev.overheads, newOverhead],
    }));
  }, []);

  const updateOverhead = useCallback((id: string, updates: Partial<OverheadItem>) => {
    setState(prev => ({
      ...prev,
      overheads: prev.overheads.map(overhead =>
        overhead.id === id ? { ...overhead, ...updates } : overhead
      ),
    }));
  }, []);

  const removeOverhead = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      overheads: prev.overheads.filter(overhead => overhead.id !== id),
    }));
  }, []);

  const updateSettings = useCallback((updates: Partial<Pick<CalculationState, 'overheadMarkup' | 'buffer' | 'profit'>>) => {
    setState(prev => ({ ...prev, ...updates }));
  }, []);

  const resetServices = useCallback(() => {
    setState(prev => ({ ...prev, services: [] }));
  }, []);

  const resetOverheads = useCallback(() => {
    setState(prev => ({ ...prev, overheads: [] }));
  }, []);

  const updateClient = useCallback((updates: Partial<CalculationState['client']>) => {
    setState(prev => ({
      ...prev,
      client: { ...prev.client, ...updates }
    }));
  }, []);

  const updateProjectScope = useCallback((updates: Partial<CalculationState['projectScope']>) => {
    setState(prev => ({
      ...prev,
      projectScope: { ...prev.projectScope, ...updates }
    }));
  }, []);

  return {
    state,
    results,
    addService,
    updateService,
    removeService,
    addOverhead,
    updateOverhead,
    removeOverhead,
    updateSettings,
    resetServices,
    resetOverheads,
    updateClient,
    updateProjectScope,
  };
};