/* Hooks and CustomeHooks */
import { useState } from "react";
import { useMovies } from "./useMovies";
import { useLocalStorageState } from "./useLocalStorageState";

/* Components Import */
import NavBar from "./Components/NavBar";
import Search from "./Components/Search";
import NumResult from "./Components/NumResult";
import Main from "./Components/Main";
import Box from "./Components/Box";
import Loader from "./Components/Loader";
import MovieList from "./Components/MovieList";
import ErrorMessage from "./Components/ErrorMessage";
import MovieDetails from "./Components/MovieDetails";
import WatchedMoviesList from "./Components/WatchedMovieList";
import WatchedSummary from "./Components/WatchedSummary";

const KEY = "8583c42d";

export default function App() {
  const [query, setQuery] = useState("");
  const [selectedID, setSelectedID] = useState(null);

  const [watched, setWatched] = useLocalStorageState([], "watched");

  function handleSelectMovie(id) {
    setSelectedID((selectedID) => (selectedID === id ? null : id));
  }

  function handleCloseDetails() {
    setSelectedID(null);
  }

  function handleAddWatched(movie) {
    setWatched((watched) => [...watched, movie]);
  }

  function handleWatchedDelete(id) {
    setWatched((watched) => watched.filter((movie) => movie.imdbID !== id));
  }

  const { movies, isLoading, error } = useMovies(query);

  return (
    <>
      <NavBar>
        <Search query={query} setQuery={setQuery} />
        <NumResult movies={movies} />
      </NavBar>
      <Main>
        <Box>
          {isLoading && <Loader />}
          {!isLoading && !error && (
            <MovieList movies={movies} onSelected={handleSelectMovie} />
          )}
          {error && <ErrorMessage message={error} />}
        </Box>

        <Box>
          {selectedID ? (
            <MovieDetails
              selectedID={selectedID}
              onClose={handleCloseDetails}
              onAddWatched={handleAddWatched}
              watched={watched}
              APIKey={KEY}
            />
          ) : (
            <>
              <WatchedSummary watched={watched} />
              <WatchedMoviesList
                watched={watched}
                onWatchedDelete={handleWatchedDelete}
              />
            </>
          )}
        </Box>
      </Main>
    </>
  );
}
