'use client';

import dynamic from 'next/dynamic';
import React, { useRef, useState, useTransition, useContext } from 'react';
import { RichTextEditorHandle } from '@/type/data';
import { SessionContext } from '@/actions/context/sessionContext';
import { publish } from '@/actions/newsAction';
import { useRouter } from 'next/navigation';
import DashboardFooter from '@/components/admin/dashboardFooter';
import { LoaderCircleIcon } from 'lucide-react';
const RichTextEditor = dynamic(
    () => import('../../../../../components/admin/richTextEditor'),
    { ssr: false }
);

export default function Page() {
    const editorRef = useRef<RichTextEditorHandle>(null);
    const [isPending, startTransition] = useTransition();
    const session = useContext(SessionContext);
    const [image, setImage] = useState<File | null>(null);
    const router = useRouter();
    const [fields, setFields] = useState({
        title: '',
        category: '',
        content: '',
    });
    const userId = session?.user?.id;
    function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        if (e.target.files && e.target.files.length > 0) {
            setImage(e.target.files?.[0]);
        }
    }

    const handlePublish = async (e: any) => {
        e.preventDefault();
        const content = editorRef.current?.getContent() || '';
        const formData = new FormData();
        formData.append('title', fields.title);
        formData.append('content', content);
        formData.append('category', fields.category);
        formData.append('user_id', userId || '');
        if (image) formData.append('image', image);
        startTransition(async () => {
            const { success } = await publish(formData);
            if (success) {
                router.push('/admin/article');
            }
        });
    };

    return (
        <div className="flex-1 flex flex-col min-h-screen overflow-auto">
            <div className="flex-1 p-6 lg:p-8">
                <div className="max-w-7xl h-full mx-auto space-y-8">
                    {/* Page Header */}

                    <form
                        onSubmit={handlePublish}
                        className="flex-1 h-full flex flex-col py-2 max-w-4xl mx-auto w-full gap-4"
                    >
                        <input
                            type="text"
                            className="outline-none text-4xl font-bold px-0 py-2 border-none"
                            value={fields.title}
                            onChange={(e) =>
                                setFields((prev) => ({
                                    ...prev,
                                    title: e.target.value,
                                }))
                            }
                            placeholder="Type the main title here..."
                        />
                        <div className="flex flex-col gap-2">
                            <input
                                type="text"
                                list="category-list"
                                className="outline-none border border-zinc-200 px-4 py-2 rounded-md text-sm"
                                value={fields.category}
                                onChange={(e) =>
                                    setFields((prev) => ({
                                        ...prev,
                                        category: e.target.value,
                                    }))
                                }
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
                            <RichTextEditor ref={editorRef} />
                        </div>
                        <div className="flex w-full justify-between">
                            <input
                                type="file"
                                className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-zinc-100 file:text-zinc-700 hover:file:bg-zinc-200"
                                onChange={handleFileChange}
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
                    </form>
                </div>
            </div>
            <div className="p-6">
                <DashboardFooter />
            </div>
        </div>
    );
}
