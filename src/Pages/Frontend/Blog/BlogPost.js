import React, { useCallback, useEffect, useState } from 'react'
import { useAuthContext } from '../../../Context/Index'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { fireStore } from '../../../config/firbaseConfig'
import { changeConfirmLocale } from 'antd/es/modal/locale'
import { Spin } from 'antd'

const BlogPost = () => {
    const { user } = useAuthContext()
    const [blogData, setBlogData] = useState([])

    const [isloading, setIsloading] = useState(false)
    const getData = useCallback(async () => {

        if (user.uid) {

            const q = query(collection(fireStore, "blogPostData"), where("uid", "==", user.uid));

            setIsloading(true)
            let array = []
            const querySnapshot = await getDocs(q);
            setIsloading(false)
            querySnapshot.forEach((doc) => {
                // doc.data() is never undefined for query doc snapshots
                console.log(doc.id, " => ", doc.data());
                array.push(doc.data())
                console.log(array)
            });
            console.log(array)

            setBlogData(array)
        }
    }, [])

    console.log(blogData)

    useEffect(() => { getData() }, [getData])

    return (
        <main>
            <div className='container-fluid teamPage'>
                <h1 className='text'>Blog <span><b>post</b></span></h1>
            </div>
            <div className='main_box mt-5'>
                <div id="blog" className='container-fluid'>
                    <div className="row">
                        <div className="col mt-5">
                            <h3>Blog</h3>
                            <hr />
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                                labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
                                laboris nisi ut aliquip ex ea commodo consequat. Excepteur sint occaecat cupidatat non
                                proident</p>
                        </div>
                    </div>

                    <div className="row mt-5">
                        <div className="col-12 col-md-6 col-lg-3 mb-4">
                            <img className="img-fluid w-100" src="https://venngage-wordpress.s3.amazonaws.com/uploads/2020/10/Anatomy-of-the-Perfect-Blog-Post.png" alt="" />
                            <h4 className="pt-3">Blog Post Title</h4>
                            <p className="text-secondary pt-1">8/12/2025</p>
                            <p>Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                        </div>

                        <div className="col-12 col-md-6 col-lg-3 mb-4">
                            <img className="img-fluid w-100" src="https://www.outbrain.com/blog/wp-content/uploads/2024/06/how-to-write-your-first-blog-post-1024x576.png" alt="" />
                            <h4 className="pt-3">Blog Post Title</h4>
                            <p className="text-secondary pt-1">8/12/2025</p>
                            <p>Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                        </div>

                        <div className="col-12 col-md-6 col-lg-3 mb-4">
                            <img className="img-fluid w-100" src="https://venngage-wordpress.s3.amazonaws.com/uploads/2020/10/Anatomy-of-the-Perfect-Blog-Post.png" alt="" />
                            <h4 className="pt-3">Blog Post Title</h4>
                            <p className="text-secondary pt-1">8/12/2025</p>
                            <p>Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                        </div>

                        <div className="col-12 col-md-6 col-lg-3 mb-4">
                            <img className="img-fluid w-100" src="https://www.outbrain.com/blog/wp-content/uploads/2024/06/how-to-write-your-first-blog-post-1024x576.png" alt="" />
                            <h4 className="pt-3">Blog Post Title</h4>
                            <p className="text-secondary pt-1">8/12/2025</p>
                            <p>Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                        </div>
                        {isloading ? <Spin spinning={true} tip="Loading...">
                            <div style={{ padding: 50 }}>
                                <p>Content is loading</p>
                            </div>
                        </Spin> :
                            blogData.map((e , i) => {
                                return (
                        <div className="col-12 col-md-6 col-lg-3 mb-4" key={i}>
                            <img className="img-fluid w-100" src={e.image} alt="" />
                            <h4 className="pt-3">{e.title}</h4>
                            <p className="text-secondary pt-1">{e.time}</p>
                            <p>{e.description}</p>
                        </div>
                        )
                            })
                        }
                    </div>
                </div>
            </div>
        </main>
    )
}

export default BlogPost