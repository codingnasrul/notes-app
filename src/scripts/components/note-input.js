class NoteInput extends HTMLElement {
  connectedCallback() {
    this.render();
  }

  render() {
    this.innerHTML = `
      <div style="background: var(--card-bg); padding: 2rem; border-radius: 16px; box-shadow: var(--shadow); border: 1px solid var(--border-color);">
          <h2 style="margin-bottom: 1.5rem; font-size: 1.2rem;">Tambah Catatan Baru</h2>
          <form id="noteForm">
              <div style="margin-bottom: 1rem;">
                  <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 5px;">Judul</label>
                  <input type="text" id="title" placeholder="Judul Catatan..." required 
                      style="width: 100%; padding: 12px; border: 2px solid var(--border-color); border-radius: 8px; outline: none;">
                  <small id="titleError" style="color: var(--error-color); display: none; margin-top: 5px;">Judul minimal 3 karakter!</small>
              </div>
              <div style="margin-bottom: 1rem;">
                  <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 5px;">Isi Catatan</label>
                  <textarea id="body" placeholder="Tulis isi catatan di sini..." rows="6" required 
                      style="width: 100%; padding: 12px; border: 2px solid var(--border-color); border-radius: 8px; outline: none; resize: vertical;"></textarea>
                  <small id="bodyError" style="color: var(--error-color); display: none; margin-top: 5px;">Isi catatan minimal 10 karakter!</small>
              </div>
              <button type="submit" id="submitBtn" disabled 
                  style="width: 100%; padding: 12px; background: var(--primary-color); color: white; border: none; border-radius: 8px; font-weight: 600; cursor: not-allowed; opacity: 0.6;">
                  Simpan Catatan
              </button>
          </form>
      </div>
    `;
    this.setupValidation();
  }

  setupValidation() {
    const form = this.querySelector('#noteForm');
    const titleInput = this.querySelector('#title');
    const bodyInput = this.querySelector('#body');
    const submitBtn = this.querySelector('#submitBtn');
    const titleError = this.querySelector('#titleError');
    const bodyError = this.querySelector('#bodyError');

    const validate = () => {
      const isTitleValid = titleInput.value.length >= 3;
      const isBodyValid = bodyInput.value.length >= 10;
      
      titleError.style.display = (titleInput.value.length > 0 && !isTitleValid) ? 'block' : 'none';
      bodyError.style.display = (bodyInput.value.length > 0 && !isBodyValid) ? 'block' : 'none';

      const isValid = isTitleValid && isBodyValid;
      submitBtn.disabled = !isValid;
      submitBtn.style.opacity = isValid ? '1' : '0.6';
      submitBtn.style.cursor = isValid ? 'pointer' : 'not-allowed';
    };

    titleInput.addEventListener('input', validate);
    bodyInput.addEventListener('input', validate);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const newNote = {
        id: `notes-${Date.now()}`,
        title: titleInput.value,
        body: bodyInput.value,
        createdAt: new Date().toISOString(),
        archived: false
      };
      
      document.dispatchEvent(new CustomEvent('save-note', { detail: newNote }));
      form.reset();
      validate();
    });
  }
}
customElements.define('note-input', NoteInput);