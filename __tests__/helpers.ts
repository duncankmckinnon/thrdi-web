// Commands are rendered one word per element so they wrap between arguments,
// which hides them from a plain `getByText`. This matches the innermost
// element whose whole text is the command.
export function commandText(command: string) {
  return (_content: string, element: Element | null): boolean =>
    element?.textContent === command &&
    Array.from(element.children).every((child) => child.textContent !== command);
}
