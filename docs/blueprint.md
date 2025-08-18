# **App Name**: Webdraw

## Core Features:

- Navigation Bar: Displays a top navigation bar with links to 'Home', 'New', and 'About' pages, facilitating easy navigation within the app.
- Draw.io Editor Integration: Displays the Draw.io editor within an iframe, utilizing the full screen to provide an immersive editing experience.
- New Diagram Button: A button on the homepage that, when clicked, navigates the user to the /draw page to start a new diagram.
- File Import: Implements a hidden file input element that allows users to select .drawio or .xml files from their local storage.
- XML Processing: Reads the content of the selected file into XML format using FileReader, and temporarily stores it in sessionStorage for use by the Draw.io editor.
- Theme Support: Configures the /draw page to accept a 'theme' parameter in the URL to switch between themes. When theme=dark, it sends a postMessage to the iframe to activate the dark theme via EditorUi.setCurrentTheme('dark').
- Language Support: Allows users to configure the Draw.io editor's language by using the `lang` parameter in the URL. When set, e.g., `lang=zh`, updates the `window.RESOURCES_BASE_URL` to point to the appropriate language resources, such as `resources/zh`.

## Style Guidelines:

- Primary color: Dark moderate blue (#4169E1), echoing intelligence and dependability while offering excellent contrast.
- Background color: Light grayish blue (#D1D9E6), a softer hue in the same family as the primary, that recedes and allows content to come forward.
- Accent color: Light pastel purple (#B19CD9), inspired by creativity, used for interactive elements such as button hovers and selection highlights.
- Font: 'Inter', a sans-serif typeface, will be used across the application for both headers and body text.
- Use simple, clear icons from a minimalist set (like Material Design Icons) to represent actions and navigation items.
- Employ a clean, intuitive layout with a focus on usability, ensuring elements are easily accessible and the user interface feels uncluttered.
- Use subtle animations for transitions and interactions to provide visual feedback without being distracting.