/** Défile vers une section ; accepte « contact » comme « #contact ». */
export function useScrollTo() {
  return (target: string) => {
    const id = target.replace(/^#/, '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
}
