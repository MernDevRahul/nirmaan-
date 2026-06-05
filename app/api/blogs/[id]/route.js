import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";
import { NextResponse } from "next/server";

// =========================
// FIND BLOG
// =========================
const findBlogByIdOrSlug = async (id) => {
  try {
    return await Blog.findOne({
      $or: [
        { _id: id },
        { slug: id },
      ],
    });
  } catch (error) {
    return await Blog.findOne({
      slug: id,
    });
  }
};

// =========================
// GET BLOG
// =========================
export async function GET(
  req,
  context
) {
  try {
    await connectDB();

    const { id } =
      await context.params;

    console.log("ID:", id);

    const blog =
      await findBlogByIdOrSlug(
        id
      );

    console.log("BLOG:", blog);

    if (!blog) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Blog not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: blog,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error.message,
      },
      { status: 500 }
    );
  }
}

// =========================
// UPDATE BLOG
// =========================
export async function PUT(
  req,
  context
) {
  try {
    await connectDB();

    const { id } =
      await context.params;

    const body =
      await req.json();

    const updatedBlog =
      await Blog.findOneAndUpdate(
        {
          $or: [
            { _id: id },
            { slug: id },
          ],
        },
        body,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedBlog) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Blog not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: updatedBlog,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error.message,
      },
      { status: 500 }
    );
  }
}

// =========================
// DELETE BLOG
// =========================
export async function DELETE(
  req,
  context
) {
  try {
    await connectDB();

    const { id } =
      await context.params;

    const deletedBlog =
      await Blog.findOneAndDelete({
        $or: [
          { _id: id },
          { slug: id },
        ],
      });

    if (!deletedBlog) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Blog not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        "Blog deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error.message,
      },
      { status: 500 }
    );
  }
}