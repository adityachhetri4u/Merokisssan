import { useState, useCallback } from 'react';
import { generateAdvisory, chatWithAI, analyzePestRisk, getIrrigationAdvice, getMarketInsight } from '../services/aiAdvisory';

/**
 * Hook for AI advisory generation.
 */
export function useAIAdvisory() {
  const [advisory, setAdvisory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAdvisory = useCallback(async (context) => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateAdvisory(context);
      setAdvisory(result);
      return result;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchPestRisk = useCallback(async (context) => {
    setLoading(true);
    try {
      const result = await analyzePestRisk(context);
      return result;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchIrrigationAdvice = useCallback(async (context) => {
    setLoading(true);
    try {
      const result = await getIrrigationAdvice(context);
      return result;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchMarketInsight = useCallback(async (context) => {
    setLoading(true);
    try {
      const result = await getMarketInsight(context);
      return result;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    advisory,
    loading,
    error,
    fetchAdvisory,
    fetchPestRisk,
    fetchIrrigationAdvice,
    fetchMarketInsight,
  };
}

/**
 * Hook for AI chat functionality.
 */
export function useAIChat(farmContext = {}) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I\'m your MeroKissan AI assistant. Ask me anything about your farm, crops, weather, or market conditions.' },
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = useCallback(async (userMessage) => {
    const userMsg = { role: 'user', content: userMessage };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const response = await chatWithAI(userMessage, farmContext);
      const assistantMsg = { role: 'assistant', content: response };
      setMessages((prev) => [...prev, assistantMsg]);
      return response;
    } catch (err) {
      const errorMsg = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
      };
      setMessages((prev) => [...prev, errorMsg]);
      return null;
    } finally {
      setLoading(false);
    }
  }, [farmContext]);

  const clearChat = useCallback(() => {
    setMessages([
      { role: 'assistant', content: 'Chat cleared. How can I help you today?' },
    ]);
  }, []);

  return { messages, loading, sendMessage, clearChat };
}
