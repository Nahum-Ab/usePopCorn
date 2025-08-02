import { useKey } from "../useKey";
import { useRef } from "react";
// import { useKey } from "../useKey";

export default function Search({ query, setQuery }) {
  /*Using direct dom manupliation [Imparative way of doing this]
  
    useEffect(function () {
      const el = document.querySelector(".search");
      el.focus();
    });
    
    */

  /*Declarative and reacts way of doing dom manuplation */
  const inputElement = useRef(null);

  useKey("Enter", function () {
    if (document.activeElement === inputElement.current) return;

    setQuery("");
    inputElement.current.focus();
  });

  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      ref={inputElement}
    />
  );
}
