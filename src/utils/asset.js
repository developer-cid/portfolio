// Resolve public assets relative to the GitHub Pages deployment path.
export function asset(path) {
    return import.meta.env.BASE_URL + path;
}
