/**
 * Astro génère des fichiers .html ; les URLs publiques, elles, sont sans extension.
 * Cette fonction ramène un chemin de build vers son URL publique, pour que les
 * balises canoniques et la navigation pointent sur la bonne adresse.
 */
export function cheminPublic(pathname: string): string {
  const sansExtension = pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
  return sansExtension === '/' ? '/' : sansExtension.replace(/\/$/, '');
}
