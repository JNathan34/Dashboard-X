// Only query Gemini after a user requests the list. Never store the key in a URL.
export async function listModels(key) {
  const models = {};
  const signal = AbortSignal.timeout(15000);
  let token;
  const visited = new Set();
  do {
    const params = new URLSearchParams({pageSize:'100', ...(token && {pageToken:token})});
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models?' + params, {
      headers: {'x-goog-api-key':key}, signal, cache:'no-store'
    });
    if (!response.ok) throw Error('Could not load models. Check your API key and try again.');
    const result = await response.json();
    for (const model of result.models || []) {
      const id = model.name?.replace(/^models\//,'');
      if (!/^gemini-[\w.-]+$/.test(id) || !model.supportedGenerationMethods?.includes('generateContent')
        || /-tts|-image|-live|robotics|computer-use|embedding/.test(id)) continue;
      models[id] = String(model.displayName || id);
    }
    visited.add(token);
    token = result.nextPageToken;
  } while (token && !visited.has(token));
  if (!Object.keys(models).length) throw Error('No text models were returned for this key.');
  return models;
}

export function setupModels(runtime) {
  const select = document.getElementById('default-ai-model');
  const reload = document.getElementById('refresh-ai-models');
  const status = document.getElementById('ai-model-status');
  const fill = () => {
    select.replaceChildren(...Object.entries(runtime.CONFIG.AI_MODELS).map(([id,name])=>new Option(name,id)));
    select.value = runtime.currentSettings.aiModel;
  };
  fill();
  select.onchange = () => runtime.updateSetting('aiModel',select.value);
  reload.onclick = async () => {
    const key = runtime.openaiApiKeyInput.value.trim();
    if (!key) {
      status.textContent = 'Enter your Gemini API key first.';
      runtime.openaiApiKeyInput.focus();
      return;
    }
    reload.disabled = true;
    status.textContent = 'Checking available models…';
    try {
      const models = await listModels(key);
      if (key !== runtime.openaiApiKeyInput.value.trim()) {
        status.textContent = 'Key changed. Refresh to check again.';
        return;
      }
      // Keep saved choices until the user explicitly chooses a new default.
      const current = runtime.currentSettings.aiModel;
      const ids = Object.keys(models);
      runtime.CONFIG.AI_MODELS = {...models};
      if (!models[current]) runtime.CONFIG.AI_MODELS[current] = current + ' (unavailable)';
      for (const el of runtime.OneButtonEditor.getWidgetsByType('ai')) {
        const model = runtime.OneButtonEditor.getWidgetSettings(el.dataset.id,'ai').model;
        if (model && !models[model] && /^gemini-[\w.-]+$/.test(model)) runtime.CONFIG.AI_MODELS[model] = model + ' (unavailable)';
        runtime.OneButtonEditor.applyWidgetSettings(el);
      }
      fill();
      status.textContent = models[current] ? ids.length+' models available.' : 'Choose a new model. Your saved default is unavailable.';
    } catch (err) {
      status.textContent = err.name === 'TimeoutError' ? 'Model search timed out. Try again.' : 'Could not load models. Check your key and connection.';
    } finally { reload.disabled = false; }
  };
}
