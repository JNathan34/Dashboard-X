export function createFeature(runtime) {
const methods = {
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

      containerEl.querySelectorAll('pre code').forEach((codeEl) => {
        try {
          if (typeof hljs !== 'undefined') hljs.highlightElement(codeEl);
        } catch (error) {
          // ignore highlight errors
        }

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
          const urlPattern = /https?:\/\/[^\s<>"'`\]\)]+/gi;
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
            // ignore clipboard errors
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
          const lightbox = document.createElement('div');
          lightbox.className = 'one-button-ai-image-lightbox';
          lightbox.setAttribute('role', 'dialog');
          lightbox.setAttribute('aria-modal', 'true');
          lightbox.setAttribute('aria-label', 'Image preview');
          lightbox.innerHTML = `
            <div class="one-button-ai-image-lightbox-actions">
              <button type="button" class="one-button-ai-lightbox-download"><i class="uil uil-download-alt" aria-hidden="true"></i><span>Download</span></button>
              <button type="button" class="one-button-ai-lightbox-zoom-out" aria-label="Zoom out" title="Zoom out"><i class="uil uil-minus" aria-hidden="true"></i></button>
              <button type="button" class="one-button-ai-lightbox-zoom-reset" aria-label="Reset zoom" title="Reset zoom"><span>100%</span></button>
              <button type="button" class="one-button-ai-lightbox-zoom-in" aria-label="Zoom in" title="Zoom in"><i class="uil uil-plus" aria-hidden="true"></i></button>
              <button type="button" class="one-button-ai-lightbox-close"><i class="uil uil-times" aria-hidden="true"></i><span>Close</span></button>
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
          const handleLightboxKey = (keyEvent) => {
            if (keyEvent.key === 'Escape') closeLightbox();
          };
          const closeLightbox = () => {
            lightbox.remove();
            document.body.classList.remove('ai-image-lightbox-open');
            window.removeEventListener('keydown', handleLightboxKey);
          };
          lightbox.querySelector('.one-button-ai-lightbox-close')?.addEventListener('click', closeLightbox);
          lightbox.querySelector('.one-button-ai-lightbox-download')?.addEventListener('click', () => {
            const originalDownload = wrapper.querySelector('.one-button-ai-image-download');
            if (originalDownload instanceof HTMLButtonElement) originalDownload.click();
          });
          lightbox.addEventListener('click', (lightboxEvent) => {
            if (lightboxEvent.target === lightbox || lightboxEvent.target === viewport) closeLightbox();
          });
          window.addEventListener('keydown', handleLightboxKey);
          document.body.appendChild(lightbox);
          document.body.classList.add('ai-image-lightbox-open');
          lightbox.querySelector('.one-button-ai-lightbox-close')?.focus();
        });
      });
    },
    async sendAiWidgetPrompt(widgetEl, prompt) {
      if (!(widgetEl instanceof HTMLElement)) return;
      const widgetId = String(widgetEl.dataset.id || '').trim();
      if (!widgetId || !prompt) return;

      const apiKey = String(runtime.currentSettings.geminiApiKey || '').trim();
      if (!apiKey) {
        const history = this.getAiWidgetHistory(widgetId);
        this.setAiWidgetHistory(widgetId, [...history, { role: 'assistant', content: 'Add your Gemini API key in settings first.' }]);
        return;
      }

      const selectedModel = this.getAiSelectedModel(widgetId);
      const settings = this.getWidgetSettings(widgetId, 'ai');
      const typingSpeed = Math.max(8, Math.min(60, Number(settings.typingSpeed) || 16));
      const { state, conversation } = this.getAiActiveConversation(widgetId, { createIfMissing: true });
      if (!conversation) return;
      const conversationId = conversation.id;

      conversation.messages = this.normalizeAiMessages([...conversation.messages, { role: 'user', content: prompt }], 140);
      conversation.updatedAt = new Date().toISOString();
      conversation.title = this.buildAiConversationPreview(conversation);
      this.saveAiConversationState(widgetId, state);
      this.renderAiWidgetHistory(widgetEl);

      const messagesEl = widgetEl.querySelector('.one-button-ai-messages');
      const sendBtn = widgetEl.querySelector('.one-button-ai-send');
      const inputEl = widgetEl.querySelector('.one-button-ai-input');
      const clearBtn = widgetEl.querySelector('.one-button-ai-clear-btn');
      const newBtn = widgetEl.querySelector('.one-button-ai-new-btn');
      const historyBtn = widgetEl.querySelector('.one-button-ai-history-btn');
      const modelSelectEl = widgetEl.querySelector('.one-button-ai-model-select');
      if (sendBtn instanceof HTMLButtonElement) sendBtn.disabled = true;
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
        const conversationForApi = conversation.messages.slice(-20).map((entry) => ({
          role: entry.role === 'user' ? 'user' : 'model',
          parts: [{ text: entry.content }],
        }));

        const makeRequest = async (modelName) => fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: conversationForApi,
              generationConfig: { temperature: 0.7 },
            }),
          }
        );

        let response = await makeRequest(selectedModel);
        if (!response.ok && (response.status === 404 || response.status === 400) && selectedModel !== 'gemini-2.0-flash') {
          response = await makeRequest('gemini-2.0-flash');
        }

        if (!response.ok) {
          let errorText = `Request failed (${response.status})`;
          try {
            const errorJson = await response.json();
            if (errorJson?.error?.message) errorText = String(errorJson.error.message);
          } catch (error) {
            // ignore parsing error
          }
          throw new Error(errorText);
        }

        const data = await response.json();
        const assistantText = String(
          data?.candidates?.[0]?.content?.parts
            ?.map((part) => String(part?.text || ''))
            .join('\n')
            .trim()
          || 'No response received.'
        );

        if (messagesEl instanceof HTMLElement && typingBubble instanceof HTMLElement) {
          typingBubble.innerHTML = '';
          let cursor = 0;
          const step = Math.max(1, Math.min(14, Math.ceil(assistantText.length / 120)));
          while (cursor < assistantText.length && this.aiTypingTokens[widgetId] === typingToken) {
            const preservedScrollTop = messagesEl.scrollTop;
            cursor = Math.min(assistantText.length, cursor + step);
            const partial = assistantText.slice(0, cursor);
            // Use the same Markdown pipeline for every frame. Alternating
            // renderers changes line metrics and causes the chat to flicker.
            typingBubble.innerHTML = this.renderAiMarkdown(partial);
            if (autoFollowTyping) {
              messagesEl.scrollTop = messagesEl.scrollHeight;
            } else {
              // Respect manual scrolling while the response continues below.
              messagesEl.scrollTop = preservedScrollTop;
            }
            await new Promise((resolve) => setTimeout(resolve, typingSpeed));
          }
        }

        if (typingRow instanceof HTMLElement) typingRow.remove();

        if (this.aiTypingTokens[widgetId] !== typingToken) return;

        const latestState = this.getAiConversationState(widgetId);
        const targetConversation = latestState.conversations.find((item) => item.id === conversationId);
        if (targetConversation) {
          targetConversation.messages = this.normalizeAiMessages(
            [...targetConversation.messages, { role: 'assistant', content: assistantText }],
            140
          );
          targetConversation.updatedAt = new Date().toISOString();
          targetConversation.title = this.buildAiConversationPreview(targetConversation);
          this.saveAiConversationState(widgetId, latestState);
        }
      } catch (error) {
        if (this.aiTypingTokens[widgetId] !== typingToken) return;
        const message = String(error?.message || 'AI request failed.');
        const latestState = this.getAiConversationState(widgetId);
        const targetConversation = latestState.conversations.find((item) => item.id === conversationId);
        if (targetConversation) {
          targetConversation.messages = this.normalizeAiMessages(
            [...targetConversation.messages, { role: 'assistant', content: `Error: ${message}` }],
            140
          );
          targetConversation.updatedAt = new Date().toISOString();
          targetConversation.title = this.buildAiConversationPreview(targetConversation);
          this.saveAiConversationState(widgetId, latestState);
        }
      } finally {
        if (this.aiTypingTokens[widgetId] === typingToken) {
          delete this.aiTypingTokens[widgetId];
        }
        if (sendBtn instanceof HTMLButtonElement) sendBtn.disabled = false;
        if (inputEl instanceof HTMLTextAreaElement) {
          inputEl.disabled = false;
          inputEl.focus();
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
        if (preserveManualScroll && messagesEl instanceof HTMLElement) {
          messagesEl.scrollTop = preservedScrollTop;
        }
      }
    }
};
const AI_Chat = {
    chatHistories: [],
    currentChatIndex: 0,
    isHistoryView: false,
    isGenerating: false,
    abortController: null,
    typingTimer: null,
    typingDoneResolver: null,
    autoScrollLocked: false,

    init() {
      if (!runtime.aiChatForm) return; // Don't initialize if widget is disabled
      const alreadyBound = runtime.aiChatWidget?.dataset.aiBound === 'true';

      this.bindAutoScrollLock();

      if (!alreadyBound) {
        // Auto-resize textarea
        runtime.aiChatInput.addEventListener('input', () => {
          runtime.aiChatInput.style.height = 'auto';
          const maxHeight = 220; // Limit to approx 10 lines
          if (runtime.aiChatInput.scrollHeight > maxHeight) {
            runtime.aiChatInput.style.height = maxHeight + 'px';
            runtime.aiChatInput.style.overflowY = 'auto';
          } else {
            runtime.aiChatInput.style.height = runtime.aiChatInput.scrollHeight + 'px';
            runtime.aiChatInput.style.overflowY = 'hidden';
          }
        });

        // Handle Enter to submit, Shift+Enter for new line
        runtime.aiChatInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (typeof runtime.aiChatForm.requestSubmit === 'function') {
              runtime.aiChatForm.requestSubmit();
            } else {
              runtime.aiChatForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
            }
          }
        });

        runtime.aiChatForm.addEventListener('submit', (e) => {
          e.preventDefault();
          if (this.isGenerating) {
            this.stopGeneration();
            return;
          }

          const userInput = runtime.aiChatInput.value.trim();
          if (userInput) {
            this.sendMessage(userInput);
            runtime.aiChatInput.value = '';
            runtime.aiChatInput.style.height = 'auto';
            runtime.aiChatInput.style.overflowY = 'hidden';
          }
        });

        if (runtime.aiChatWidget) runtime.aiChatWidget.dataset.aiBound = 'true';
      }

      try {
        this.loadHistories();
        this.renderCurrentChat();
      } catch (e) {
        console.error('Error initializing chat history:', e);
        this.startNewChat();
      }
    },
    bindAutoScrollLock() {
      if (!(runtime.aiChatMessages instanceof HTMLElement)) return;
      if (runtime.aiChatMessages.dataset.scrollLockBound === 'true') return;

      this.autoScrollLocked = false;

      runtime.aiChatMessages.addEventListener('scroll', () => {
        this.autoScrollLocked = !runtime.isScrollNearBottom(runtime.aiChatMessages, 2);
      }, { passive: true });

      runtime.aiChatMessages.dataset.scrollLockBound = 'true';
    },
    scrollToBottom({ forceUnlock = false } = {}) {
      if (!(runtime.aiChatMessages instanceof HTMLElement)) return;
      if (forceUnlock) this.autoScrollLocked = false;
      runtime.aiChatMessages.scrollTop = runtime.aiChatMessages.scrollHeight;
    },
    stopGeneration() {
      if (this.abortController) {
        this.abortController.abort();
        this.abortController = null;
      }
      if (this.typingTimer) {
        clearTimeout(this.typingTimer);
        this.typingTimer = null;
      }
      if (typeof this.typingDoneResolver === 'function') {
        try { this.typingDoneResolver(); } catch (e) { /* ignore */ }
      }
      this.typingDoneResolver = null;
      this.isGenerating = false;
      this.updateSubmitButtonState(false);
      if (runtime.aiChatMessages) {
        const typingIndicator = runtime.aiChatMessages.querySelector('.typing-indicator');
        if (typingIndicator) typingIndicator.remove();
      }
    },
    updateSubmitButtonState(isGenerating) {
      const btn = runtime.aiChatForm?.querySelector('button[type="submit"]');
      if (!btn) return;
      btn.innerHTML = isGenerating ? '<i class="uil uil-stop-circle"></i>' : '<i class="uil uil-message"></i>';
    },
    escapeHtml(value) {
      return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },
    formatInlineMarkdown(segment) {
      let html = this.escapeHtml(segment);
      html = html.replace(/`([^`\n]+)`/g, '<code class="chat-inline-code">$1</code>');
      html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      html = html.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
      html = html.replace(/~~([^~]+)~~/g, '<del>$1</del>');
      html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
      html = html.replace(/\n/g, '<br>');
      return html;
    },
    loadHistories() {
      let savedHistories;
      try {
        savedHistories = JSON.parse(localStorage.getItem('dashboard_chat_histories'));
      } catch (e) { savedHistories = []; }

      if (Array.isArray(savedHistories) && savedHistories.length > 0) {
        this.chatHistories = savedHistories;
        this.currentChatIndex = this.chatHistories.length - 1;
      } else {
        this.chatHistories = [];
        // Start with a fresh conversation
        this.startNewChat();
      }
    },
    saveHistories() {
      localStorage.setItem('dashboard_chat_histories', JSON.stringify(this.chatHistories));
      runtime.CloudManager.scheduleSave();
    },
    startNewChat() {
      const newConversation = {
        id: Date.now(),
        createdAt: new Date().toISOString(),
        messages: [{ role: 'system', content: 'You are a helpful assistant integrated into a personal dashboard.' }]
      };
      this.chatHistories.push(newConversation);
      this.currentChatIndex = this.chatHistories.length - 1;
      this.isHistoryView = false;

      const deleteAllBtn = runtime.aiChatWidget.querySelector('.delete-all-history-btn');
      if (deleteAllBtn) deleteAllBtn.classList.add('hidden');

      this.renderCurrentChat();
      this.saveHistories();
    },
    deleteChat(index) {
      this.chatHistories.splice(index, 1);
      if (this.chatHistories.length === 0) {
        this.startNewChat();
      } else if (this.currentChatIndex >= index) {
        // If we deleted the current chat or one before it, adjust the index
        this.currentChatIndex = Math.max(0, this.currentChatIndex - 1);
      }
      this.saveHistories();
      this.renderHistoryList();
    },
    deleteAllChats() {
      if (confirm('Are you sure you want to delete ALL chat histories? This cannot be undone.')) {
        this.chatHistories = [];
        this.startNewChat();
        if (this.isHistoryView) this.renderHistoryList();
      }
    },
    toggleHistoryView() {
      this.isHistoryView = !this.isHistoryView;
      if (this.isHistoryView) {
        this.renderHistoryList();
      } else {
        this.renderCurrentChat();
      }
      // Toggle visibility of the delete all button
      const deleteAllBtn = runtime.aiChatWidget.querySelector('.delete-all-history-btn');
      if (deleteAllBtn) {
        deleteAllBtn.classList.toggle('hidden', !this.isHistoryView);
      }
    },
    renderHistoryList() {
      if (!runtime.aiChatMessages) return;
      runtime.aiChatMessages.innerHTML = '';
      runtime.aiChatMessages.classList.add('ai-history-view');

      const chats = Array.isArray(this.chatHistories) ? this.chatHistories : [];
      chats.slice().reverse().forEach((chat, revIndex) => {
        const originalIndex = chats.length - 1 - revIndex;
        const firstUserMessage = Array.isArray(chat?.messages)
          ? chat.messages.find((m) => m && m.role === 'user')
          : null;
        const previewText = String(firstUserMessage?.parts?.[0]?.text || firstUserMessage?.content || '').trim() || 'New Chat';
        const createdAt = chat?.createdAt || chat?.updatedAt || Date.now();

        const item = document.createElement('div');
        item.className = `history-item${originalIndex === this.currentChatIndex ? ' active' : ''}`;

        const content = document.createElement('div');
        content.className = 'history-item-content';

        const preview = document.createElement('div');
        preview.className = 'history-item-preview';
        preview.textContent = previewText;

        const date = document.createElement('div');
        date.className = 'history-item-date';
        date.textContent = new Date(createdAt).toLocaleString();

        content.appendChild(preview);
        content.appendChild(date);

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'delete-chat-btn';
        deleteBtn.title = 'Delete Chat';
        deleteBtn.innerHTML = '<i class="uil uil-trash-alt"></i>';

        content.addEventListener('click', () => this.loadChat(originalIndex));
        deleteBtn.addEventListener('click', (e) => { e.stopPropagation(); this.deleteChat(originalIndex); });

        item.appendChild(content);
        item.appendChild(deleteBtn);
        runtime.aiChatMessages.appendChild(item);
      });
    },
    loadChat(index) {
      this.currentChatIndex = index;
      this.isHistoryView = false;

      const deleteAllBtn = runtime.aiChatWidget.querySelector('.delete-all-history-btn');
      if (deleteAllBtn) deleteAllBtn.classList.add('hidden');

      this.renderCurrentChat();
    },
    renderCurrentChat() {
      if (!runtime.aiChatMessages) return;
      runtime.aiChatMessages.innerHTML = '';
      runtime.aiChatMessages.classList.remove('ai-history-view');
      const currentConversation = this.chatHistories[this.currentChatIndex];
      let hasMessages = false;
      if (currentConversation) {
        currentConversation.messages.forEach(msg => {
          if (msg.role !== 'system') {
            const text = String(msg?.parts?.[0]?.text || msg?.content || '');
            if (!text) return;
            this.addMessage(msg.role, text);
            hasMessages = true;
          }
        });
      }

      if (!hasMessages) {
        const emptyState = document.createElement('div');
        emptyState.className = 'ai-empty-state';
        emptyState.textContent = 'What can I help with?';
        emptyState.style.cssText = 'height: 100%; display: flex; align-items: center; justify-content: center; color: var(--text-sub, #888); font-size: 1.2rem; opacity: 0.7;';
        runtime.aiChatMessages.appendChild(emptyState);
      }
    },
    addMessage(role, content) {
      const emptyState = runtime.aiChatMessages.querySelector('.ai-empty-state');
      if (emptyState) emptyState.remove();

      const wasAtBottom = !this.autoScrollLocked && runtime.isScrollNearBottom(runtime.aiChatMessages, 2);

      const messageEl = document.createElement('div');
      messageEl.className = `chat-message ${role}`;
      messageEl.style.position = 'relative';

      const contentEl = document.createElement('div');
      contentEl.className = 'message-content';
      messageEl.appendChild(contentEl);

      // Add message copy button
      const actionsEl = document.createElement('div');
      actionsEl.className = 'message-actions';
      actionsEl.style.cssText = 'display: flex; justify-content: flex-end; margin-top: 5px; opacity: 0; transition: opacity 0.2s;';

      const copyBtn = document.createElement('button');
      copyBtn.className = 'copy-message-btn';
      copyBtn.innerHTML = '<i class="uil uil-copy"></i>';
      copyBtn.title = 'Copy Message';
      copyBtn.style.cssText = 'background: transparent; border: none; color: inherit; cursor: pointer; padding: 5px; opacity: 0.7;';

      copyBtn.addEventListener('click', () => {
        const text = contentEl.dataset.rawContent || contentEl.innerText;
        navigator.clipboard.writeText(text).then(() => {
          const original = copyBtn.innerHTML;
          copyBtn.innerHTML = '<i class="uil uil-check"></i>';
          setTimeout(() => copyBtn.innerHTML = original, 2000);
        });
      });

      actionsEl.appendChild(copyBtn);
      messageEl.appendChild(actionsEl);

      // Show actions on hover
      messageEl.addEventListener('mouseenter', () => actionsEl.style.opacity = '1');
      messageEl.addEventListener('mouseleave', () => actionsEl.style.opacity = '0');

      runtime.aiChatMessages.appendChild(messageEl);
      this.updateMessage(contentEl, content);
      if (wasAtBottom) this.scrollToBottom();

      return contentEl;
    },
    updateMessage(messageEl, content, options = {}) {
      const isStreaming = options?.isStreaming === true;
      const progressiveMarkdown = options?.progressiveMarkdown === true;
      const markdownThrottleMs = Number(options?.markdownThrottleMs || 0);
      const forceMarkdown = options?.forceMarkdown === true;
      const rawText = String(content ?? '');

      // Store raw content for copy-message button
      messageEl.dataset.rawContent = rawText;

      const hasMarked = typeof marked !== 'undefined' && typeof DOMPurify !== 'undefined';
      const wantsMarked = hasMarked && (!isStreaming || progressiveMarkdown);
      let allowMarkedNow = wantsMarked;

      if (wantsMarked && isStreaming && markdownThrottleMs > 0 && !forceMarkdown) {
        const now = (typeof performance !== 'undefined' && typeof performance.now === 'function') ? performance.now() : Date.now();
        const last = Number(messageEl.dataset.lastMarkedRenderAt || 0);
        if (Number.isFinite(last) && now - last < markdownThrottleMs) {
          allowMarkedNow = false;
        } else {
          messageEl.dataset.lastMarkedRenderAt = String(now);
        }
      }

      if (allowMarkedNow) {
        let markdownText = rawText;
        const fenceCount = (markdownText.match(/```/g) || []).length;
        if (fenceCount % 2 === 1) markdownText += '\n```';

        const dirtyHtml = marked.parse(markdownText, {
          gfm: true,
          breaks: true,
          headerIds: false,
          mangle: false,
        });

        messageEl.innerHTML = DOMPurify.sanitize(dirtyHtml, {
          ADD_ATTR: ['target', 'rel', 'class', 'align'],
          ADD_TAGS: ['table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'hr', 'blockquote', 'del'],
        });

        if (!isStreaming) {
          messageEl.querySelectorAll('a').forEach((link) => {
            if (!(link instanceof HTMLAnchorElement)) return;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
          });

          messageEl.querySelectorAll('pre').forEach((pre) => {
            if (!(pre instanceof HTMLElement)) return;
            if (pre.querySelector('.copy-code-btn')) return;
            const codeEl = pre.querySelector('code');
            if (!codeEl) return;

            const copyBtn = document.createElement('button');
            copyBtn.type = 'button';
            copyBtn.className = 'copy-code-btn';
            copyBtn.title = 'Copy code';
            copyBtn.setAttribute('aria-label', 'Copy code');
            copyBtn.innerHTML = '<i class="uil uil-copy"></i>';

            copyBtn.addEventListener('click', async () => {
              const codeText = String(codeEl.textContent || '');
              if (!codeText) return;
              try {
                await navigator.clipboard.writeText(codeText);
                const original = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i class="uil uil-check"></i>';
                setTimeout(() => { copyBtn.innerHTML = original; }, 1200);
              } catch (e) {
                // ignore clipboard errors
              }
            });

            pre.insertBefore(copyBtn, pre.firstChild);
          });

          messageEl.querySelectorAll('pre code').forEach((block) => {
            try {
              if (typeof hljs !== 'undefined') hljs.highlightElement(block);
            } catch (e) {
              console.warn('Syntax highlighting error:', e);
            }
          });
        }

        return;
      }

      const parts = rawText.split(/(```[\s\S]*?```|```[\s\S]*$)/g);
      let html = '';

      parts.forEach((part) => {
        if (part.startsWith('```')) {
          let blockBody = part.slice(3);
          if (blockBody.endsWith('```')) {
            blockBody = blockBody.slice(0, -3);
          }

          let lang = 'plaintext';
          const firstLineBreak = blockBody.indexOf('\n');
          if (firstLineBreak > -1) {
            const possibleLang = blockBody.slice(0, firstLineBreak).trim();
            if (possibleLang && /^[\w+-]+$/.test(possibleLang)) {
              lang = possibleLang.toLowerCase();
              blockBody = blockBody.slice(firstLineBreak + 1);
            }
          }

          const codeHtml = this.escapeHtml(blockBody.replace(/\n$/, ''));
          html += `<pre><button type="button" class="copy-code-btn" title="Copy code" aria-label="Copy code"><i class="uil uil-copy"></i></button><code class="language-${lang}">${codeHtml}</code></pre>`;
          return;
        }

        html += this.formatInlineMarkdown(part);
      });

      messageEl.innerHTML = html;

      // Bind code-copy buttons
      messageEl.querySelectorAll('.copy-code-btn').forEach((copyBtn) => {
        if (!(copyBtn instanceof HTMLButtonElement) || copyBtn.dataset.bound === 'true') return;
        copyBtn.dataset.bound = 'true';
        copyBtn.addEventListener('click', async () => {
          const pre = copyBtn.closest('pre');
          const codeEl = pre ? pre.querySelector('code') : null;
          const codeText = String(codeEl?.textContent || '');
          if (!codeText) return;
          try {
            await navigator.clipboard.writeText(codeText);
            const original = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="uil uil-check"></i>';
            setTimeout(() => {
              copyBtn.innerHTML = original;
            }, 1200);
          } catch (e) {
            // ignore clipboard errors
          }
        });
      });

      if (isStreaming) return;

      // Highlight code blocks after final render
      messageEl.querySelectorAll('pre code').forEach((block) => {
        try {
          if (typeof hljs !== 'undefined') hljs.highlightElement(block);
        } catch (e) {
          console.warn('Syntax highlighting error:', e);
        }
      });
    },
    async sendMessage(userInput) {
      const apiKey = runtime.currentSettings.geminiApiKey;
      if (!apiKey) {
        const errorEl = this.addMessage('error', 'Google Gemini API key is not set. Please add it in the settings.');
        const link = document.createElement('a');
        link.href = 'https://aistudio.google.com/app/api-keys';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Get API Key';
        link.style.cssText = 'color: inherit; text-decoration: underline; margin-left: 5px; font-weight: bold;';
        errorEl.appendChild(link);
        return;
      }

      this.isGenerating = true;
      this.updateSubmitButtonState(true);
      this.abortController = new AbortController();
      let typingIndicator = null;

      try {
        if (!Array.isArray(this.chatHistories)) this.chatHistories = [];

        if (!this.chatHistories[this.currentChatIndex]) {
          this.startNewChat();
        }

        // Ensure messages array exists
        const currentChat = this.chatHistories[this.currentChatIndex];
        if (!currentChat.messages) currentChat.messages = [];

        this.addMessage('user', userInput);
        currentChat.messages.push({ role: 'user', parts: [{ text: userInput }] });
        this.scrollToBottom({ forceUnlock: true });

        // Show "thinking" indicator while waiting for the API response
        typingIndicator = document.createElement('div');
        typingIndicator.className = 'typing-indicator';
        typingIndicator.setAttribute('role', 'status');
        typingIndicator.setAttribute('aria-live', 'polite');
        typingIndicator.innerHTML = `<span class="typing-indicator__label">AI is thinking</span><span class="typing-indicator__dots" aria-hidden="true"><span></span><span></span><span></span></span>`;
        runtime.aiChatMessages.appendChild(typingIndicator);
        this.scrollToBottom({ forceUnlock: true });

        // Gemini uses a different role structure and doesn't have a 'system' role in the main chat.
        // We filter it out and will add it as a system instruction if needed.
        const chatHistoryForApi = this.chatHistories[this.currentChatIndex].messages
            .filter(msg => msg.role !== 'system')
            .map(msg => ({
                role: msg.role === 'assistant' ? 'model' : 'user', // Gemini uses 'model' for assistant
                parts: msg.parts || [{ text: msg.content || '' }],
            }));

        const makeRequest = async (model) => {
            return fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                signal: this.abortController.signal,
                body: JSON.stringify({ contents: chatHistoryForApi })
            });
        };

        let response = await makeRequest(runtime.currentSettings.aiModel);

        // Fallback: If the chosen model doesn't exist (404/400), try a stable one so it still works
        if (!response.ok && (response.status === 404 || response.status === 400)) {
            if (runtime.currentSettings.aiModel !== 'gemini-2.0-flash') {
                response = await makeRequest('gemini-2.0-flash');
            }
        }

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error?.message || 'An unknown API error occurred. Check your API key and billing status.');
        }

        const data = await response.json();
        const assistantReply = data.candidates[0].content.parts[0].text;

        if (typingIndicator && runtime.aiChatMessages.contains(typingIndicator)) {
          runtime.aiChatMessages.removeChild(typingIndicator);
          typingIndicator = null;
        }

        // Create message element for typing effect
        const contentEl = this.addMessage('assistant', '');
        this.scrollToBottom({ forceUnlock: true });

        // Simulate typing with progressive markdown rendering
        let i = 0;
        const stepChars = 10;
        const stepDelayMs = 18;

        await new Promise((resolve) => {
          this.typingDoneResolver = resolve;

          const typeWriter = () => {
            if (!this.isGenerating) {
              this.typingDoneResolver = null;
              resolve();
              return;
            }

            if (i < assistantReply.length) {
              i = Math.min(assistantReply.length, i + stepChars);
              const chunk = assistantReply.slice(0, i);
              const isDone = i >= assistantReply.length;
              const shouldStickToBottom = !this.autoScrollLocked;
              this.updateMessage(contentEl, chunk, {
                isStreaming: true,
                progressiveMarkdown: true,
                markdownThrottleMs: 90,
                forceMarkdown: isDone,
              });
              if (shouldStickToBottom) this.scrollToBottom();
              if (isDone) {
                this.typingDoneResolver = null;
                resolve();
                return;
              }
              this.typingTimer = setTimeout(typeWriter, stepDelayMs);
              return;
            }

            this.typingDoneResolver = null;
            resolve();
          };

          typeWriter();
        });

        if (!this.isGenerating) return;

        // Final render (adds code-copy buttons, link targets, highlighting, etc.)
        this.updateMessage(contentEl, assistantReply, { isStreaming: false });
        this.chatHistories[this.currentChatIndex].messages.push({ role: 'assistant', parts: [{ text: assistantReply }] });
        this.saveHistories();
        this.isGenerating = false;
        this.updateSubmitButtonState(false);

      } catch (error) {
        if (typingIndicator && runtime.aiChatMessages?.contains(typingIndicator)) {
          runtime.aiChatMessages.removeChild(typingIndicator);
          typingIndicator = null;
        }
        if (error.name !== 'AbortError') {
          this.addMessage('error', `Error: ${error.message}`);
          console.error('AI Chat Error:', error);
        }
        this.isGenerating = false;
        this.updateSubmitButtonState(false);
      }
    }
  };
return { methods, AI_Chat };
}
