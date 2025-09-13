class ObsidianWebApp {
    constructor() {
        this.notes = JSON.parse(localStorage.getItem('obsidian-notes')) || [];
        this.currentNoteId = null;
        this.isPreviewMode = false;
        
        this.initializeElements();
        this.bindEvents();
        this.loadNotes();
        this.updateWordCount();
    }

    initializeElements() {
        this.elements = {
            editor: document.getElementById('markdown-editor'),
            preview: document.getElementById('preview-container'),
            notesContainer: document.getElementById('notes-container'),
            newNoteBtn: document.getElementById('new-note-btn'),
            saveBtn: document.getElementById('save-btn'),
            previewToggle: document.getElementById('preview-toggle'),
            notesCount: document.getElementById('notes-count'),
            wordCount: document.getElementById('word-count')
        };
    }

    bindEvents() {
        this.elements.editor.addEventListener('input', () => {
            this.updatePreview();
            this.updateWordCount();
            this.autoSave();
        });

        this.elements.newNoteBtn.addEventListener('click', () => {
            this.createNewNote();
        });

        this.elements.saveBtn.addEventListener('click', () => {
            this.saveCurrentNote();
        });

        this.elements.previewToggle.addEventListener('click', () => {
            this.togglePreview();
        });

        // Auto-save on blur
        this.elements.editor.addEventListener('blur', () => {
            this.saveCurrentNote();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 's':
                        e.preventDefault();
                        this.saveCurrentNote();
                        break;
                    case 'n':
                        e.preventDefault();
                        this.createNewNote();
                        break;
                    case 'e':
                        e.preventDefault();
                        this.togglePreview();
                        break;
                }
            }
        });
    }

    createNewNote() {
        const newNote = {
            id: Date.now().toString(),
            title: 'Untitled Note',
            content: '# New Note\n\nStart writing your markdown content here...',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.notes.unshift(newNote);
        this.saveNotes();
        this.loadNotes();
        this.selectNote(newNote.id);
        
        // Focus editor after a short delay
        setTimeout(() => {
            this.elements.editor.focus();
            this.elements.editor.setSelectionRange(0, 0);
        }, 100);
    }

    selectNote(noteId) {
        this.currentNoteId = noteId;
        const note = this.notes.find(n => n.id === noteId);
        
        if (note) {
            this.elements.editor.value = note.content;
            this.updatePreview();
            this.updateWordCount();
            this.highlightSelectedNote();
        }
    }

    saveCurrentNote() {
        if (!this.currentNoteId) return;

        const content = this.elements.editor.value;
        const noteIndex = this.notes.findIndex(n => n.id === this.currentNoteId);
        
        if (noteIndex !== -1) {
            this.notes[noteIndex].content = content;
            this.notes[noteIndex].title = this.extractTitle(content);
            this.notes[noteIndex].updatedAt = new Date().toISOString();
            
            this.saveNotes();
            this.loadNotes();
            this.showSaveIndicator();
        }
    }

    autoSave() {
        // Debounced auto-save
        clearTimeout(this.autoSaveTimeout);
        this.autoSaveTimeout = setTimeout(() => {
            this.saveCurrentNote();
        }, 2000);
    }

    extractTitle(content) {
        // Extract title from first line or first heading
        const lines = content.trim().split('\n');
        
        for (const line of lines) {
            if (line.startsWith('# ')) {
                return line.replace('# ', '').trim();
            }
            if (line.trim().length > 0) {
                return line.trim().substring(0, 50) + (line.trim().length > 50 ? '...' : '');
            }
        }
        
        return 'Untitled Note';
    }

    updatePreview() {
        const content = this.elements.editor.value;
        this.elements.preview.innerHTML = marked.parse(content);
    }

    togglePreview() {
        this.isPreviewMode = !this.isPreviewMode;
        
        if (this.isPreviewMode) {
            this.elements.editor.classList.add('hidden');
            this.elements.preview.classList.remove('hidden');
            this.elements.previewToggle.textContent = '✏️ Edit Mode';
            this.updatePreview();
        } else {
            this.elements.editor.classList.remove('hidden');
            this.elements.preview.classList.add('hidden');
            this.elements.previewToggle.textContent = '👁️ Preview Mode';
        }
    }

    updateWordCount() {
        const content = this.elements.editor.value;
        const words = content.trim() ? content.trim().split(/\s+/).length : 0;
        this.elements.wordCount.textContent = `${words} words`;
    }

    loadNotes() {
        this.elements.notesContainer.innerHTML = '';
        this.elements.notesCount.textContent = `${this.notes.length} notes`;

        this.notes.forEach(note => {
            const noteElement = document.createElement('div');
            noteElement.className = 'note-item';
            noteElement.dataset.id = note.id;
            
            if (note.id === this.currentNoteId) {
                noteElement.classList.add('active');
            }

            const previewText = note.content.substring(0, 100).replace(/[#*_\-\>\[\]\`]/g, '');
            
            noteElement.innerHTML = `
                <div class="note-title">${this.escapeHtml(note.title)}</div>
                <div class="note-preview">${this.escapeHtml(previewText)}</div>
                <div style="font-size: 0.7rem; color: var(--text-secondary); margin-top: 0.25rem;">
                    ${new Date(note.updatedAt).toLocaleDateString()}
                </div>
            `;

            noteElement.addEventListener('click', () => {
                this.selectNote(note.id);
            });

            this.elements.notesContainer.appendChild(noteElement);
        });
    }

    highlightSelectedNote() {
        document.querySelectorAll('.note-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.id === this.currentNoteId) {
                item.classList.add('active');
            }
        });
    }

    saveNotes() {
        localStorage.setItem('obsidian-notes', JSON.stringify(this.notes));
    }

    showSaveIndicator() {
        const originalText = this.elements.saveBtn.textContent;
        this.elements.saveBtn.textContent = '✅ Saved';
        
        setTimeout(() => {
            this.elements.saveBtn.textContent = originalText;
        }, 2000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ObsidianWebApp();
});

// Service Worker registration for offline capability
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}