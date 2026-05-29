import { useEffect, useState } from 'react'
import Editor from 'react-simple-wysiwyg';
import { useForm } from "react-hook-form"
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';

const EditBlog = () => {
    const {
        register,
        handleSubmit,
        // watch,
        reset,
        formState: { errors },
    } = useForm()

    const [html, setHtml] = useState('');
    const [imageId, setImageId] = useState('');
    const [blog, setBlog] = useState([]);
    const params = useParams();

    const navigate = useNavigate();

    function onChange(e) {
        setHtml(e.target.value);
    }

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        const formData = new FormData();
        formData.append('image', file);

        const res = await fetch("http://localhost:8000/api/temp-img", {
            method: "POST",
            body: formData
        });

        const result = await res.json();

        // console.log(result);
        
        if(result.status == false) {
            alert(result.error.image);
            e.target.value = null;
        }

        setImageId(result.image.id);
    }

    const fetchBlog = async () => {
        const res = await fetch("http://127.0.0.1:8000/api/blogs/"+params.id);
        const result = await res.json();
        setBlog(result.data);
        setHtml(result.data.description);
        reset(result.data);
    }

    const formSubmit = async (data) => {
        const newData = { ...data, "description": html, image_id: imageId };
        console.log(newData);
        const res = await fetch("http://localhost:8000/api/blogs/"+params.id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newData)
        });

        toast("Blog updated successfully!");

        navigate('/');
    }

    useEffect(() => {
        fetchBlog();
    }, []);
    
  return (
    <div className='container mb-5'>
            <div className='d-flex justify-content-between pt-5 mb-4'>
                <h4>Edit Blog</h4>
                <a href='/' className='btn btn-dark'>Back</a>
            </div>
            <div className='card border-0 shadow-lg'>
                <form onSubmit={handleSubmit(formSubmit)}>
                    <div className='card-body'>
                        <div className='mb-3'>
                            <label className='form-label'>Title</label>
                            <input { ...register('title', {required: true})}
                            className={`form-control ${errors.title && 'is-invalid'}`} type='text' />
                            {errors.title && <span className='invalid-feedback'>Title field is required</span>}
                        </div>
                        <div className='mb-3'>
                            <label className='form-label'>Short Description</label>
                            <textarea { ...register('shortDesc')} cols="30" rows="5" className='form-control'></textarea>
                        </div>
                        <div className='mb-3'>
                            <label className='form-label'>Description</label>
                            <Editor value={html}
                            containerProps={{ style: { height: '200px' } }}
                            onChange={onChange} />
                        </div>
                        <div className='mb-3'>
                            <label className='form-label'>Image</label>
                            <input onChange={handleFileChange} type='file' className='form-control' />
                            <div className='mt-3'>
                            {
                                (blog.image) && <img className='w-50' src={`http://127.0.0.1:8000/uploads/blogs/${blog.image}`} />
                            }
                            </div>
                        </div>
                        <div className='mb-3'>
                            <label className='form-label'>Author</label>
                            <input { ...register('author', {required: true})}
                            className={`form-control ${errors.author && 'is-invalid'}`} type='text' />
                            {errors.author && <span className='invalid-feedback'>Author field is required</span>}
                        </div>
                        <button className='btn btn-dark'>Update</button>
                    </div>
                </form>
            </div>
        </div>
  )
}

export default EditBlog
