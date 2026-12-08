
document.addEventListener("DOMContentLoaded", () => {

    // --------------------------------
    // 1. RECHERCHE DES SOURATES
    // --------------------------------

    const input = document.getElementById("recherche");
    const items = document.querySelectorAll("#liste li");

    if (input) {
        input.addEventListener("input", () => {

            const filtre = input.value.toLowerCase().trim();

            items.forEach((item) => {
                const texte = item.textContent.toLowerCase();

                item.style.display = texte.includes(filtre) ? "" : "none";
            });
        });
    }

    // --------------------------------
    // 2. LECTEUR AUDIO ANDROID
    // --------------------------------

    // Si la page est ouverte dans un navigateur normal,
    // on laisse les lecteurs HTML fonctionner normalement.
    if (!window.AndroidPlayback) {
        return;
    }

    const audios = Array.from(document.querySelectorAll("#liste audio"));

    const artist = (
        document.querySelector("#titre")?.textContent ||
        document.title ||
        "Récitation du Coran"
    ).trim();

    // On récupère les informations des 114 sourates.
    const playlist = audios.map((audio, index) => {

        const li = audio.closest("li");

        const title = (
            li?.querySelector("legend")?.textContent ||
            `Sourate ${index + 1}`
        ).trim();

        return {
            url: audio.currentSrc || audio.src,
            title: title,
            artist: artist
        };
    });

    // On remplace chaque lecteur HTML par un bouton Android.
    audios.forEach((audio, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "native-audio-button";
        button.textContent = "▶ Écouter";

        const wrapper = document.createElement("div");
        wrapper.className = "native-audio-control";

        wrapper.appendChild(button);

        audio.replaceWith(wrapper);

        button.addEventListener("click", () => {

            const sameTrack =
                window.__nativeCurrentIndex === index &&
                window.__nativeCurrentArtist === artist;

            if (sameTrack) {
                window.AndroidPlayback.togglePlayback();
            } else {
                window.AndroidPlayback.playPlaylist(
                    JSON.stringify(playlist),
                    index
                );
            }
        });
    });

    // --------------------------------
    // 3. SYNCHRONISATION DES BOUTONS
    // --------------------------------

    window.updateNativePlayback = function (
        isPlaying,
        index,
        currentArtist
    ) {

        window.__nativeCurrentIndex = index;
        window.__nativeCurrentArtist = currentArtist;

        const buttons = document.querySelectorAll(
            ".native-audio-button"
        );

        buttons.forEach((button, buttonIndex) => {

            const isCurrentTrack =
                buttonIndex === index &&
                artist === currentArtist;

            if (isCurrentTrack && isPlaying) {
                button.textContent = "⏸ Pause";
            } else {
                button.textContent = "▶ Écouter";
            }
        });
    };

});
