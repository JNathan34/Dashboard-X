import {addMessageActions,clearDrafts,finishDraft,getAttachment,starters,syncComposer} from './chat.js';
import { readGeminiReply } from './gemini.js';
import { marked } from 'marked';

export function createFeature(runtime) {
const methods = {
    clearChatDrafts:clearDrafts,
    getChatImage:getAttachment,
    renderAiMarkdown(content,{partial=false}={}) {
      let source=String(content||'');
      if ((source.match(/```/g)||[]).length%2===1) source+='\n```';
      const html=marked.parse(source,{gfm:true,breaks:true});
      const fragment=runtime.DOMPurify.sanitize(html,{
        RETURN_DOM_FRAGMENT:true,
        ALLOWED_TAGS:['p','br','em','strong','b','i','s','del','blockquote','pre','code','span','ul','ol','li','hr',
          'h1','h2','h3','h4','h5','h6','table','thead','tbody','tfoot','tr','th','td','details','summary','kbd','mark','sub','sup',
          ...partial?[]:['a','img']],
        ALLOWED_ATTR:['href','src','class','title','alt','align','start','colspan','rowspan'],
        ALLOW_DATA_ATTR:false,ALLOW_ARIA_ATTR:false
      });
      // No dashboard classes, actions or network requests from model-supplied markup.
      for (const el of fragment.querySelectorAll('[class]')) {
        if (!el.matches('code')||!/^language-[\w.+#-]+$/.test(el.className)) el.removeAttribute('class');
      }
      for (const link of fragment.querySelectorAll('a')) {
        if (!/^https?:\/\//i.test(link.getAttribute('href')||'')) link.replaceWith(...link.childNodes);
      }
      for (const image of fragment.querySelectorAll('img')) {
        const src=image.getAttribute('src')||'';
        if (/^\.\/assets\/[\w-]+\.(?:webp|png|svg)$/.test(src)) continue;
        let url;
        try {url=new URL(src);} catch { /* Untrusted relative URL */ }
        if (url?.protocol!=='https:'||url.username||url.password) {
          image.replaceWith(image.alt||'');
          continue;
        }
        const link=document.createElement('a');
        link.textContent=(image.alt||'View image')+' · '+url.hostname;
        link.href=url.href;
        image.replaceWith(link);
      }
      return fragment;
    },
    renderAiWidgetHistory(widgetEl,pending=null) {
      const widgetId=widgetEl?.dataset.id;
      const messages=widgetEl?.querySelector('.one-button-ai-messages');
      if (!widgetId||!messages) return;
      const {state,conversation}=this.getAiActiveConversation(widgetId);
      const {field}=syncComposer(widgetEl,this,runtime,conversation);
      this.setAiHistoryOpen(widgetEl,widgetEl.dataset.aiHistoryOpen==='true',state);
      const entries=pending||conversation.messages;
      const rows=document.createDocumentFragment();
      if (!entries.length) {
        const empty=document.createElement('div');
        empty.className='one-button-ai-empty';
        empty.innerHTML=`<span class="one-button-ai-empty-icon"><i class="uil uil-robot" aria-hidden="true"></i></span>
          <strong>How can I help?</strong><span>Start with a question or attach a screenshot.</span>`;
        starters(widgetEl,runtime,empty);
        rows.append(empty);
      }
      for (const [i,message] of entries.entries()) {
        const row=document.createElement('article');
        const isUser=message.role==='user';
        row.className='one-button-ai-msg '+(isUser?'is-user':'is-assistant');
        row.setAttribute('aria-label',isUser?'You':'Assistant');
        const bubble=document.createElement('div');
        bubble.className='one-button-ai-msg-bubble';
        if (isUser) bubble.textContent=message.content;
        else {
          bubble.append(this.renderAiMarkdown(message.content));
          this.enhanceAiRenderedMessage(bubble);
        }
        row.append(bubble);
        if (!pending) addMessageActions(this,widgetEl,row,conversation,i);
        rows.append(row);
      }
      const keepPosition=messages.dataset.chat===conversation.id && messages.dataset.updated===conversation.updatedAt
        && !pending && !runtime.isScrollNearBottom(messages,28);
      const top=messages.scrollTop;
      messages.dataset.chat=conversation.id;
      messages.dataset.updated=conversation.updatedAt;
      messages.replaceChildren(rows);
      messages.scrollTop=keepPosition?top:messages.scrollHeight;
      if (document.activeElement===field) this.fitAiInputHeight(widgetEl);
    },
    enhanceAiRenderedMessage(containerEl) {
      if (!(containerEl instanceof HTMLElement)) return;

      containerEl.querySelectorAll('a').forEach((link) => {
        if (!(link instanceof HTMLAnchorElement)) return;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      });

      // Normalize code blocks: wrap plain <pre><code>... into the widget code block container
      containerEl.querySelectorAll('pre').forEach((preEl) => {
        if (!(preEl instanceof HTMLElement)) return;
        if (preEl.closest('.one-button-ai-code-block')) return;
        const codeEl = preEl.querySelector('code');
        if (!(codeEl instanceof HTMLElement)) return;

        const classMatch = String(codeEl.className || '').match(/language-([^\s]+)/);
        const language = String(classMatch?.[1] || '').trim().toLowerCase() || 'plaintext';

        const wrapper = document.createElement('div');
        wrapper.className = 'one-button-ai-code-block';

        const meta = document.createElement('div');
        meta.className = 'one-button-ai-code-meta';
        const label = document.createElement('span');
        label.textContent = language;
        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'one-button-ai-copy-code-btn';
        copyBtn.textContent = 'Copy';
        meta.appendChild(label);
        meta.appendChild(copyBtn);

        wrapper.appendChild(meta);
        preEl.parentNode?.insertBefore(wrapper, preEl);
        wrapper.appendChild(preEl);
      });

      containerEl.querySelectorAll('pre code').forEach(async codeEl => {
        try {
          const {default:hljs}=await import('highlight.js/lib/common');
          if (!codeEl.isConnected) return;
          if (codeEl.textContent.length<50000) hljs.highlightElement(codeEl);
        } catch { /* Plain code remains readable. */ }

        // Keep code copyable as plain text while making any complete web URLs
        // inside syntax-highlighted spans directly clickable.
        const textNodes = [];
        const walker = document.createTreeWalker(codeEl, NodeFilter.SHOW_TEXT);
        let currentNode = walker.nextNode();
        while (currentNode) {
          if (!currentNode.parentElement?.closest('a')) textNodes.push(currentNode);
          currentNode = walker.nextNode();
        }
        textNodes.forEach((textNode) => {
          const source = String(textNode.nodeValue || '');
          const urlPattern = /https?:\/\/[^\s<>"'`\])]+/gi;
          if (!urlPattern.test(source)) return;
          urlPattern.lastIndex = 0;
          const fragment = document.createDocumentFragment();
          let cursor = 0;
          let match;
          while ((match = urlPattern.exec(source)) !== null) {
            if (match.index > cursor) fragment.append(document.createTextNode(source.slice(cursor, match.index)));
            const link = document.createElement('a');
            link.className = 'one-button-ai-code-link';
            link.href = match[0];
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = match[0];
            fragment.append(link);
            cursor = match.index + match[0].length;
          }
          if (cursor < source.length) fragment.append(document.createTextNode(source.slice(cursor)));
          textNode.parentNode?.replaceChild(fragment, textNode);
        });
      });

      containerEl.querySelectorAll('table').forEach((tableEl) => {
        if (!(tableEl instanceof HTMLTableElement) || tableEl.closest('.one-button-ai-table-block')) return;
        const wrapper = document.createElement('div');
        wrapper.className = 'one-button-ai-table-block';
        const toolbar = document.createElement('div');
        toolbar.className = 'one-button-ai-table-toolbar';
        const label = document.createElement('span');
        label.textContent = 'Table';
        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'one-button-ai-copy-table-btn';
        copyBtn.textContent = 'Copy';
        copyBtn.setAttribute('aria-label', 'Copy table');
        toolbar.append(label, copyBtn);
        tableEl.parentNode?.insertBefore(wrapper, tableEl);
        wrapper.append(toolbar, tableEl);
      });

      containerEl.querySelectorAll('img').forEach((imageEl) => {
        if (!(imageEl instanceof HTMLImageElement) || imageEl.closest('.one-button-ai-image-block')) return;
        imageEl.loading = 'lazy';
        imageEl.decoding = 'async';
        const wrapper = document.createElement('figure');
        wrapper.className = 'one-button-ai-image-block';
        const toolbar = document.createElement('div');
        toolbar.className = 'one-button-ai-image-toolbar';
        toolbar.innerHTML = `
          <button type="button" class="one-button-ai-image-download" aria-label="Download image" title="Download image"><i class="uil uil-download-alt" aria-hidden="true"></i><span>Download</span></button>
          <button type="button" class="one-button-ai-image-fullscreen" aria-label="View image full screen" title="Full screen"><i class="uil uil-expand-arrows-alt" aria-hidden="true"></i><span>Full screen</span></button>
        `;
        imageEl.parentNode?.insertBefore(wrapper, imageEl);
        wrapper.append(imageEl, toolbar);
      });

      containerEl.querySelectorAll('.one-button-ai-copy-code-btn').forEach((copyBtn) => {
        if (!(copyBtn instanceof HTMLButtonElement) || copyBtn.dataset.bound === 'true') return;
        copyBtn.dataset.bound = 'true';
        copyBtn.addEventListener('click', async () => {
          const codeEl = copyBtn.closest('.one-button-ai-code-block')?.querySelector('pre code');
          const codeText = String(codeEl?.textContent || '').trim();
          if (!codeText) return;
          try {
            await navigator.clipboard.writeText(codeText);
            const originalText = copyBtn.textContent || 'Copy';
            copyBtn.textContent = 'Copied';
            setTimeout(() => {
              copyBtn.textContent = originalText;
            }, 1200);
          } catch (error) {
            copyBtn.textContent = 'Could not copy';
            setTimeout(()=>copyBtn.textContent='Copy',1600);
          }
        });
      });

      containerEl.querySelectorAll('.one-button-ai-copy-table-btn').forEach((copyBtn) => {
        if (!(copyBtn instanceof HTMLButtonElement) || copyBtn.dataset.bound === 'true') return;
        copyBtn.dataset.bound = 'true';
        copyBtn.addEventListener('click', async (event) => {
          event.preventDefault();
          event.stopPropagation();
          const tableEl = copyBtn.closest('.one-button-ai-table-block')?.querySelector('table');
          if (!(tableEl instanceof HTMLTableElement)) return;
          const tableText = Array.from(tableEl.rows).map((row) =>
            Array.from(row.cells).map((cell) => String(cell.textContent || '').trim().replace(/\s+/g, ' ')).join('\t')
          ).join('\n');
          if (!tableText) return;
          try {
            await navigator.clipboard.writeText(tableText);
            copyBtn.textContent = 'Copied';
            setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1200);
          } catch (error) {
            copyBtn.textContent = 'Could not copy';
            setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1400);
          }
        });
      });

      containerEl.querySelectorAll('.one-button-ai-image-download').forEach((downloadBtn) => {
        if (!(downloadBtn instanceof HTMLButtonElement) || downloadBtn.dataset.bound === 'true') return;
        downloadBtn.dataset.bound = 'true';
        downloadBtn.addEventListener('click', async (event) => {
          event.preventDefault();
          event.stopPropagation();
          const imageEl = downloadBtn.closest('.one-button-ai-image-block')?.querySelector('img');
          const source = imageEl instanceof HTMLImageElement ? String(imageEl.currentSrc || imageEl.src || '') : '';
          if (!source) return;
          let filename = 'ai-image.jpg';
          try {
            const pathname = new URL(source, location.href).pathname;
            const candidate = decodeURIComponent(pathname.split('/').filter(Boolean).pop() || '');
            if (candidate && /\.[a-z0-9]{2,5}$/i.test(candidate)) filename = candidate;
          } catch (error) {
            // Keep the safe default filename.
          }
          try {
            const response = await fetch(source);
            if (!response.ok) throw new Error('Image download failed');
            const blobUrl = URL.createObjectURL(await response.blob());
            const anchor = document.createElement('a');
            anchor.href = blobUrl;
            anchor.download = filename;
            anchor.click();
            setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
          } catch (error) {
            const anchor = document.createElement('a');
            anchor.href = source;
            anchor.download = filename;
            anchor.target = '_blank';
            anchor.rel = 'noopener noreferrer';
            anchor.click();
          }
        });
      });

      containerEl.querySelectorAll('.one-button-ai-image-fullscreen').forEach((fullscreenBtn) => {
        if (!(fullscreenBtn instanceof HTMLButtonElement) || fullscreenBtn.dataset.bound === 'true') return;
        fullscreenBtn.dataset.bound = 'true';
        fullscreenBtn.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          const wrapper = fullscreenBtn.closest('.one-button-ai-image-block');
          if (!(wrapper instanceof HTMLElement)) return;
          const imageEl = wrapper.querySelector('img');
          const source = imageEl instanceof HTMLImageElement ? String(imageEl.currentSrc || imageEl.src || '') : '';
          if (!source) return;

          document.querySelector('.one-button-ai-image-lightbox')?.remove();
          const lightbox = document.createElement('dialog');
          lightbox.className = 'one-button-ai-image-lightbox';
          lightbox.setAttribute('role', 'dialog');
          lightbox.setAttribute('aria-modal', 'true');
          lightbox.setAttribute('aria-label', 'Image preview');
          lightbox.innerHTML = `
            <div class="one-button-ai-image-lightbox-actions">
              <button type="button" class="one-button-ai-lightbox-download" aria-label="Download image"><i class="uil uil-download-alt" aria-hidden="true"></i><span>Download</span></button>
              <button type="button" class="one-button-ai-lightbox-zoom-out" aria-label="Zoom out" title="Zoom out"><i class="uil uil-minus" aria-hidden="true"></i></button>
              <button type="button" class="one-button-ai-lightbox-zoom-reset" aria-label="Reset zoom" title="Reset zoom"><span>100%</span></button>
              <button type="button" class="one-button-ai-lightbox-zoom-in" aria-label="Zoom in" title="Zoom in"><i class="uil uil-plus" aria-hidden="true"></i></button>
              <button type="button" class="one-button-ai-lightbox-close" aria-label="Close image preview"><i class="uil uil-times" aria-hidden="true"></i><span>Close</span></button>
            </div>
            <div class="one-button-ai-image-lightbox-viewport"><img alt="${this.escapeAiHtml(imageEl.alt || 'AI response image')}"></div>
          `;
          const previewImage = lightbox.querySelector('img');
          if (previewImage instanceof HTMLImageElement) previewImage.src = source;
          const viewport = lightbox.querySelector('.one-button-ai-image-lightbox-viewport');
          const zoomLabel = lightbox.querySelector('.one-button-ai-lightbox-zoom-reset span');
          let zoom = 1;
          let panX = 0;
          let panY = 0;
          let dragStart = null;
          const applyImageTransform = () => {
            if (!(previewImage instanceof HTMLImageElement)) return;
            previewImage.style.transform = `translate(${panX}px, ${panY}px) scale(${zoom})`;
            previewImage.classList.toggle('is-zoomed', zoom > 1);
            if (zoomLabel instanceof HTMLElement) zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
          };
          const setZoom = (nextZoom) => {
            zoom = Math.max(1, Math.min(6, Number(nextZoom) || 1));
            if (zoom === 1) {
              panX = 0;
              panY = 0;
            }
            applyImageTransform();
          };
          lightbox.querySelector('.one-button-ai-lightbox-zoom-in')?.addEventListener('click', () => setZoom(zoom + 0.5));
          lightbox.querySelector('.one-button-ai-lightbox-zoom-out')?.addEventListener('click', () => setZoom(zoom - 0.5));
          lightbox.querySelector('.one-button-ai-lightbox-zoom-reset')?.addEventListener('click', () => setZoom(1));
          viewport?.addEventListener('wheel', (wheelEvent) => {
            wheelEvent.preventDefault();
            setZoom(zoom + (wheelEvent.deltaY < 0 ? 0.25 : -0.25));
          }, { passive: false });
          previewImage?.addEventListener('dblclick', () => setZoom(zoom > 1 ? 1 : 2));
          previewImage?.addEventListener('pointerdown', (pointerEvent) => {
            if (zoom <= 1 || !(previewImage instanceof HTMLImageElement)) return;
            dragStart = { x: pointerEvent.clientX, y: pointerEvent.clientY, panX, panY };
            previewImage.setPointerCapture?.(pointerEvent.pointerId);
            previewImage.classList.add('is-panning');
            pointerEvent.preventDefault();
          });
          previewImage?.addEventListener('pointermove', (pointerEvent) => {
            if (!dragStart) return;
            panX = dragStart.panX + (pointerEvent.clientX - dragStart.x);
            panY = dragStart.panY + (pointerEvent.clientY - dragStart.y);
            applyImageTransform();
          });
          const endImagePan = () => {
            dragStart = null;
            previewImage?.classList.remove('is-panning');
          };
          previewImage?.addEventListener('pointerup', endImagePan);
          previewImage?.addEventListener('pointercancel', endImagePan);
          const closeLightbox=()=>lightbox.close();
          lightbox.onclose=()=>{
            lightbox.remove();
            document.body.classList.remove('ai-image-lightbox-open');
            if (fullscreenBtn.isConnected) fullscreenBtn.focus({preventScroll:true});
          };
          lightbox.querySelector('.one-button-ai-lightbox-close')?.addEventListener('click', closeLightbox);
          lightbox.querySelector('.one-button-ai-lightbox-download')?.addEventListener('click', () => {
            const originalDownload = wrapper.querySelector('.one-button-ai-image-download');
            if (originalDownload instanceof HTMLButtonElement) originalDownload.click();
          });
          lightbox.addEventListener('click', (lightboxEvent) => {
            if (lightboxEvent.target === lightbox || lightboxEvent.target === viewport) closeLightbox();
          });
          document.body.appendChild(lightbox);
          lightbox.showModal();
          document.body.classList.add('ai-image-lightbox-open');
          lightbox.querySelector('.one-button-ai-lightbox-close')?.focus();
        });
      });
    },
    async sendAiWidgetPrompt(widgetEl, prompt, {retry=false}={}) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId || !prompt) return;

      const apiKey = String(runtime.currentSettings.geminiApiKey || '').trim();
      const input = widgetEl.querySelector('.one-button-ai-input');
      const messages = widgetEl.querySelector('.one-button-ai-messages');
      const feedback = (text, setup = false) => {
        messages.querySelector('.ai-feedback')?.remove();
        const row = document.createElement('div');
        row.className = 'ai-feedback';
        row.setAttribute('role','status');
        row.textContent = text;
        if (setup) {
          const button = document.createElement('button');
          button.textContent = 'AI settings';
          button.onclick = async () => {
            if (widgetEl.classList.contains('fullscreen')) widgetEl.querySelector('.one-button-ai-fullscreen-btn').click();
            await runtime.openSettings();
            document.querySelector('[data-settings-target="settings-ai-section"]')?.click();
          };
          row.append(button);
        }
        messages.append(row);
        messages.scrollTop = messages.scrollHeight;
      };
      if (!apiKey) {
        if (!retry) input.value = prompt;
        feedback('Add your Gemini API key in settings first.',true);
        return;
      }
      if (this.aiRequests.has(widgetId)) return;
      const controller = new AbortController();
      let failure = '';
      let timedOut = false;
      const selectedModel = this.getAiSelectedModel(widgetId);
      const settings = this.getWidgetSettings(widgetId, 'ai');
      const typingSpeed = Math.max(8, Math.min(60, Number(settings.typingSpeed) || 16));
      const { conversation } = this.getAiActiveConversation(widgetId, { createIfMissing: true });
      if (!conversation) return;
      const conversationId = conversation.id;
      const attachment = retry?null:getAttachment(widgetEl);
      const turn = {role:'user',content:prompt,...(attachment?{hasImage:true}:{})};
      // Render pending turns in memory. A stopped or failed response never
      // replaces the previous reply or leaves a lone user message in Drive.
      const pending=retry?conversation.messages.slice(0,-1):[...conversation.messages,turn];
      if (!retry) {
        input.value='';
        this.fitAiInputHeight(widgetEl);
        widgetEl.querySelector('.chat-preview').hidden=true;
      }
      this.renderAiWidgetHistory(widgetEl,pending);

      const messagesEl = widgetEl.querySelector('.one-button-ai-messages');
      const sendBtn = widgetEl.querySelector('.one-button-ai-send');
      const inputEl = widgetEl.querySelector('.one-button-ai-input');
      const clearBtn = widgetEl.querySelector('.one-button-ai-clear-btn');
      const newBtn = widgetEl.querySelector('.one-button-ai-new-btn');
      const historyBtn = widgetEl.querySelector('.one-button-ai-history-btn');
      const modelSelectEl = widgetEl.querySelector('.one-button-ai-model-select');
      const attachBtn=widgetEl.querySelector('.chat-attach');
      attachBtn.disabled=true;
      this.aiRequests.set(widgetId, controller);
      let timeout;
      const keepAlive=()=>{
        clearTimeout(timeout);
        timeout=setTimeout(()=>{timedOut=true; controller.abort();},90000);
      };
      keepAlive();
      sendBtn.setAttribute('aria-label','Stop response');
      sendBtn.innerHTML = '<i class="uil uil-square"></i>';
      if (inputEl instanceof HTMLTextAreaElement) inputEl.disabled = true;
      if (clearBtn instanceof HTMLButtonElement) clearBtn.disabled = true;
      if (newBtn instanceof HTMLButtonElement) newBtn.disabled = true;
      if (historyBtn instanceof HTMLButtonElement) historyBtn.disabled = true;
      if (modelSelectEl instanceof HTMLSelectElement) modelSelectEl.disabled = true;
      widgetEl.classList.add('ai-widget-loading');
      const typingToken = `typing-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      this.aiTypingTokens[widgetId] = typingToken;

      let typingRow = null;
      let typingBubble = null;
      let autoFollowTyping = messagesEl instanceof HTMLElement && runtime.isScrollNearBottom(messagesEl, 24);
      const disableTypingAutoFollow = () => {
        autoFollowTyping = false;
      };
      if (messagesEl instanceof HTMLElement) {
        messagesEl.addEventListener('wheel', disableTypingAutoFollow, { passive: true });
        messagesEl.addEventListener('touchstart', disableTypingAutoFollow, { passive: true });
        messagesEl.addEventListener('pointerdown', disableTypingAutoFollow, { passive: true });
      }
      if (messagesEl instanceof HTMLElement) {
        typingRow = document.createElement('article');
        typingRow.className = 'one-button-ai-msg is-assistant is-typing';
        typingBubble = document.createElement('div');
        typingBubble.className = 'one-button-ai-msg-bubble';
        typingBubble.innerHTML = `<span class="one-button-ai-thinking"><span class="one-button-ai-thinking-label">AI is thinking</span><span class="one-button-ai-thinking-dots" aria-hidden="true"><span></span><span></span><span></span></span></span>`;
        typingRow.appendChild(typingBubble);
        messagesEl.appendChild(typingRow);
        if (autoFollowTyping) {
          messagesEl.scrollTop = messagesEl.scrollHeight;
        }
      }

      try {
        const conversationForApi = pending.slice(-19).map((entry) => ({
          role: entry.role === 'user' ? 'user' : 'model',
          parts: [{ text: entry.content }],
        }));
        if (attachment) conversationForApi.at(-1).parts.push({inlineData:attachment});

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(selectedModel)}:streamGenerateContent?alt=sse`,
          {
            method: 'POST',
            signal: controller.signal,
            headers: { 'Content-Type':'application/json', 'x-goog-api-key':apiKey },
            body: JSON.stringify({contents:conversationForApi}),
          }
        );
        if (!response.ok) {
          let errorText = `Request failed (${response.status})`;
          try {
            const errorJson = await response.json();
            if (errorJson?.error?.message) errorText = String(errorJson.error.message);
          } catch (error) {
            // ignore parsing error
          }
          if (response.status === 404) errorText = 'This model is unavailable. Check available models in AI settings.';
          if (response.status === 429) errorText = 'Gemini usage limit reached. Try again later.';
          throw new Error(errorText);
        }

        const reduced = runtime.currentSettings.reduceMotion || matchMedia('(prefers-reduced-motion: reduce)').matches;
        let lastPaint = -Infinity;
        const result = await readGeminiReply(response,controller.signal,partial=>{
          keepAlive();
          if (reduced || !typingBubble || !messagesEl || this.aiTypingTokens[widgetId]!==typingToken) return;
          // Limit Markdown work as a response grows, without delaying the
          // first words or animating a second copy after the network ends.
          const now = performance.now();
          if (now-lastPaint < Math.max(typingSpeed,Math.min(200,partial.length/100))) return;
          lastPaint = now;
          const top = messagesEl.scrollTop;
          typingBubble.replaceChildren(this.renderAiMarkdown(partial,{partial:true}));
          messagesEl.scrollTop = autoFollowTyping ? messagesEl.scrollHeight : top;
        });
        const assistantText=result.text;
        if (result.truncated) failure='Gemini reached its response limit. Ask it to continue.';
        clearTimeout(timeout);
        if (typingRow instanceof HTMLElement) typingRow.remove();

        if (this.aiTypingTokens[widgetId] !== typingToken) return;

        const latestState = this.getAiConversationState(widgetId);
        const targetConversation = latestState.conversations.find((item) => item.id === conversationId);
        if (targetConversation) {
          if (retry) {
            const prior=targetConversation.messages.at(-1);
            if (prior?.role!=='assistant') return;
            prior.versions=[...new Set([...(prior.versions || [prior.content]),assistantText])];
            prior.content=assistantText;
          } else {
            targetConversation.messages.push(turn,{role:'assistant',content:assistantText});
            finishDraft(widgetEl,conversationId);
          }
          targetConversation.updatedAt = new Date().toISOString();
          if (targetConversation.titleMode!=='custom') targetConversation.title = this.buildAiConversationPreview(targetConversation);
          this.saveAiConversationState(widgetId, latestState);
        }
      } catch (error) {
        if (this.aiTypingTokens[widgetId] !== typingToken) return;
        failure = timedOut ? 'The request timed out. Try again.' : controller.signal.aborted ? 'Response stopped.'
          : String(error.message || 'Could not reach Gemini.').replaceAll(apiKey, '[redacted]');
        if (!retry) {
          input.value = prompt;
          if (attachment) widgetEl.querySelector('.chat-preview').hidden=false;
        }
      } finally {
        clearTimeout(timeout);
        this.aiRequests.delete(widgetId);
        attachBtn.disabled=false;
        sendBtn.setAttribute('aria-label','Send message');
        sendBtn.innerHTML = '<i class="uil uil-message"></i>';
        if (this.aiTypingTokens[widgetId] === typingToken) {
          delete this.aiTypingTokens[widgetId];
        }
        if (sendBtn instanceof HTMLButtonElement) sendBtn.disabled = false;
        if (inputEl instanceof HTMLTextAreaElement) {
          inputEl.disabled = false;
          if (widgetEl.isConnected && document.activeElement === document.body) inputEl.focus({preventScroll:true});
        }
        if (clearBtn instanceof HTMLButtonElement) clearBtn.disabled = false;
        if (newBtn instanceof HTMLButtonElement) newBtn.disabled = false;
        if (historyBtn instanceof HTMLButtonElement) historyBtn.disabled = false;
        if (modelSelectEl instanceof HTMLSelectElement) modelSelectEl.disabled = false;
        widgetEl.classList.remove('ai-widget-loading');
        const preserveManualScroll = messagesEl instanceof HTMLElement && !autoFollowTyping;
        const preservedScrollTop = messagesEl instanceof HTMLElement ? messagesEl.scrollTop : 0;
        if (messagesEl instanceof HTMLElement) {
          messagesEl.removeEventListener('wheel', disableTypingAutoFollow);
          messagesEl.removeEventListener('touchstart', disableTypingAutoFollow);
          messagesEl.removeEventListener('pointerdown', disableTypingAutoFollow);
        }
        this.renderAiWidgetHistory(widgetEl);
        this.fitAiInputHeight(widgetEl);
        if (failure) feedback(failure,/model|key/i.test(failure));
        if (!failure && preserveManualScroll && messagesEl instanceof HTMLElement) {
          messagesEl.scrollTop = preservedScrollTop;
        }
      }
    }
};
return { methods };
}
