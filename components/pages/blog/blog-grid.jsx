"use client";
import React, { useEffect, useState } from 'react';
import BlogItem from './blog-item';
import Pagination from './pagination';

const BlogGridMain = ({ position }) => {
    const blogItemShow = 4;
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTag, setActiveTag] = useState('All');
    const [currentPage, setCurrentPage] = useState(0);
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [totalCount, setTotalCount] = useState(0);

    useEffect(() => {
        const fetchPage = async () => {
            setLoading(true);
            try {
                const page = currentPage + 1; // server uses 1-based pages
                const res = await fetch(`/api/blogs?page=${page}&limit=${blogItemShow}`);
                const json = await res.json();
                if (json?.success && Array.isArray(json.data)) {
                    setBlogs(json.data);
                    setTotalCount(json.total || 0);
                } else {
                    setBlogs([]);
                    setTotalCount(0);
                }
            } catch (err) {
                setBlogs([]);
                setTotalCount(0);
            } finally {
                setLoading(false);
            }
        };

        fetchPage();
    }, [currentPage]);

    // map backend blog shape to the UI shape expected by BlogItem
    const mappedData = blogs.map((b) => ({
        id: b.slug || b._id,
        title: b.title || '',
        description: b.shortDescription || b.excerpt || '',
        image: { src: b.thumbnail?.url || b.bannerImage?.url || '/assets/img/blog/default.jpg' },
        comment: b.views || 0,
        raw: b,
    }));

    const filteredData = mappedData.filter((item) => {
        const matchesSearch =
            item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesTag =
            activeTag === 'All' ||
            item.description.toLowerCase().includes(activeTag.toLowerCase()) ||
            item.title.toLowerCase().includes(activeTag.toLowerCase());
        return matchesSearch && matchesTag;
    });

    const totalPages = Math.max(1, Math.ceil(totalCount / blogItemShow));
    const currentPageSafe = Math.min(currentPage, totalPages - 1);
    const startIndex = 0; // server already provides the current page items
    const endIndex = mappedData.length;
    const currentBlogItems = filteredData.slice(startIndex, endIndex);

    useEffect(() => {
        setCurrentPage(0);
    }, [activeTag]);

    const handleNextPage = () => {
        if (currentPageSafe < totalPages - 1) {
            setCurrentPage(currentPageSafe + 1);
        }
    };

    const handlePrevPage = () => {
        if (currentPageSafe > 0) {
            setCurrentPage(currentPageSafe - 1);
        }
    };

    return (
        <>
            <div className="blog__area section-padding-three">
                <div className="container">
                    <div className="row gy-5">
                        <div className="col-lg-12">
                            <div className="row g-4">
                                {loading ? (
                                    <div className="col-12">Loading...</div>
                                ) : (
                                    <BlogItem currentBlogItems={currentBlogItems} />
                                )}
                            </div>

                            <Pagination
                                currentPage={currentPageSafe}
                                handlePrevPage={handlePrevPage}
                                totalPages={totalPages}
                                handleNextPage={handleNextPage}
                                setCurrentPage={setCurrentPage}
                                position={position || 'center'}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default BlogGridMain;