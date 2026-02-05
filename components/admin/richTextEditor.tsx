'use client';

import React, {
    useEffect,
    useRef,
    forwardRef,
    useImperativeHandle,
} from 'react';
import Quill from 'quill';
import 'quill/dist/quill.snow.css'; // Import Quill styles

// Define the ref type for the component
export type RichTextEditorHandle = {
    getContent: () => string;
};

type RichTextEditorProps = {
    initialContent?: string;
};

const RichTextEditor = forwardRef<RichTextEditorHandle, RichTextEditorProps>(
    ({ initialContent = '' }, ref) => {
        const editorRef = useRef<HTMLDivElement>(null);
        const quillRef = useRef<Quill | null>(null);
        const isInitialized = useRef(false);

        useEffect(() => {
            if (!editorRef.current || isInitialized.current) return;
            isInitialized.current = true;

            quillRef.current = new Quill(editorRef.current, {
                theme: 'snow',
                modules: {
                    toolbar: [
                        [{ header: [1, 2, 3, false] }],
                        ['bold', 'italic', 'underline', 'strike'],
                        [{ list: 'ordered' }, { list: 'bullet' }],
                        ['blockquote', 'code-block'],
                        ['link', 'image'],
                        ['clean'],
                    ],
                },
                placeholder: 'Write something...',
            });

            // Set initial content after Quill is initialized
            if (initialContent && quillRef.current) {
                quillRef.current.root.innerHTML = initialContent;
            }
        }, [initialContent]);

        // Expose the getContent function to the parent component
        useImperativeHandle(ref, () => ({
            getContent: () => {
                if (quillRef.current) {
                    return quillRef.current.root.innerHTML; // Return the HTML content
                }
                return '';
            },
        }));

        return (
            <div ref={editorRef} style={{ height: '300px', border: 'none' }} />
        );
    }
);

RichTextEditor.displayName = 'RichTextEditor';
export default RichTextEditor;
