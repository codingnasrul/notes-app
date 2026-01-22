class NoteList extends HTMLElement {
  set notes(data) {
    this._notes = data;
    this.render();
  }

  render() {
    this.innerHTML = `
      <div id="notesContainer" style="
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
      "></div>
    `;
    const container = this.querySelector('#notesContainer');
    if (this._notes) {
      this._notes.forEach(note => {
        const noteItem = document.createElement('note-item');
        noteItem.setAttribute('note-id', note.id);
        noteItem.setAttribute('title', note.title);
        noteItem.setAttribute('body', note.body);
        noteItem.setAttribute('date', note.createdAt);
        container.appendChild(noteItem);
      });
    }
  }
}
customElements.define('note-list', NoteList);