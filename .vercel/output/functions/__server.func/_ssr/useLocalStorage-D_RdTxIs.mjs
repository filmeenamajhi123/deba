import { r as reactExports } from "../_libs/react.mjs";
function useLocalStorage(key, initial) {
  const [value, setValue] = reactExports.useState(() => {
    if (typeof window === "undefined") return initial;
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });
  reactExports.useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
    }
  }, [key, value]);
  return [value, setValue];
}
export {
  useLocalStorage as u
};
