import { useState } from "react";
import { episodeList } from "./data";

export default function App() {
  const [episodes] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState();

  /**detailed INFO about the selected episode */
  function EpisodeDetails() {
    if (!selectedEpisode) {
      return (
        <section className="Episode-Details">
          <h2>Episode Details</h2>
          <p>Please select an episode to see the details.</p>
        </section>
      );
    }
    return (
      <section className="Episode-Details">
        <h2>
          Episode {selectedEpisode.id}: {selectedEpisode.title}
        </h2>
        <p>{selectedEpisode.description}</p>
        <button
          className="watchBtn"
          onClick={() =>
            alert(`Now playing: ${selectedEpisode.title}`) ||
            setSelectedEpisode()
          }
        >
          Watch now
        </button>
      </section>
    );
  }

  /**List of episodes that a user can select from */
  function EpisodeListComponent() {
    return (
      <section className="episodeList">
        <h2>Episodes</h2>
        <ul>
          {episodes.map((episode) => (
            <li key={episode.id}>
              <button onClick={() => setSelectedEpisode(episode)}>
                <strong>{episode.title}</strong>
              </button>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <>
      <header>
        <h1> Dark Echoes</h1>
      </header>
      <main>
        <EpisodeListComponent />
        <EpisodeDetails />
      </main>
    </>
  );
}
