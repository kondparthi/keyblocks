import type from '../styles/type.css?inline';
import shared from '../styles/shared.css?inline';

// Page CSS is mounted with its page, so class names used by two pages never clash.
// "standalone" pages already carry their own copy of the shared rules.
export default function PageStyles({ css, standalone = false }) {
  return <style dangerouslySetInnerHTML={{ __html: type + (standalone ? css : css + shared) }} />;
}
