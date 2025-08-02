import WatchedMovie from "./WatchedMovie";

export default function WatchedMoviesList({ watched, onWatchedDelete }) {
  return (
    <ul className="list">
      {watched.map((movie) => (
        <WatchedMovie
          movie={movie}
          key={movie.imdbID}
          onWatchedDelete={onWatchedDelete}
        />
      ))}
    </ul>
  );
}
