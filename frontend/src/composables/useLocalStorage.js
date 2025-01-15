import { ref, watch } from 'vue';

export function useLocalStorage(key, defaultValue = null) {
  let initialValue = defaultValue;
  const storedValue = window.localStorage.getItem(key);
  if (storedValue) {
    try {
      initialValue = JSON.parse(storedValue);
    } catch (error) {
      console.error('Failed to parse localStorage value', error);
    }
  }
  const data = ref(initialValue);

  watch(
    data,
    (value) => {
      if (value === null || value === undefined) {
        window.localStorage.removeItem(key);
        return;
      }
      window.localStorage.setItem(key, JSON.stringify(value));
    },
    { deep: true },
  );

  const reset = () => {
    data.value = defaultValue;
  };

  return {
    data,
    reset,
  };
}
