import { collection, getDocs, query, where } from 'firebase/firestore';
import React, { useCallback, useEffect, useState } from 'react'
import { fireStore } from '../../../config/firbaseConfig';
import { useAuthContext } from '../../../Context/Index';
import { Spin } from 'antd';

const ProjectsItems = () => {

    const { user } = useAuthContext()

    const [getTeamData, setGetTeamData] = useState([])
    const [isloading, setIsloading] = useState(false)

    const getData = useCallback(async () => {

        if (user.uid) {

            const q = query(collection(fireStore, "projectData"), where("uid", "==", user.uid));

            let array = []
            setIsloading(true)
            const querySnapshot = await getDocs(q);
            setIsloading(false)
            querySnapshot.forEach((doc) => {
                // doc.data() is never undefined for query doc snapshots
                console.log(doc.id, " => ", doc.data());
                array.push(doc.data())
                console.log(array)
            });

            setGetTeamData(array)
        }

    }, [user.uid])

    useEffect(() => { getData() }, [getData])

    console.log(getTeamData)


    return (
        <>
            <div className='container-fluid teamPage'>
                <h1 className='text'>About <span><b>us</b></span></h1>
            </div>

            <div className="main_box">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col mt-3">
                            <h3>Projact</h3>
                            <hr />
                            <p className='my-3'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Optio enim impedit atque veniam consectetur ex ipsa provident corporis. Ratione tempore natus ipsam sit ducimus rem fugiat inventore adipisci sed earum.</p>
                            <div className="row">
                                <div className="col-12 col-md-6 col-lg-3 position-reletive mb-4">
                                    <p className="bg-dark text-white position-absolute px-2 py-2">Summer House</p>
                                    <img src="https://www.w3schools.com/w3images/house5.jpg" alt="" className="img-fluid" />
                                </div>
                                <div className="col-12 col-md-6 col-lg-3 position-reletive mb-4">
                                    <p className="bg-dark text-white position-absolute px-2 py-2">Brick House</p>
                                    <img src="https://www.w3schools.com/w3images/house2.jpg" alt="" className="img-fluid" />
                                </div>
                                <div className="col-12 col-md-6 col-lg-3 position-reletive mb-4">
                                    <p className="bg-dark text-white position-absolute px-2 py-2">Renovated</p>
                                    <img src="https://www.w3schools.com/w3images/house3.jpg" alt="" className="img-fluid" />
                                </div>
                                <div className="col-12 col-md-6 col-lg-3 position-reletive mb-4">
                                    <p className="bg-dark text-white position-absolute px-2 py-2">Barn Houses</p>
                                    <img src="https://www.w3schools.com/w3images/house4.jpg" alt="" className="img-fluid" />
                                </div>
                                {/* <Spin spinning={true} tip="Loading...">
                                    <div style={{ padding: 50 }}>
                                        <p>Content is loading</p>
                                    </div>
                                </Spin> */}
                                {isloading ? <Spin spinning={true} tip="Loading...">
                                    <div style={{ padding: 50 }}>
                                        <p>Content is loading</p>
                                    </div>
                                </Spin> : getTeamData.map((e, i) => {
                                    return (
                                        <div className="col-12 col-md-6 col-lg-3 position-reletive mb-4" key={i}>
                                            <p className="bg-dark text-white position-absolute px-2 py-2">{e.title}</p>
                                            <img src={e.image} alt="" className="img-fluid" />
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default ProjectsItems