export async function setupDiagrams(blocks: HTMLPreElement[], sourceLabel: string, scrollLabel: string) {
  const { default: mermaid } = await import('mermaid');
  await document.fonts.ready;
  const diagrams = blocks.map((pre) => {
    const figure = document.createElement('figure');
    figure.className = 'diagram';
    const stage = document.createElement('div');
    stage.className = 'diagram-stage';
    stage.hidden = true;
    const hint = document.createElement('p');
    hint.className = 'diagram-scroll-hint';
    hint.textContent = scrollLabel;
    hint.setAttribute('aria-hidden', 'true');
    const details = document.createElement('details');
    details.open = true;
    const summary = document.createElement('summary');
    summary.textContent = sourceLabel;
    pre.before(figure);
    details.append(summary, pre);
    figure.append(stage, hint, details);
    function syncOverflow() {
      if (!stage.hidden && stage.scrollWidth > stage.clientWidth) {
        stage.tabIndex = 0;
        stage.setAttribute('role', 'region');
        stage.setAttribute('aria-label', scrollLabel);
      } else {
        stage.removeAttribute('tabindex');
        stage.removeAttribute('role');
        stage.removeAttribute('aria-label');
      }
    }
    new ResizeObserver(syncOverflow).observe(stage);
    stage.addEventListener('diagram-layout', syncOverflow);
    return { stage, details, code: pre.textContent ?? '' };
  });

  let pending = false;
  let version = 0;
  async function draw() {
    if (pending) return;
    pending = true;
    const dark = document.documentElement.dataset.theme === 'dark';
    try {
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        suppressErrorRendering: true,
        theme: 'base',
        htmlLabels: false,
        flowchart: { useMaxWidth: false, nodeSpacing: 20, rankSpacing: 25, padding: 10 },
        themeVariables: {
          darkMode: dark,
          fontFamily: 'Instrument Sans Variable, sans-serif',
          fontSize: '16px',
          primaryColor: dark ? '#302849' : '#ece7fc',
          primaryBorderColor: dark ? '#ab97df' : '#765bb7',
          primaryTextColor: dark ? '#f2edf9' : '#241b36',
          lineColor: dark ? '#b5a5cf' : '#6c5f7d',
          edgeLabelBackground: dark ? '#222030' : '#f7f7fa',
          background: dark ? '#222030' : '#f7f7fa',
        },
      });
      for (const [index, diagram] of diagrams.entries()) {
        try {
          const { svg } = await mermaid.render(`article-diagram-${version}-${index}`, diagram.code);
          const x = diagram.stage.scrollLeft;
          diagram.stage.innerHTML = svg;
          const image = diagram.stage.querySelector('svg');
          if (image) {
            const { width, height } = image.viewBox.baseVal;
            if (width && height) {
              image.removeAttribute('style');
              image.setAttribute('width', String(Math.ceil(width)));
              image.setAttribute('height', String(Math.ceil(height)));
            }
          }
          if (diagram.stage.hidden) diagram.details.open = false;
          diagram.stage.hidden = false;
          diagram.stage.scrollLeft = x;
          // Theme redraws can change intrinsic width without resizing the viewport.
          diagram.stage.dispatchEvent(new Event('diagram-layout'));
        } catch {
          diagram.stage.hidden = true;
          diagram.details.open = true;
        }
      }
    } finally {
      version++;
      pending = false;
      if (dark !== (document.documentElement.dataset.theme === 'dark')) void draw();
    }
  }

  new MutationObserver(() => void draw()).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  await draw();
}
