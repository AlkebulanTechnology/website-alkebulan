'use client';

import { Loader2, LoaderCircleIcon } from 'lucide-react';
import dynamic from 'next/dynamic';
import React, {
    useRef,
    useState,
    useTransition,
    useEffect,
    useContext,
} from 'react';
import { useParams } from 'next/navigation';
import { update } from '@/actions/newsAction';
import DashboardFooter from '@/components/admin/dashboardFooter';
import { SessionContext } from '@/actions/context/sessionContext';
import { supabase } from '@/lib/supabase-client';

const RichTextEditor = dynamic(
    () => import('../../../../../components/admin/richTextEditor'),
    { ssr: false }
);

type RichTextEditorHandle = {
    getContent: () => string;
};

export default function Page() {
    const editorRef = useRef<RichTextEditorHandle>(null);
    const [isPending, startTransition] = useTransition();
    const [initialContent, setInitialContent] = useState('');
    const [title, setTitle] = useState('');
    const [userId, setUserId] = useState('');
    const [category, setCategory] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [existingImageUrl, setExistingImageUrl] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const session = useContext(SessionContext);
    const params = useParams();
    const id = params.id as string;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data, error } = await supabase
                    .from('news')
                    .select('*')
                    .eq('id', id)
                    .single();

                if (error) throw error;

                if (data) {
                    setTitle(data.title || '');
                    setCategory(data.category || '');
                    setInitialContent(data.content || '');
                    setExistingImageUrl(data.image || '');
                    setUserId(data.user_id);
                }
            } catch (error) {
                console.error('Failed to fetch article:', error);
                alert('Failed to load article');
            } finally {
                setIsLoading(false);
            }
        };

        if (id) {
            fetchData();
        }
    }, [id]);
    const handleUpdate = async (e: any) => {
        e.preventDefault();
        const content = editorRef.current?.getContent() || '';
        const formData = new FormData();
        formData.append('id', id);
        formData.append('title', title);
        formData.append('category', category);
        formData.append('content', content);
        if (file) {
            formData.append('image', file);
        }

        startTransition(async () => {
            try {
                if (userId !== session?.user.id) {
                    setError('Unauthorized to update article');
                }
                await update(formData);
                alert('Article updated successfully!');
            } catch (error) {
                console.error('Failed to update:', error);
                alert('Failed to update article 2');
            }
        });
    };

    if (isLoading) {
        return (
            <div className="flex-1 flex items-center justify-center h-screen">
                <Loader2 className="w-8 h-8 animate-spin text-zinc-400" />
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col min-h-screen overflow-auto">
            <div className="flex-1 p-6 lg:p-8">
                <div className="max-w-7xl h-full mx-auto space-y-8">
                    {/* Page Header */}

                    <form
                        onSubmit={handleUpdate}
                        className="flex-1 h-full flex flex-col py-2 max-w-4xl mx-auto w-full gap-4"
                    >
                        <input
                            type="text"
                            className="outline-none text-4xl font-bold px-0 py-2 border-none"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Type the main title here..."
                        />

                        <div className="flex flex-col gap-2">
                            <input
                                type="text"
                                list="category-list"
                                className="outline-none border border-zinc-200 px-4 py-2 rounded-md text-sm"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                placeholder="Select or type a category..."
                            />
                            <datalist id="category-list">
                                <option value="Technology" />
                                <option value="AI" />
                                <option value="UI & UX" />
                                <option value="Content creation" />
                                <option value="Data analysis" />
                                <option value="Big Data" />
                                <option value="Blockchain" />
                                <option value="Cryptocurrency" />
                                <option value="Frontend developpement" />
                                <option value="Backend developpement" />
                                <option value="Microservices" />
                            </datalist>
                        </div>

                        <div className="rounded-lg h-fit">
                            <RichTextEditor
                                ref={editorRef}
                                initialContent={initialContent}
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            {existingImageUrl && !file && (
                                <div className="text-sm text-zinc-600">
                                    Current image: {existingImageUrl}
                                </div>
                            )}
                            <div className="flex w-full justify-between">
                                <input
                                    type="file"
                                    className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-zinc-100 file:text-zinc-700 hover:file:bg-zinc-200"
                                    onChange={(e) =>
                                        setFile(e.target.files?.[0] || null)
                                    }
                                />
                                <button
                                    type="submit"
                                    className="text-zinc-50 text-sm leading-tight bg-zinc-900 px-4 rounded-md"
                                >
                                    {isPending ? (
                                        <>
                                            <span>Please wait</span>
                                            <LoaderCircleIcon
                                                className="animate-spin"
                                                width={16}
                                                height={16}
                                            />
                                        </>
                                    ) : (
                                        <span>Submit</span>
                                    )}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
            <div className="p-6">
                <DashboardFooter />
            </div>
        </div>
    );
}
