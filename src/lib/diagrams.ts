export async function setupDiagrams(blocks: HTMLPreElement[], sourceLabel: string) {
  const { default: mermaid } = await import('mermaid');
  await document.fonts.ready;
  const diagrams = blocks.map((pre) => {
    const figure = document.createElement('figure');
    figure.className = 'diagram';
    const stage = document.createElement('div');
    stage.className = 'diagram-stage';
    stage.hidden = true;
    const details = document.createElement('details');
    details.open = true;
    const summary = document.createElement('summary');
    summary.textContent = sourceLabel;
    pre.before(figure);
    details.append(summary, pre);
    figure.append(stage, details);
    return { stage, details, code: pre.textContent ?? '' };
  });

  let pending = false;
  let version = 0;
  async function draw() {
    if (pending) return;
    pending = true;
    const dark = document.documentElement.dataset.theme === 'dark';
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      suppressErrorRendering: true,
      theme: 'base',
      flowchart: { htmlLabels: false, useMaxWidth: true },
      themeVariables: {
        darkMode: dark,
        fontFamily: 'Instrument Sans Variable, sans-serif',
        primaryColor: dark ? '#38323b' : '#f6ece7',
        primaryBorderColor: dark ? '#a08a99' : '#b38476',
        primaryTextColor: dark ? '#f5edf2' : '#332521',
        lineColor: dark ? '#c6a7b5' : '#785a55',
        edgeLabelBackground: dark ? '#252229' : '#f9f6f3',
        background: dark ? '#252229' : '#f9f6f3',
      },
    });
    for (const [index, diagram] of diagrams.entries()) {
      try {
        const { svg, bindFunctions } = await mermaid.render(`article-diagram-${version}-${index}`, diagram.code);
        diagram.stage.innerHTML = svg;
        bindFunctions?.(diagram.stage);
        if (diagram.stage.hidden) diagram.details.open = false;
        diagram.stage.hidden = false;
      } catch {
        diagram.stage.hidden = true;
        diagram.details.open = true;
      }
    }
    version++;
    pending = false;
    if (dark !== (document.documentElement.dataset.theme === 'dark')) void draw();
  }

  const observer = new MutationObserver(() => void draw());
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  await draw();
}
