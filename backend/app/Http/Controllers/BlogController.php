<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\File;
use App\Models\TempImage;

class BlogController extends Controller
{
    //This method will return all blogs
    public function index(Request $request)
    {
        $blogs = Blog::orderBy('created_at', 'DESC');
        if(!empty($request->keyword)){
            $blogs = $blogs->WHERE('title', 'LIKE', '%' . $request->keyword . '%');

        }

        $blogs = $blogs->get();

        return response()->json([
            'status' => true,
            'data' => $blogs
        ]);
    }

    //This method will return a single blog post based on the provided ID
    public function show($id)
    {
        $blog = Blog::find($id);

        if ($blog == null) {
            return response()->json([
                'status' => false,
                'message' => "Blog not found"
            ]);
        }

        $blog['date'] = \Carbon\Carbon::parse($blog->created_at)->format('d M, Y');

        return response()->json([
            'status' => true,
            'data' => $blog
        ]);
    }

    //This method will store a blog
    public function store(Request $request)
    {
        $validate = Validator::make($request->all(), [
            'title' => 'required|min:3',
            'author' => 'required|min:3'
        ]);

        if($validate->fails()){
            return response()->json([
                'status' => false,
                'message' => "Please fix the errors",
                'errors' => $validate->errors()
            ]);
        }

        $blog = new Blog();
        $blog->title = $request->title;
        $blog->author = $request->author;
        $blog->description = $request->description ?? null;
        $blog->shortDesc = $request->shortDesc ?? null;
        $blog->save();

        //Save image here
        $tempImage = TempImage::find($request->image_id);
        if($tempImage != null){
            
            //Delete previous image if exists
            File::delete(public_path('uploads/blogs/' .$blog->image));

            //1779730301.jpeg=imageNameInDatabase
            $imageExtArray = explode('.', $tempImage->name);
            $ext = end($imageExtArray);
            $imageName = time() . '-' . $blog->id . '.' . $ext;
            
            $blog->image = $imageName;
            $blog->save();

            $sourcePath = public_path('uploads/temp/' .$tempImage->name);
            $destPath = public_path('uploads/blogs/' .$imageName);

            File::copy($sourcePath, $destPath);
        }

        return response()->json([
            'status' => true,
            'message' => "Blog created successfully",
            'data' => $blog
        ]);
    }

    //This method will update a blog
    public function update($id, Request $request)
    {
        $blog = Blog::find($id);

        if($blog == null){
            return response()->json([
                'status' => false,
                'message' => "Blog not found"
            ]);
        }

        $validate = Validator::make($request->all(), [
            'title' => 'required|min:3',
            'author' => 'required|min:3'
        ]);

        if($validate->fails()){
            return response()->json([
                'status' => false,
                'message' => "Please fix the errors",
                'errors' => $validate->errors()
            ]);
        }

        $blog->title = $request->title;
        $blog->author = $request->author;
        $blog->description = $request->description ?? null;
        $blog->shortDesc = $request->shortDesc ?? null;
        $blog->save();

        //Save image here
        $tempImage = TempImage::find($request->image_id);
        if($tempImage != null){
            
            //Delete previous image if exists
            File::delete(public_path('uploads/blogs/' .$blog->image));

            //1779730301.jpeg=imageNameInDatabase
            $imageExtArray = explode('.', $tempImage->name);
            $ext = end($imageExtArray);
            $imageName = time() . '-' . $blog->id . '.' . $ext;
            
            $blog->image = $imageName;
            $blog->save();

            $sourcePath = public_path('uploads/temp/' .$tempImage->name);
            $destPath = public_path('uploads/blogs/' .$imageName);

            File::copy($sourcePath, $destPath);
        }

        return response()->json([
            'status' => true,
            'message' => "Blog updated successfully",
            'data' => $blog
        ]);
    }

    //This method will delete a blog
    public function destroy($id)
    {
        $blog = Blog::find($id);

        if($blog == null){
            return response()->json([
                'status' => false,
                'message' => "Blog not found"
            ]);
        }

        //Delete image if exists
        File::delete(public_path('uploads/blog/' .$blog->image));

        //Delete blog from DB
        $blog->delete();

        return response()->json([
            'status' => true,
            'message' => "Blog deleted successfully"
        ]);
    }
}
