// Files in public/images. BASE_URL keeps them working when the site runs in a sub-folder.
export const img = (name) => `${import.meta.env.BASE_URL}images/${name}`;
export const imgs = (...names) => names.map(img).join(' ');
