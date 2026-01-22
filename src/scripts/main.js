import './components/app-bar.js';
import './components/note-input.js';
import './components/note-item.js';
import './components/note-list.js';
import { notesData } from './data/notes.js';

const STORAGE_KEY = 'NOTES_APP_STORAGE';

window.addEventListener('DOMContentLoaded', () => {
    const noteListElement = document.getElementById('mainNoteList');
    
    const loadNotes = () => {
        const savedData = localStorage.getItem(STORAGE_KEY);
        if (savedData) {
            return JSON.parse(savedData);
        }
        return [...notesData];
    };

    const saveNotes = (notes) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
        noteListElement.notes = notes;
    };

    let currentNotes = loadNotes();
    noteListElement.notes = currentNotes;

    document.addEventListener('save-note', (e) => {
        currentNotes = [e.detail, ...currentNotes];
        saveNotes(currentNotes);
    });

    document.addEventListener('delete-note', (e) => {
        currentNotes = currentNotes.filter(note => note.id !== e.detail.id);
        saveNotes(currentNotes);
    });
});
