'use client';

import StudioEditor from '@grapesjs/studio-sdk/react';
import '@grapesjs/studio-sdk/style';

export default function Home() {
  return (
    <div className="w-full h-screen">
      <StudioEditor
        options={{
          licenseKey: process.env.NEXT_PUBLIC_STUDIO_LICENSE_KEY!,
          project: {
            id: "acq7ehido19lgrydrqhay2de",
            type: 'web',
            // The default project to use for new projects
            default: {
              pages: [
                { name: 'Home', component: '<h1>Home page</h1>' },
              ]
            },
          },
          // Custom component toolbar configuration
          components: {
            toolbar: ({ items, component, editor }) => {
              return [
                // Default items first (select-parent, move-up, move-down, duplicate, delete)
                ...items,
                // Add our custom AI Assistant button
                {
                  id: 'ai-assistant',
                  label: '✨', // Sparkles emoji for AI
                  command: () => {
                    const selected = editor.getSelected();
                    if (selected) {
                      alert(`AI Assistant activated for: ${selected.get('tagName')} element`);
                      console.log('Selected component:', selected);
                      // You can implement your AI logic here:
                      // - Open a modal with AI suggestions
                      // - Call an AI API to generate content
                      // - Show AI-powered design recommendations
                      // - Generate variations of the component
                      // - Optimize the component's content
                    } else {
                      alert('Please select an element first to use AI Assistant');
                    }
                  },
                  attributes: { title: 'AI Assistant ✨' }
                }
              ];
            }
          },
          // Callback when editor is ready - for additional customizations
          onReady: (editor) => {
            console.log('GrapesJS Studio Editor is ready!', editor);
            // You can add additional customizations here if needed
          }
        }}
      />
    </div>
  );
}
