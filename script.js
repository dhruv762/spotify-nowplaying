
const API_URL = "/api/nowplaying";

const elements = {
  cover: document.getElementById("cover"),
    title: document.getElementById("title"),
      artist: document.getElementById("artist"),
        progress: document.getElementById("progress"),
          elapsed: document.getElementById("elapsed"),
            duration: document.getElementById("duration"),
              status: document.getElementById("status")
              };

              let currentTrackId = null;
              let trackDuration = 0;
              let trackPosition = 0;
              let lastUpdated = Date.now();
              let isPlaying = false;

              function formatTime(ms) {
                const seconds = Math.floor(Math.max(0, ms) / 1000);
                  const minutes = Math.floor(seconds / 60);
                    return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
                    }

                    function updateProgress() {
                      let position = trackPosition;

                        if (isPlaying) {
                            position += Date.now() - lastUpdated;
                              }

                                position = Math.min(position, trackDuration);

                                  const percentage = trackDuration
                                      ? (position / trackDuration) * 100
                                          : 0;

                                            elements.progress.style.width = `${percentage}%`;
                                              elements.elapsed.textContent = formatTime(position);
                                                elements.duration.textContent = formatTime(trackDuration);
                                                }

                                                function updateTrack(data) {
                                                  if (!data || !data.title) {
                                                      elements.status.textContent = "Waiting for playback";
                                                          return;
                                                            }

                                                              const newTrackId = data.trackId || data.title + data.artist;

                                                                if (newTrackId !== currentTrackId) {
                                                                    currentTrackId = newTrackId;
                                                                        elements.title.textContent = data.title || "Unknown title";
                                                                            elements.artist.textContent = data.artist || "Unknown artist";

                                                                                if (data.artworkUrl) {
                                                                                      elements.cover.src = data.artworkUrl;
                                                                                          }
                                                                                            }

                                                                                              trackDuration = Number(data.duration || 0);
                                                                                                trackPosition = Number(data.position || 0);
                                                                                                  lastUpdated = Date.now();
                                                                                                    isPlaying = data.playing === true;

                                                                                                      elements.status.textContent = isPlaying
                                                                                                          ? "Currently playing"
                                                                                                              : "Playback paused";

                                                                                                                updateProgress();
                                                                                                                }

                                                                                                                async function fetchNowPlaying() {
                                                                                                                  try {
                                                                                                                      const response = await fetch(API_URL, {
                                                                                                                            cache: "no-store"
                                                                                                                                });

                                                                                                                                    if (!response.ok) {
                                                                                                                                          throw new Error("Now Playing API unavailable");
                                                                                                                                              }

                                                                                                                                                  const data = await response.json();
                                                                                                                                                      updateTrack(data);
                                                                                                                                                        } catch (error) {
                                                                                                                                                            elements.status.textContent = "Connecting to music bot...";
                                                                                                                                                                console.error(error);
                                                                                                                                                                  }
                                                                                                                                                                  }

                                                                                                                                                                  fetchNowPlaying();
                                                                                                                                                                  setInterval(fetchNowPlaying, 3000);
                                                                                                                                                                  setInterval(updateProgress, 250);
                                                                                                                                                                  