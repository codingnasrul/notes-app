class NoteItem extends HTMLElement {
  static get observedAttributes() {
    return ['title', 'body', 'date', 'note-id'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const title = this.getAttribute('title') || 'Tanpa Judul';
    const body = this.getAttribute('body') || '';
    const date = this.getAttribute('date') || '';
    const id = this.getAttribute('note-id');
    
    const formattedDate = new Date(date).toLocaleDateString('id-ID', {
      weekday: 'long', 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    this.innerHTML = `
      <div class="note-card" style="
          background: var(--card-bg);
          border-radius: 12px;
          padding: 1.5rem;
          box-shadow: var(--shadow);
          border: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          transition: transform 0.2s, box-shadow 0.2s;
          height: 100%;
      ">
          <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem; color: var(--primary-color); font-weight: 700;">${title}</h3>
          <p style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 1rem; display: flex; align-items: center; gap: 5px;">
            <span> ( ${formattedDate} ) </span>
          </p>
          <p style="font-size: 0.95rem; line-height: 1.6; color: var(--text-main); flex-grow: 1; white-space: pre-wrap;">${body}</p>
          <div style="margin-top: 1.5rem; padding-top: 1rem; border-top: 1px dashed var(--border-color); display: flex; justify-content: flex-end;">
              <button class="delete-btn" style="
                  padding: 8px 16px; 
                  font-size: 0.8rem; 
                  background: #386641; 
                  color: #fff; 
                  border: none; 
                  border-radius: 8px; 
                  cursor: pointer; 
                  font-weight: 600;
                  transition: 0.2s;
              ">Hapus</button>
          </div>
      </div>
    `;

    const deleteBtn = this.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
      document.dispatchEvent(new CustomEvent('delete-note', { 
        detail: { id },
        bubbles: true,
        composed: true
      }));
    });
  }
}

customElements.define('note-item', NoteItem);