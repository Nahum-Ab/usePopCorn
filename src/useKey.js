import { useEffect } from "react";

export function useKey(key, action) {
  useEffect(
    function () {
      // Handling a closing event on users key.
      const callback = function (e) {
        if (e.code.toLowerCase() === key.toLowerCase()) {
          action();
        }
      };

      document.addEventListener("keydown", callback);

      return function () {
        document.removeEventListener("keydown", callback);
      };
    },
    [action, key]
  );
}
