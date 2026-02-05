'use server';
import { supabase } from '@/lib/supabase-client';

const getCategory = async (categoryName: string) => {
    const { data: categoryItem, error: catError } = await supabase
        .from('category')
        .select('id')
        .eq('label', categoryName)
        .maybeSingle();
    if (catError) {
        console.log(catError.message);
    }

    if (!categoryItem) {
        const { data: categoryCreated, error: insertError } = await supabase
            .from('category')
            .insert({ label: categoryName })
            .select('id')
            .single();

        if (insertError) throw insertError.message;
        return categoryCreated?.id;
    } else {
        return categoryItem.id;
    }
};

const uploadImage = async (image: File) => {
    if (image && image.size > 0) {
        const filePath = `${image.name}-${Date.now()}`;
        const { error: uploadError } = await supabase.storage
            .from('news-images')
            .upload(filePath, image);
        if (uploadError) {
            console.log(uploadError.message, uploadError.cause);
            throw uploadError;
        }
        const { data } = supabase.storage
            .from('news-images')
            .getPublicUrl(filePath);

        return data.publicUrl;
    }
    return null;
};

export async function publish(formData: FormData) {
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;
    const categoryName = formData.get('category') as string;
    const user_id = formData.get('user_id') as string;
    const image = formData.get('image') as File;

    const categoryId = await getCategory(categoryName);

    // 3. TODO: Handle Image Upload
    const imageUrl = await uploadImage(image);

    // 4. TODO: Create the Post
    const { error: newsError } = await supabase.from('news').insert({
        title: title,
        content: content,
        image_url: imageUrl,
        category_id: categoryId,
        user_id: user_id,
    });

    if (newsError) {
        throw newsError.cause;
    }

    return { success: true };
}
export async function update(formData: FormData) {
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;
    const categoryName = formData.get('category') as string;
    const image = formData.get('image') as File;
    const id = formData.get('id') as string;
    const categoryId = await getCategory(categoryName);

    // 3. TODO: Handle Image Upload
    const imageUrl = await uploadImage(image);

    // 4. TODO: Create the Post
    const { error: newsError } = await supabase
        .from('news')
        .update({
            title,
            content,
            image_url: imageUrl,
            category_id: categoryId,
        })
        .eq('id', id);

    if (newsError) {
        console.log(newsError.message);
    }

    return { success: true };
}
export async function softDelete(prevState: any, formData: FormData) {
    const id = formData.get('id') as string;
    const user_id = formData.get('userId') as string;
    const { data } = await supabase
        .from('news')
        .select('*')
        .eq('id', id)
        .single();
    if (data.user_id !== user_id) {
        return {
            success: false,
            message: 'You cannot delete this item',
        };
    }
    if (!data) {
        throw new Error(`${id} not found`);
    }
    const { error: newsError } = await supabase
        .from('news')
        .update({
            status: 'DELETED',
        })
        .eq('id', id);
    if (newsError) {
        console.log(newsError.message);
    }
    return { success: true, message: 'Deleted successfully' };
}
