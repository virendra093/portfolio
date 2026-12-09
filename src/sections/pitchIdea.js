// Opens the contact wizard pre-filled with an idea title.
export function pitchIdea(idea) {
  window.dispatchEvent(new CustomEvent('prefill-idea', { detail: { idea } }))
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
}
