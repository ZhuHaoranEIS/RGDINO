const noiseControl = document.querySelector('#noise-control');
const caption = document.querySelector('#noise-caption');
const scoreRows = document.querySelectorAll('#scores tbody tr');

function showScores(level) {
  const scoreKey = level === '0' ? 'clean' : `noise${level}`;
  for (const row of scoreRows) {
    const [baseline, rgdino] = row.dataset[scoreKey].split(' ');
    row.cells[1].textContent = baseline;
    row.cells[2].textContent = rgdino;
    row.cells[3].textContent = `+${(Number(rgdino) - Number(baseline)).toFixed(2)}`;
  }
  const label = level === '0' ? 'Clean training annotations' : `${level}% mixed label noise`;
  caption.textContent = `${label} · Pr@0.5 (%) · Paper Table IV`;
}

noiseControl.addEventListener('change', (event) => showScores(event.target.value));
showScores(noiseControl.querySelector('input:checked').value);
noiseControl.hidden = false;

const copyButton = document.querySelector('#copy-citation');
const copyStatus = document.querySelector('#copy-status');
const citation = document.querySelector('#bibtex');

if (navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent);
      copyButton.textContent = 'Copied';
      copyStatus.textContent = 'BibTeX copied.';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(citation);
      copyStatus.textContent = 'BibTeX selected. Use your device’s copy command.';
    }
  });
}
