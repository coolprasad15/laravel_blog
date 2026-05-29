import { useState } from 'react'
import Editor from 'react-simple-wysiwyg';
import { useForm } from "react-hook-form"
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const CreateBlog = () => {
    const [html, setHtml] = useState('');
    const [imageId, setImageId] = useState('');

    const navigate = useNavigate();

    function onChange(e) {
        setHtml(e.target.value);
    }

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        const formData = new FormData();
        formData.append('image', file);

        const res = await fetch("http://localhost:8000/api/temp-img/", {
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

    const {
        register,
        handleSubmit,
        // watch,
        formState: { errors },
    } = useForm()

    const formSubmit = async (data) => {
        const newData = { ...data, "description": html, image_id: imageId };
        console.log(newData);
        const res = await fetch("http://localhost:8000/api/blogs", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newData)
        });

        toast("Blog added successfully!");

        navigate('/');
    }

  return (
    <div className='container mb-5'>
        <div className='d-flex justify-content-between pt-5 mb-4'>
            <h4>Create Blog</h4>
            <a href='/' className='btn btn-dark'>Back</a>
        </div>
        <div className='card border-0 shadow-lg'>
            <form onSubmit={handleSubmit(formSubmit)} encType="multipart/form-data">
                <div className='card-body'>
                    <div className='mb-3'>
                        <label className='form-label'>Title</label>
                        <input { ...register('title', {required: true})}
                        className={`form-control ${errors.title && 'is-invalid'}`} type='text'
                        placeholder='Enter...' />
                        {errors.title && <span className='invalid-feedback'>Title field is required</span>}
                    </div>
                    <div className='mb-3'>
                        <label className='form-label'>Short Description</label>
                        <textarea { ...register('shortDesc')} cols="30" rows="5" className='form-control' placeholder='Enter...' ></textarea>
                    </div>
                    <div className='mb-3'>
                        <label className='form-label'>Description</label>
                        {/* <textarea className='form-control' placeholder='Enter description' cols='30' rows='10'></textarea> */}
                        <Editor value={html}
                        containerProps={{ style: { height: '200px' } }}
                        onChange={onChange} />
                    </div>
                    <div className='mb-3'>
                        <label className='form-label'>Image</label>
                        <input onChange={handleFileChange} name="image" type='file' className='form-control' />
                    </div>
                    <div className='mb-3'>
                        <label className='form-label'>Author</label>
                        <input { ...register('author', {required: true})}
                        className={`form-control ${errors.author && 'is-invalid'}`} type='text'
                        placeholder='Enter...' />
                        {errors.author && <span className='invalid-feedback'>Author field is required</span>}
                    </div>
                    <button className='btn btn-dark'>Create</button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default CreateBlog
