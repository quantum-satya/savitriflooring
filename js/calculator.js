document.addEventListener('DOMContentLoaded', () => {
  // Preset dimensions (Length ft x Width ft)
  const presets = {
    badminton_standard: { length: 44, width: 20, name: 'BWF Badminton (Standard Playing Area)' },
    badminton_arena: { length: 50, width: 24, name: 'BWF Badminton (Arena with Runoff)' },
    badminton_intl: { length: 54, width: 28, name: 'BWF Badminton (International Tournament)' },
    basketball_fiba: { length: 105, width: 62.3, name: 'FIBA Basketball Arena (Official + Runoff)' },
    basketball_hs: { length: 84, width: 50, name: 'High School / College Basketball Court' },
    squash_wsf: { length: 32, width: 21, name: 'WSF International Squash Court' },
    custom: { length: 60, width: 40, name: 'Custom Arena Dimensions' }
  };

  // DOM Elements
  const presetSelect = document.getElementById('preset-select');
  const customDimensionsGroup = document.getElementById('custom-dimensions-group');
  const lengthInput = document.getElementById('length-input');
  const widthInput = document.getElementById('width-input');
  const speciesSelect = document.getElementById('species-select');
  const thicknessSelect = document.getElementById('thickness-select');
  const systemSelect = document.getElementById('system-select');
  const wastageSlider = document.getElementById('wastage-slider');
  const wastageVal = document.getElementById('wastage-val');

  // Output Elements
  const outNetSqft = document.getElementById('out-net-sqft');
  const outGrossSqft = document.getElementById('out-gross-sqft');
  const outSqMeters = document.getElementById('out-sq-meters');
  const outCft = document.getElementById('out-cft');
  const outRft = document.getElementById('out-rft');
  const outRunners = document.getElementById('out-runners');
  const outPads = document.getElementById('out-pads');
  const outSkirting = document.getElementById('out-skirting');
  const btnExport = document.getElementById('btn-export-boq');

  function updateCalculator() {
    const presetKey = presetSelect.value;
    let length = 0;
    let width = 0;

    if (presetKey === 'custom') {
      customDimensionsGroup.style.display = 'grid';
      length = parseFloat(lengthInput.value) || 0;
      width = parseFloat(widthInput.value) || 0;
    } else {
      customDimensionsGroup.style.display = 'none';
      const preset = presets[presetKey];
      if (preset) {
        length = preset.length;
        width = preset.width;
        lengthInput.value = length;
        widthInput.value = width;
      }
    }

    const thicknessMm = parseFloat(thicknessSelect.value) || 21;
    const wastagePct = parseFloat(wastageSlider.value) || 10;
    wastageVal.textContent = wastagePct + '%';

    const isDoubleRunner = systemSelect.value === 'double';

    // Calculations
    const netAreaSqFt = length * width;
    const grossAreaSqFt = Math.ceil(netAreaSqFt * (1 + wastagePct / 100));
    const netAreaSqM = (netAreaSqFt * 0.092903).toFixed(1);
    const grossAreaSqM = (grossAreaSqFt * 0.092903).toFixed(1);

    // Board width in feet (~2.25 inches = 0.1875 ft)
    const boardWidthFt = 57.15 / 304.8;
    const totalRunningFeet = Math.ceil(grossAreaSqFt / boardWidthFt);

    // CFT Calculation = Gross Area * (Thickness in inches / 12)
    const thicknessInches = thicknessMm / 25.4;
    const timberCft = Number((grossAreaSqFt * (thicknessInches / 12)).toFixed(2));

    // Subfloor Runners (Pine battens @ ~1.31 ft centers)
    const runnerRft = Math.ceil((grossAreaSqFt / 1.312) * (isDoubleRunner ? 2.1 : 1.1));

    // EPDM Shock Pads (approx 1 pad per running foot of lower runner)
    const shockPads = Math.ceil(runnerRft * (isDoubleRunner ? 1.0 : 0.8));

    // Skirting perimeter
    const perimeterFt = 2 * (length + width);
    const perimeterM = Math.ceil(perimeterFt * 0.3048);

    // Render Outputs
    outNetSqft.textContent = netAreaSqFt.toLocaleString() + ' SQFT (' + netAreaSqM + ' m²)';
    outGrossSqft.textContent = grossAreaSqFt.toLocaleString() + ' SQFT (' + grossAreaSqM + ' m²)';
    outSqMeters.textContent = grossAreaSqM + ' m²';
    outCft.textContent = timberCft.toLocaleString() + ' CFT';
    outRft.textContent = totalRunningFeet.toLocaleString() + ' RFT';
    outRunners.textContent = runnerRft.toLocaleString() + ' RFT';
    outPads.textContent = shockPads.toLocaleString() + ' Units';
    outSkirting.textContent = perimeterM.toLocaleString() + ' RMT (' + perimeterFt.toLocaleString() + ' RFT)';
  }

  // Event Listeners
  if (presetSelect) {
    presetSelect.addEventListener('change', updateCalculator);
    lengthInput.addEventListener('input', updateCalculator);
    widthInput.addEventListener('input', updateCalculator);
    speciesSelect.addEventListener('change', updateCalculator);
    thicknessSelect.addEventListener('change', updateCalculator);
    systemSelect.addEventListener('change', updateCalculator);
    wastageSlider.addEventListener('input', updateCalculator);

    // Initial calculation run
    updateCalculator();
  }

  // BOQ Export / Redirect to Contact Form
  if (btnExport) {
    btnExport.addEventListener('click', () => {
      const sportName = presetSelect.options[presetSelect.selectedIndex].text;
      const speciesName = speciesSelect.options[speciesSelect.selectedIndex].text;
      const grossSqFt = outGrossSqft.textContent;
      const cftVal = outCft.textContent;

      const params = new URLSearchParams({
        sport: sportName,
        species: speciesName,
        sqft: grossSqFt,
        cft: cftVal
      });

      window.location.href = `contact.html?${params.toString()}`;
    });
  }
});
