
const BlogSingleMain = ({ singleData }) => {
    const contentParagraphs = singleData.content
        ? singleData.content.split(/\n\n|\r\n\r\n/).filter(Boolean)
        : [];
    return (
        <>
        <div className="blog__details section-padding">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12 lg-mb-25">
                        <div className="blog__details-area">
                            <img src={singleData.image.src} alt={singleData.title} />
                            <div className="blog__details-area-meta mt-20 mb-20">
                                {singleData.category && <span>{singleData.category}</span>}
                                {singleData.publishedAt && <span>{singleData.publishedAt}</span>}
                                {/* <span>{singleData.views} Views</span> */}
                            </div>
                            <h3 className="mt-25 mb-20">{singleData.title}</h3>
                            {singleData.description && <p>{singleData.description}</p>}
                            {contentParagraphs.map((paragraph, index) => (
                                <div
                                dangerouslySetInnerHTML={{ __html: paragraph }}
                                key={index}
                              />
                            ))}
                            <div className="blog__details-area-box">
                                <i className="fas fa-quote-right"></i>
                                <div>
                                    <h6>{singleData.description || 'Sharing insights and top strategies for modern construction management.'}</h6>
                                    <span>{singleData.author.name}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>    
        </>
    );
};

export default BlogSingleMain;