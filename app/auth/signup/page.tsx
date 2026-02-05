'use client';
import Link from 'next/link';
import { useActionState } from 'react';
import { LoaderCircleIcon } from 'lucide-react';
import { RegisterAction } from '@/actions/action';

const Page = () => {
    const [state, action, isPending] = useActionState(
        RegisterAction,
        undefined
    );
    return (
        <div className="bg-zinc-100 min-h-screen flex justify-center text-bg">
            <div className="flex flex-col rounded-md w-1/3 mt-32 h-fit bg-white shadow-sm px-6 py-8 gap-4">
                <h2 className="text-xl text-zinc-600 font-semibold text-center">
                    Welcome to alkebulan
                </h2>
                <form
                    action={action}
                    className="flex gap-3 flex-col w-full h-fit"
                >
                    {!state?.success && (
                        <span className="text-sm text-red-400">
                            {state?.message}
                        </span>
                    )}
                    <div className="flex flex-col w-full gap-1">
                        <label htmlFor="email" className="text-zinc-600">
                            Email:
                        </label>
                        <input
                            type="email"
                            className="outline focus:ring-3 focus:ring-accent placeholder:text-sm rounded-sm px-2.5 py-1.5 w-full outline-zinc-200"
                            placeholder="jorvand@alkebulantechnology.com"
                            name="email"
                        />
                    </div>
                    <div className="flex flex-col w-full gap-1">
                        <label htmlFor="email" className="text-zinc-600">
                            Password:
                        </label>
                        <input
                            type="password"
                            className="outline focus:ring-3 ring-accent placeholder:text-sm rounded-sm px-2.5 py-1.5 w-full outline-zinc-200"
                            placeholder="jorvand@123"
                            name="password"
                        />
                    </div>
                    <div className="flex justify-between mt-4 w-full gap-1.5">
                        <div className="text-sm flex gap-1 items-center text-zinc-500">
                            Already registered?
                            <Link
                                href="/auth/login"
                                className="text-blue-500 hover:underline"
                            >
                                Sign-in
                            </Link>
                        </div>
                        <button
                            type="submit"
                            className="bg-accent flex items-center gap-2 text-sm w-fit rounded-sm px-4 py-1.5"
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
    );
};

export default Page;
